// Create (or update) a car landing page — a spec dossier — from a JSON brief.
//
// Car pages live in the `specdossier` table, not in the repo, so they can't be
// added by committing a file. This script is the non-UI path: it takes a JSON
// brief, uploads any local images to R2, and upserts the dossier by slug.
//
//   node --env-file=.env.local scripts/create-car-page.mjs briefs/gr-yaris.json
//   node --env-file=.env.local scripts/create-car-page.mjs brief.json --dry-run
//   node --env-file=.env.local scripts/create-car-page.mjs brief.json --publish
//   node --env-file=.env.local scripts/create-car-page.mjs brief.json --env staging --publish
//
// Flags:
//   --dry-run   validate and print the resolved record; touch nothing.
//   --publish   save with status "Active" (default is "Draft", so a page is
//               reviewed before it goes live).
//   --env       which environment's database to write to: dev (default),
//               staging or production. Each has its own Postgres, so a page
//               published on dev does not exist anywhere else until this is
//               run again against that environment.
//
// The brief format is documented in .claude/skills/car-landing-page/SKILL.md.

import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import {
  boolean,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import pg from "pg";

// The schema module is TypeScript with `@/` path aliases, which plain node
// can't resolve — so the one table this script writes is redeclared here.
// Keep in sync with `specDossiers` in src/db/schema.ts.
const specDossiers = pgTable("specdossier", {
  id: text("id").primaryKey(),
  make: text("make").notNull(),
  model: text("model").notNull(),
  year: text("year").default("").notNull(),
  trim: text("trim").default("").notNull(),
  condition: text("condition").default("New").notNull(),
  mileage: text("mileage").default("").notNull(),
  countryOfOrigin: text("countryOfOrigin").default("Japan").notNull(),
  builtIn: text("builtIn").default("").notNull(),
  grossWeightKg: integer("grossWeightKg"),
  engineConfig: text("engineConfig").default("").notNull(),
  displacement: text("displacement").default("").notNull(),
  maxPower: text("maxPower").default("").notNull(),
  maxTorque: text("maxTorque").default("").notNull(),
  transmission: text("transmission").default("").notNull(),
  fuelSystem: text("fuelSystem").default("Petrol").notNull(),
  steering: text("steering").default("RHD").notNull(),
  steeringOptions: text("steeringOptions").array().notNull().default([]),
  emissions: text("emissions").default("").notNull(),
  pricing: jsonb("pricing").notNull().default([]),
  exteriorColors: jsonb("exteriorColors").notNull().default([]),
  interiorColors: jsonb("interiorColors").notNull().default([]),
  grades: jsonb("grades").notNull().default([]),
  destinations: text("destinations").array().notNull().default([]),
  upholstery: text("upholstery").default("").notNull(),
  infotainment: text("infotainment").default("").notNull(),
  features: text("features").array().notNull().default([]),
  searchTags: text("searchTags").array().notNull().default([]),
  heroImageUrl: text("heroImageUrl").default("").notNull(),
  images: text("images").array().notNull().default([]),
  customData: jsonb("customData").notNull().default([]),
  valuePoints: jsonb("valuePoints").notNull().default([]),
  slug: text("slug").default("").notNull(),
  notes: text("notes").default("").notNull(),
  status: text("status").default("Draft").notNull(),
  isUpcoming: boolean("isUpcoming").default(false).notNull(),
  expectedAvailability: text("expectedAvailability").default("").notNull(),
  newsSlug: text("newsSlug").default("").notNull(),
  vehicleType: text("vehicleType").default("car").notNull(),
  tags: text("tags").array().notNull().default([]),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
});

const IMAGE_CONTENT_TYPES = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
};

// Which connection string each environment answers to. Same mapping as
// scripts/apply-grade-columns.mjs — keep the two in step.
const ENVS = {
  dev: "DATABASE_URL",
  staging: "DATABASE_URL_STAGING",
  production: "DATABASE_URL_PRODUCTION",
};

