// Merges the two pairs of duplicate car pages into one page per model.
//
//   node --env-file=.env.local scripts/merge-duplicate-car-pages.mjs dev
//   node --env-file=.env.local scripts/merge-duplicate-car-pages.mjs dev --apply
//
// Default is a read-only report. Nothing is written without --apply.
//
//   Lexus LX500d Limited 2022    Graphite Black + Sonic Quartz → one page, with
//                                both colours to choose from
//   Mercedes-Maybach S 580 e     RHD + LHD → one page, with both hands to
//                                choose from
//
// WHY. Each pair shared one title and one description, so the two pages competed
// for one search (seo-page-rules.md L-2). Decided 2026-11-03, list approved
// 2026-12-31. The spare addresses 308 to the kept page from
// src/config/merged-car-pages.ts, so DEPLOY FIRST, then run this: the other way
// round, a spare address sends visitors to the home page until the deploy.
//
// SAFETY.
//   • Only the fields named below change. Car pages are edited in the admin, so
//     everything else (year, pricing, destinations) stays as it is there, and
//     photos and selling points are combined from what is in the database.
//   • The spare row is archived, never deleted.
//   • Both rows are saved to .backups/ before anything is written.
//   • One transaction, and safe to run twice: a merged pair is skipped.

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import pg from "pg";

const ENVS = {
  dev: "DATABASE_URL",
  staging: "DATABASE_URL_STAGING",
  production: "DATABASE_URL_PRODUCTION",
};

const LEXUS_DIR = "/cars/lexus-lx500d-limited-2022";
const GRAPHITE_PHOTOS = [
  "01-front",
  "02-side",
  "03-side-far",
  "04-rear",
  "05-rear-quarter",
  "06-wheel",
  "07-cabin",
  "08-front-seats",
  "09-dashboard",
  "10-rear-seats",
  "11-rear-door",
  "12-front-door",
  "13-dials",
].map((name) => `${LEXUS_DIR}/graphite-black-${name}.webp`);
const QUARTZ_PHOTOS = [
  "01-front",
  "02-side",
  "03-rear",
  "04-wheel",
  "05-cabin",
  "06-front-seats",
  "07-dashboard",
  "08-rear-seats",
  "09-front-door",
  "10-door-trim",
].map((name) => `${LEXUS_DIR}/sonic-quartz-${name}.webp`);

const LEXUS_IMAGES = [...GRAPHITE_PHOTOS, ...QUARTZ_PHOTOS];
const photo = (name) => LEXUS_IMAGES.indexOf(`${LEXUS_DIR}/${name}.webp`);
const color = (name, hex, imageIndex) => ({
  name,
  hex,
  hex2: "#f5f5f5",
  isDualTone: false,
  secondaryName: "",
  imageIndex,
});

/** The first list, then whatever the second adds. */
const union = (a, b, key = (x) => x) => {
  const seen = new Set((a ?? []).map(key));
  return [...(a ?? []), ...(b ?? []).filter((x) => !seen.has(key(x)))];
};

// Two photos the live LHD page shares with the RHD one: the same shots, uploaded
// once for each page.
const REPEATED_PHOTO = /1787111375520-(111288735|10478708)\.jpg$/;

const RHD_SENTENCE =
  "This listing is the right-hand-drive car, built and homologated in RHD for";
const LHD_SENTENCE =
  " You can also import it in left-hand drive, which continental Europe, the Gulf and China take.";

function maybachNotes(notes) {
  const start = notes.indexOf(RHD_SENTENCE);
  if (start < 0) throw new Error("the description no longer reads as expected");
  const end = notes.indexOf(".", start) + 1;
  const sentence = notes
    .slice(start, end)
    .replace(
      RHD_SENTENCE,
      "The right-hand-drive car is built and homologated for",
    );
  return notes.slice(0, start) + sentence + LHD_SENTENCE + notes.slice(end);
}

const MERGES = [
  {
    name: "Lexus LX500d Limited 2022",
    make: "Lexus",
    keep: {
      // These two rows have no slug on dev and staging, so they go by id,
      // which is the same in every environment.
      id: "6a3a442259df9565bfe3cc30",
      slug: "lexus-lx500d-limited-graphite-black-2022",
    },
    spare: {
      id: "6a3a3f4ed78144fac7a1b2ff",
      slug: "lexus-lx500d-limited-crimson-red-2022",
    },
    isMerged: (keep) => (keep.exteriorColors ?? []).length > 1,
    // The photos below replace the originals (over 4 MB each) one for one, so
    // a photo added since would be lost: stop rather than drop it.
    check: (keep, spare) =>
      keep.images.length === GRAPHITE_PHOTOS.length &&
      spare.images.length === QUARTZ_PHOTOS.length
        ? null
        : `expected ${GRAPHITE_PHOTOS.length} and ${QUARTZ_PHOTOS.length} photos, found ${keep.images.length} and ${spare.images.length}`,
    changes: (keep, spare) => ({
      model: "LX500d Limited",
      trim: "Graphite Black or Sonic Quartz",
      upholstery: "Hazel or Crimson Red",
      features: union(keep.features, spare.features).filter(
        (feature) => feature !== "Hazel leather",
      ),
      exteriorColors: [
        color("Graphite Black", "#1b1c1e", photo("graphite-black-01-front")),
        color("Sonic Quartz", "#f1f2f3", photo("sonic-quartz-01-front")),
      ],
      interiorColors: [
        color("Hazel", "#b97a4b", photo("graphite-black-07-cabin")),
        color("Crimson Red", "#8e2a35", photo("sonic-quartz-05-cabin")),
      ],
      images: LEXUS_IMAGES,
      heroImageUrl: LEXUS_IMAGES[0],
    }),
  },
  {
    name: "Mercedes-Maybach S 580 e First Class",
    make: "Mercedes-Maybach",
    keep: { slug: "mercedes-maybach-s-580-e-first-class-rhd" },
    spare: { slug: "mercedes-maybach-s-580-e-first-class-lhd" },
    isMerged: (keep) => (keep.steeringOptions ?? []).length > 1,
    check: () => null,
    changes: (keep, spare) => ({
      steeringOptions: ["RHD", "LHD"],
      // The kept car's photos stay first: its colours point at them by index.
      images: union(
        keep.images,
        spare.images.filter((url) => !REPEATED_PHOTO.test(url)),
      ),
      searchTags: union(keep.searchTags, spare.searchTags),
      valuePoints: union(keep.valuePoints, spare.valuePoints, (p) => p.title),
      notes: maybachNotes(keep.notes),
      // "First UK deliveries expected September 2026" has passed. A date set
      // in the admin since is left alone.
      ...(/September 2026/.test(keep.expectedAvailability)
        ? { expectedAvailability: "" }
        : {}),
    }),
  },
];