/**
 * Reads `--env <name>` (or `--env=<name>`) and returns the environment plus
 * its resolved connection string.
 *
 * Also returns the index of the value token so the caller can keep it out of
 * the positional arguments — otherwise `--env staging` would make "staging"
 * look like the brief path.
 */
function resolveEnv(args) {
  let name = "dev";
  let valueIndex = -1;

  const inline = args.find((a) => a.startsWith("--env="));
  const flagIndex = args.indexOf("--env");

  if (inline) {
    name = inline.slice("--env=".length);
  } else if (flagIndex !== -1) {
    name = args[flagIndex + 1];
    valueIndex = flagIndex + 1;
  }

  if (!name || !ENVS[name]) {
    fail(
      `Unknown --env "${name ?? ""}". Expected one of: ${Object.keys(ENVS).join(", ")}.`,
    );
  }

  const varName = ENVS[name];
  const connectionString = process.env[varName];
  if (!connectionString) {
    fail(
      `${varName} is not set, so --env ${name} has nothing to connect to.\n` +
        "  Add it to .env.local (or export it).",
    );
  }

  return { name, varName, connectionString, valueIndex };
}

function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

function slugify(input) {
  return (input || "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-_]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function normalizeHex(input) {
  const raw = String(input || "").trim();
  if (/^#[0-9a-f]{6}$/i.test(raw)) return raw.toLowerCase();
  if (/^[0-9a-f]{6}$/i.test(raw)) return `#${raw.toLowerCase()}`;
  return "#1a1a1a";
}

function normalizeColors(value, label) {
  if (value === undefined) return [];
  if (!Array.isArray(value)) fail(`"${label}" must be an array.`);
  return value.map((c, i) => {
    if (!c || typeof c !== "object" || !c.name) {
      fail(`"${label}[${i}]" needs at least a "name".`);
    }
    // Optional link to the photograph showing this finish — an index into the
    // brief's own `images` array. Anything that isn't a non-negative integer
    // is treated as "not linked" rather than silently pointing at image 0.
    const imageIndex = Number(c.imageIndex);
    const hasImage =
      c.imageIndex !== undefined &&
      c.imageIndex !== null &&
      Number.isInteger(imageIndex) &&
      imageIndex >= 0;

    return {
      name: String(c.name).trim(),
      hex: normalizeHex(c.hex),
      hex2: normalizeHex(c.hex2 ?? "#f5f5f5"),
      isDualTone: c.isDualTone === true,
      secondaryName: c.secondaryName ? String(c.secondaryName).trim() : "",
      ...(hasImage ? { imageIndex } : {}),
    };
  });
}

/**
 * The hands the model can be sourced in. A brief that says nothing falls back
 * to whatever `steering` is, which keeps every pre-existing brief valid.
 */
function normalizeSteeringOptions(value, fallback) {
  const raw = Array.isArray(value) ? value : [];
  const codes = raw
    .map((v) =>
      String(v || "")
        .trim()
        .toUpperCase(),
    )
    .filter((v) => v === "RHD" || v === "LHD");
  const deduped = ["RHD", "LHD"].filter((c) => codes.includes(c));
  if (deduped.length > 0) return deduped;
  const single = String(fallback || "RHD")
    .trim()
    .toUpperCase();
  return [single === "LHD" ? "LHD" : "RHD"];
}

/**
 * Every destination slug the registry knows.
 *
 * Redeclared here for the same reason the table above is: this script runs
 * under plain node, which cannot resolve the `@/` alias into
 * src/config/destinations.ts. Keep in sync with DESTINATIONS in that file —
 * src/config/__tests__/destinations.test.ts fails the build if the two lists
 * disagree, so this cannot drift silently.
 */
const DESTINATION_SLUGS = [
  "united-kingdom",
  "ireland",
  "germany",
  "malta",
  "cyprus",
  "jersey",
  "kenya",
  "uganda",
  "tanzania",
  "mauritius",
  "seychelles",
  "zimbabwe",
  "botswana",
  "zambia",
  "south-africa",
  "jamaica",
  "trinidad-and-tobago",
  "grenada",
  "barbados",
  "guyana",
  "bahamas",
  "new-zealand",
  "sri-lanka",
  "australia",
  "hong-kong",
  "malaysia",
  "singapore",
  "indonesia",
  "thailand",
  "pakistan",
  "bangladesh",
  "nepal",
  "india",
  "fiji",
];

/**
 * The markets a car page is offered into when the brief names none, in the
 * order they rank. Mirrors DEFAULT_DESTINATION_SLUGS in
 * src/lib/vehicle-destinations.ts, and `rhdOnly` mirrors the registry —
 * src/config/__tests__/destinations.test.ts fails the build if either drifts.
 */
const DEFAULT_DESTINATIONS = [
  { slug: "ireland", rhdOnly: false },
  { slug: "united-kingdom", rhdOnly: false },
  { slug: "kenya", rhdOnly: true },
  { slug: "tanzania", rhdOnly: true },
  { slug: "sri-lanka", rhdOnly: true },
];

/**
 * The destination markets this car is offered into, in the brief's own order —
 * the order IS the ranking, so it is never sorted. An unknown slug is a typo
 * in the brief, and a typo that silently published a car into no markets would
 * be worse than a loud failure, so it stops the run.
 *
 * A brief with no `destinations` key gets the default markets, minus the
 * right-hand-drive-only ones for a car sourced LHD only, so every car page
 * carries a country selector. An explicit empty list is respected.
 */
function normalizeDestinations(value, steeringOptions) {
  if (value === undefined) {
    const canRhd = steeringOptions.includes("RHD");
    return DEFAULT_DESTINATIONS.filter((m) => canRhd || !m.rhdOnly).map(
      (m) => m.slug,
    );
  }
  const raw = Array.isArray(value) ? value : [];
  const seen = new Set();
  const slugs = [];

  for (const entry of raw) {
    const slug = String(entry || "")
      .trim()
      .toLowerCase();
    if (!slug || seen.has(slug)) continue;
    if (!DESTINATION_SLUGS.includes(slug)) {
      fail(
        `Unknown destination "${slug}". Valid slugs: ${DESTINATION_SLUGS.join(", ")}`,
      );
    }
    seen.add(slug);
    slugs.push(slug);
  }

  return slugs;
}

/**
 * The grade ladder. Every spec field is optional — blank means "same as the
 * base spec on the dossier" — so a brief only states what each grade changes.
 * Mirrors parseGrades/cleanGradesForSave in src/lib/vehicle-grades.ts.
 */
function normalizeGrades(value, imageCount) {
  if (value === undefined) return [];
  if (!Array.isArray(value)) fail('"grades" must be an array.');

  const seen = new Set();
  let defaultTaken = false;

  return value.map((g, i) => {
    if (!g || typeof g !== "object" || !g.name) {
      fail(`"grades[${i}]" needs at least a "name".`);
    }
    const name = String(g.name).trim();

    let id =
      name
        .toLowerCase()
        .replace(/\+/g, "-plus")
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "") || `grade-${i + 1}`;
    while (seen.has(id)) id = `${id}-${i + 1}`;
    seen.add(id);

    // At most one default; the first one wins, as in the admin builder.
    const isDefault = g.isDefault === true && !defaultTaken;
    if (isDefault) defaultTaken = true;

    const imageIndex = Number(g.imageIndex);
    const hasImage =
      g.imageIndex !== undefined &&
      g.imageIndex !== null &&
      Number.isInteger(imageIndex) &&
      imageIndex >= 0 &&
      imageIndex < imageCount;

    const optional = (key) =>
      g[key] === undefined || String(g[key]).trim() === ""
        ? {}
        : { [key]: String(g[key]).trim() };

    const strings = (key) =>
      Array.isArray(g[key])
        ? g[key].map((s) => String(s).trim()).filter(Boolean)
        : [];

    return {
      id,
      name,
      ...(g.summary ? { summary: String(g.summary).trim() } : {}),
      isDefault,
      ...optional("engineConfig"),
      ...optional("displacement"),
      ...optional("maxPower"),
      ...optional("maxTorque"),
      ...optional("transmission"),
      ...optional("fuelSystem"),
      ...optional("emissions"),
      highlights: strings("highlights"),
      features: strings("features"),
      pricing: normalizePricing(g.pricing),
      ...(hasImage ? { imageIndex } : {}),
    };
  });
}

function normalizePricing(value) {
  if (value === undefined) return [];
  if (!Array.isArray(value)) fail('"pricing" must be an array.');
  return value.map((p, i) => {
    const amount = Number(p?.amount);
    if (!p?.country || !p?.currency || !Number.isFinite(amount)) {
      fail(`"pricing[${i}]" needs country, currency and a numeric amount.`);
    }
    return {
      country: String(p.country),
      currency: String(p.currency).toUpperCase(),
      amount,
      type: String(p.type || "CIF"),
    };
  });
}

function normalizePairs(value, label, keyA, keyB) {
  if (value === undefined) return [];
  if (!Array.isArray(value)) fail(`"${label}" must be an array.`);
  return value.map((entry, i) => {
    if (!entry?.[keyA]) fail(`"${label}[${i}]" needs a "${keyA}".`);
    return {
      [keyA]: String(entry[keyA]),
      [keyB]: String(entry[keyB] ?? ""),
    };
  });
}

/** Uploads one local file to R2 and returns its public URL. */
async function uploadImage(r2, bucket, publicUrl, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = IMAGE_CONTENT_TYPES[ext];
  if (!contentType) {
    fail(
      `Unsupported image type "${ext}" (${filePath}). Use jpg, png, webp, avif or gif.`,
    );
  }

  const body = await fs.readFile(filePath).catch(() => {
    fail(`Could not read image: ${filePath}`);
  });

  const key = `dossiers/${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
  await r2.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: body,
      ContentType: contentType,
    }),
  );

  return `${publicUrl.replace(/\/$/, "")}/${key}`;
}

/** Already servable as-is: an absolute URL, or a path under `public/`. */
function isPublicPath(entry) {
  return /^https?:\/\//i.test(entry) || entry.startsWith("/");
}

/**
 * Resolves the brief's `images` into public URLs.
 *
 * Entries that already look like URLs pass straight through — that covers
 * imagery hosted elsewhere. So do root-relative paths like `/cars/foo.jpg`,
 * which Next serves straight out of `public/` — the right home for a handful
 * of curated, version-controlled shots that want reviewing in a diff. Anything
 * else is treated as a path relative to the brief's own directory and uploaded
 * to R2.
 */
async function resolveImages(brief, briefDir) {
  const entries = Array.isArray(brief.images) ? brief.images : [];
  if (entries.length === 0) return [];

  const local = entries.filter((e) => !isPublicPath(e));

  if (local.length === 0) return entries;

  const { R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_ENDPOINT } = process.env;
  const bucket = process.env.R2_BUCKET_NAME;
  const publicUrl = process.env.R2_PUBLIC_URL;

  if (
    !R2_ACCESS_KEY_ID ||
    !R2_SECRET_ACCESS_KEY ||
    !R2_ENDPOINT ||
    !bucket ||
    !publicUrl
  ) {
    fail(
      `${local.length} local image(s) need uploading, but R2 is not configured.\n` +
        "  Set R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_ENDPOINT, R2_BUCKET_NAME\n" +
        "  and R2_PUBLIC_URL, or list image URLs in the brief instead.",
    );
  }

  const r2 = new S3Client({
    region: "auto",
    endpoint: R2_ENDPOINT,
    credentials: {
      accessKeyId: R2_ACCESS_KEY_ID,
      secretAccessKey: R2_SECRET_ACCESS_KEY,
    },
  });

  const uploaded = [];
  for (const entry of local) {
    const abs = path.resolve(briefDir, entry);
    process.stdout.write(`  uploading ${path.basename(abs)} … `);
    const url = await uploadImage(r2, bucket, publicUrl, abs);
    console.log("done");
    uploaded.push(url);
  }

  // Preserve the brief's ordering — the first image is the default hero.
  const uploadedByOriginal = new Map(
    local.map((original, i) => [original, uploaded[i]]),
  );
  return entries.map((e) => (isPublicPath(e) ? e : uploadedByOriginal.get(e)));
}

async function run() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const publish = args.includes("--publish");

  // Resolved before anything else so a bad --env fails immediately, and so a
  // --dry-run still proves the connection string for that environment exists
  // rather than only discovering it on the real run.
  const target = resolveEnv(args);

  const briefPath = args.find(
    (a, i) => !a.startsWith("--") && i !== target.valueIndex,
  );

  if (!briefPath) {
    fail(
      "Usage: node --env-file=.env.local scripts/create-car-page.mjs <brief.json> [--env dev|staging|production] [--dry-run] [--publish]",
    );
  }

  // Say which database is about to be written to, before doing it. This is
  // the guard against publishing to production while thinking you're on dev —
  // the environments differ by one word on the command line and by nothing at
  // all in the brief.
  const host = target.connectionString.replace(/^.*@/, "").replace(/\/.*$/, "");
  console.log(`\nEnvironment : ${target.name}  (${target.varName})`);
  console.log(`Host        : ${host}`);

  const absBrief = path.resolve(process.cwd(), briefPath);
  const raw = await fs
    .readFile(absBrief, "utf8")
    .catch(() => fail(`Could not read brief: ${absBrief}`));

  let brief;
  try {
    brief = JSON.parse(raw);
  } catch (error) {
    fail(`Brief is not valid JSON: ${error.message}`);
  }

  if (!brief.make || !brief.model) {
    fail('A brief needs at least "make" and "model".');
  }

  const slug = slugify(
    brief.slug || `${brief.make} ${brief.model} ${brief.trim || ""}`,
  );
  if (!slug) fail("Could not derive a URL slug — set one explicitly.");

  const status = publish ? "Active" : brief.status || "Draft";
  if (status === "Active" && !slug) {
    fail("An Active car page must have a slug.");
  }

  const images = await resolveImages(brief, path.dirname(absBrief));
  const heroImageUrl =
    brief.heroImageUrl && images.includes(brief.heroImageUrl)
      ? brief.heroImageUrl
      : images[0] || "";

  const record = {
    make: String(brief.make),
    model: String(brief.model),
    year: String(brief.year ?? ""),
    trim: String(brief.trim ?? ""),
    condition: brief.condition === "Used" ? "Used" : "New",
    mileage: String(brief.mileage ?? ""),
    countryOfOrigin: String(brief.countryOfOrigin ?? "Japan"),
    // Only when the factory's country differs from the one we export from.
    builtIn: String(brief.builtIn ?? "").trim(),
    grossWeightKg: Number.isInteger(brief.grossWeightKg)
      ? brief.grossWeightKg
      : null,
    engineConfig: String(brief.engineConfig ?? ""),
    displacement: String(brief.displacement ?? ""),
    maxPower: String(brief.maxPower ?? ""),
    maxTorque: String(brief.maxTorque ?? ""),
    transmission: String(brief.transmission ?? ""),
    fuelSystem: String(brief.fuelSystem ?? "Petrol"),
    // The single column stays the primary hand, so the PDF and anything else
    // reading `steering` keeps working; steeringOptions is the full list.
    steering: normalizeSteeringOptions(
      brief.steeringOptions,
      brief.steering,
    )[0],
    steeringOptions: normalizeSteeringOptions(
      brief.steeringOptions,
      brief.steering,
    ),
    emissions: String(brief.emissions ?? ""),
    pricing: normalizePricing(brief.pricing),
    exteriorColors: normalizeColors(brief.exteriorColors, "exteriorColors"),
    interiorColors: normalizeColors(brief.interiorColors, "interiorColors"),
    grades: normalizeGrades(brief.grades, images.length),
    destinations: normalizeDestinations(
      brief.destinations,
      normalizeSteeringOptions(brief.steeringOptions, brief.steering),
    ),
    upholstery: String(brief.upholstery ?? ""),
    infotainment: String(brief.infotainment ?? ""),
    features: Array.isArray(brief.features) ? brief.features.map(String) : [],
    searchTags: Array.isArray(brief.searchTags)
      ? brief.searchTags.map((t) => String(t).toLowerCase())
      : [],
    heroImageUrl,
    images,
    customData: normalizePairs(
      brief.customData,
      "customData",
      "label",
      "value",
    ),
    valuePoints: normalizePairs(
      brief.valuePoints,
      "valuePoints",
      "title",
      "description",
    ),
    slug,
    notes: String(brief.notes ?? ""),
    status,
    isUpcoming: brief.isUpcoming === true,
    expectedAvailability: String(brief.expectedAvailability ?? ""),
    newsSlug: slugify(brief.newsSlug || ""),
    // "motorcycle" puts the page at /import-bikes/<slug>; anything else is a car.
    vehicleType:
      String(brief.vehicleType ?? "").toLowerCase() === "motorcycle"
        ? "motorcycle"
        : "car",
    // Landing-page tags, each a page at /import/<tag> (src/config/vehicle-tags.ts).
    tags: Array.isArray(brief.tags)
      ? [
          ...new Set(
            brief.tags
              .map((t) =>
                String(t)
                  .toLowerCase()
                  .trim()
                  .replace(/&/g, " and ")
                  .replace(/[\s_]+/g, "-")
                  .replace(/[^a-z0-9-]/g, "")
                  .replace(/-+/g, "-")
                  .replace(/^-|-$/g, ""),
              )
              .filter(Boolean),
          ),
        ]
      : [],
    updatedAt: new Date(),
  };
  const publicPath = `${record.vehicleType === "motorcycle" ? "/import-bikes" : "/b2c/gallery"}/${slug}`;

  if (dryRun) {
    console.log("\n--dry-run — nothing written. Resolved record:\n");
    console.log(JSON.stringify(record, null, 2));
    console.log(`\nPublic URL would be: ${publicPath}`);
    for (const destination of record.destinations) {
      console.log(
        `                     /b2c/gallery/${slug}/import-to-${destination}`,
      );
    }
    return;
  }

  const databaseUrl = target.connectionString;

  const pool = new pg.Pool({
    connectionString: databaseUrl,
    max: 1,
    ssl:
      databaseUrl.includes("localhost") || databaseUrl.includes("127.0.0.1")
        ? false
        : { rejectUnauthorized: false },
  });
  const db = drizzle(pool);

  try {
    // Upsert by slug so re-running a brief edits the same page rather than
    // creating a duplicate — briefs get iterated on.
    const [existing] = await db
      .select({ id: specDossiers.id })
      .from(specDossiers)
      .where(eq(specDossiers.slug, slug))
      .limit(1);

    let id;
    if (existing) {
      await db
        .update(specDossiers)
        .set(record)
        .where(eq(specDossiers.id, existing.id));
      id = existing.id;
      console.log(`\n✔ Updated existing car page (${id})`);
    } else {
      id = crypto.randomUUID();
      await db
        .insert(specDossiers)
        .values({ ...record, id, createdAt: new Date() });
      console.log(`\n✔ Created car page (${id})`);
    }

    console.log(`  Status: ${record.status}`);
    console.log(`  URL:    ${publicPath}`);
    if (record.status !== "Active") {
      console.log(
        "\n  Still a Draft — review it in /admin/specs, then set it Active",
      );
      console.log("  (or re-run with --publish).");
    }
    if (record.newsSlug) {
      console.log(`  Linked to article: /latest-news/${record.newsSlug}`);
    }
  } finally {
    await pool.end();
  }
}

run().catch((err) => {
  console.error("\nFatal error:", err);
  process.exit(1);
});