const JSONB = new Set(["exteriorColors", "interiorColors", "valuePoints"]);

function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

async function findRow(client, { id, slug }) {
  const { rows } = await client.query(
    id
      ? "select * from specdossier where id::text = $1"
      : "select * from specdossier where slug = $1",
    [id ?? slug],
  );
  if (rows.length > 1) throw new Error(`${rows.length} rows share ${slug}`);
  return rows[0];
}

async function update(client, id, changes) {
  const fields = Object.keys(changes);
  const set = fields.map(
    (field, i) => `"${field}" = $${i + 2}${JSONB.has(field) ? "::jsonb" : ""}`,
  );
  const values = fields.map((field) =>
    JSONB.has(field) ? JSON.stringify(changes[field]) : changes[field],
  );
  const { rowCount } = await client.query(
    `update specdossier set ${set.join(", ")}, "updatedAt" = now() where id = $1`,
    [id, ...values],
  );
  if (rowCount !== 1) throw new Error(`updated ${rowCount} rows, expected 1`);
}

const show = (value) => {
  const text = typeof value === "string" ? value : JSON.stringify(value);
  return text.length > 160 ? `${text.slice(0, 160)}…` : text || "(empty)";
};

async function run() {
  const [envName, ...flags] = process.argv.slice(2);
  const apply = flags.includes("--apply");

  if (!Object.hasOwn(ENVS, envName ?? "")) {
    fail(
      `Usage: node --env-file=.env.local scripts/merge-duplicate-car-pages.mjs <${Object.keys(ENVS).join("|")}> [--apply]`,
    );
  }
  const connectionString = process.env[ENVS[envName]];
  if (!connectionString) fail(`${ENVS[envName]} is not set.`);

  const client = new pg.Client({
    connectionString,
    ssl: { rejectUnauthorized: false },
  });
  await client.connect();
  console.log(`\n${apply ? "Applying to" : "Checking"} ${envName}`);

  const backup = [];
  try {
    await client.query(apply ? "begin" : "begin read only");

    for (const merge of MERGES) {
      console.log(`\n${merge.name}`);
      const keep = await findRow(client, merge.keep);
      const spare = await findRow(client, merge.spare);
      if (!keep || !spare) {
        throw new Error(
          `${merge.name}: a page is missing, nothing was changed`,
        );
      }
      if (merge.isMerged(keep) && spare.status === "Archived") {
        console.log("  ✔ already merged");
        continue;
      }
      if (keep.make.trim() !== merge.make || spare.make.trim() !== merge.make) {
        throw new Error(`${merge.name}: the make is not ${merge.make}`);
      }
      const problem = merge.check(keep, spare);
      if (problem) throw new Error(`${merge.name}: ${problem}`);

      const changes = { ...merge.changes(keep, spare) };
      if (!keep.slug) changes.slug = merge.keep.slug;
      const spareChanges = { status: "Archived" };
      if (!spare.slug) spareChanges.slug = merge.spare.slug;

      console.log(`  keep     /b2c/gallery/${merge.keep.slug}`);
      for (const [field, value] of Object.entries(changes)) {
        if (Array.isArray(value) && field === "images") {
          console.log(`    images: ${keep.images.length} → ${value.length}`);
          continue;
        }
        console.log(
          `    ${field}: ${show(keep[field])}\n      → ${show(value)}`,
        );
      }
      console.log(`  archive  /b2c/gallery/${merge.spare.slug}`);

      if (apply) {
        backup.push(keep, spare);
        await update(client, keep.id, changes);
        await update(client, spare.id, spareChanges);
      }
    }

    if (backup.length > 0) {
      const dir = path.join(process.cwd(), ".backups");
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      const file = path.join(dir, `car-page-merge-${envName}-${stamp}.json`);
      await mkdir(dir, { recursive: true });
      await writeFile(file, JSON.stringify(backup, null, 2));
      console.log(`\n  The rows as they were: ${file}`);
    }
    await client.query("commit");
    console.log(
      apply
        ? "\n✔ Done.\n"
        : "\nNothing was written. Re-run with --apply to write.\n",
    );
  } catch (err) {
    await client.query("rollback").catch(() => {});
    throw err;
  } finally {
    await client.end();
  }
}

run().catch((err) => fail(err.message || String(err)));
