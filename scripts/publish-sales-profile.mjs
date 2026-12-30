// Shows salespeople's public profiles (/team/<slug>) in one environment and,
// with --apply, fills the missing fields from a brief and publishes them.
//
//   node --env-file=.env.local scripts/publish-sales-profile.mjs dev ishak@providenceauto.uk.com
//   node --env-file=.env.local scripts/publish-sales-profile.mjs dev scripts/briefs/<brief>.json
//   node --env-file=.env.local scripts/publish-sales-profile.mjs dev scripts/briefs/<brief>.json --apply
//
// Give it an account email (publish as it stands) or a JSON brief: a list of
// { email, displayName?, headline?, tagline?, whatsappNumber?, photoUrl? }.
//
// Default is a read-only report. With --apply:
//   - displayName, headline, tagline and whatsappNumber are written only where
//     the profile is EMPTY, so nothing a person typed in /admin/my-profile is overwritten;
//   - a photoUrl in the brief replaces the current photo, once the address is
//     confirmed to serve an image. It is a full https:// address, or a path
//     under public/ ("/team/amy-2027.webp") read on that environment's own
//     site, so deploy the photo there first. An empty photoUrl ("") means the photo is
//     still to come, and holds that person back whatever photo they have;
//   - a person with no profile yet gets one, seeded from their account exactly
//     as opening /admin/my-profile would (getMyProfile);
//   - the profile is published only if it has a display name, a headline and a
//     photo. The first two are the admin's own rule (updateMyProfile); the
//     photo is this script's, so no blank portrait goes on the team page.
// Safe to re-run: someone already published and filled in is left alone.

import crypto from "node:crypto";
import fs from "node:fs";
import pg from "pg";

const ENVS = {
  dev: { key: "DATABASE_URL", site: "https://dev.providenceauto.co.uk" },
  staging: {
    key: "DATABASE_URL_STAGING",
    site: "https://staging.providenceauto.co.uk",
  },
  production: {
    key: "DATABASE_URL_PRODUCTION",
    site: "https://www.providenceauto.co.uk",
  },
};
// Who may own a profile: canOwnProfile in src/actions/sales-profile-actions.ts.
const OWNER_ROLES = new Set(["admin", "sales", "b2c sales", "b2b sales"]);
const FILL_IF_EMPTY = ["displayName", "headline", "tagline", "whatsappNumber"];
const BRIEF_KEYS = new Set(["email", "photoUrl", ...FILL_IF_EMPTY]);

function fail(message) {
  console.error(`\n[FAIL] ${message}\n`);
  process.exit(1);
}

const [envName, target, ...flags] = process.argv.slice(2);
const env = ENVS[envName];
if (!env || !target)
  fail(
    "Usage: publish-sales-profile.mjs <dev|staging|production> <email|brief.json> [--apply]",
  );
const unknown = flags.filter((f) => f !== "--apply");
if (unknown.length) fail(`Unknown option: ${unknown.join(" ")}`);
const apply = flags.includes("--apply");

let people = [{ email: target }];
if (target.endsWith(".json")) {
  try {
    people = JSON.parse(fs.readFileSync(target, "utf8"));
  } catch (err) {
    fail(`Could not read ${target}: ${err.message}`);
  }
}
for (const p of people) {
  if (!p.email?.includes("@")) fail("Every person needs an email.");
  const extra = Object.keys(p).filter((k) => !BRIEF_KEYS.has(k));
  if (extra.length) fail(`${p.email}: unknown field ${extra.join(", ")}`);
  if (p.whatsappNumber && !/^\+[1-9]\d{7,14}$/.test(p.whatsappNumber))
    fail(`${p.email}: whatsappNumber must look like +447123456789.`);
  if (p.photoUrl?.startsWith("/")) p.photoUrl = env.site + p.photoUrl;
  if (p.photoUrl && !p.photoUrl.startsWith("https://"))
    fail(`${p.email}: photoUrl must be an https:// address or a /path.`);
}

const connectionString = process.env[env.key];
if (!connectionString) fail(`${env.key} is not set.`);
const client = new pg.Client({
  connectionString,
  ssl: { rejectUnauthorized: false },
});

const blank = (v) => !String(v ?? "").trim();
async function servesImage(url) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
    await res.body?.cancel();
    return (
      res.ok && (res.headers.get("content-type") || "").startsWith("image/")
    );
  } catch {
    return false;
  }
}
const slugify = (s) =>
  s
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

async function freeSlug(name) {
  const base = slugify(name) || "member";
  for (let n = 1; ; n++) {
    const slug = n === 1 ? base : `${base}-${n}`;
    const { rowCount } = await client.query(
      `select 1 from salesprofile where slug = $1`,
      [slug],
    );
    if (!rowCount) return slug;
  }
}

/** Reports on one person and applies the change. Returns true if they end live. */
async function handle(person) {
  console.log(`\n── ${person.email}`);
  const users = await client.query(
    `select id, name, role, "isBanned", image, "whatsappNumber"
       from "user" where lower(email) = lower($1)`,
    [person.email],
  );
  if (users.rowCount !== 1) {
    console.log(`  [HELD] ${users.rowCount} accounts have this email.`);
    return false;
  }
  const user = users.rows[0];
  const found = await client.query(
    `select * from salesprofile where "userId" = $1`,
    [user.id],
  );
  const isNew = !found.rowCount;
  const current = found.rows[0] ?? {
    slug: await freeSlug(person.displayName || user.name || ""),
    isPublished: false,
    displayName: "",
    headline: "",
    tagline: "",
    photoUrl: user.image || "",
    whatsappNumber: user.whatsappNumber || "",
  };

  const next = { ...current };
  for (const key of FILL_IF_EMPTY)
    if (blank(current[key]) && !blank(person[key])) next[key] = person[key];
  if (person.photoUrl) next.photoUrl = person.photoUrl;

  const show = (label, key) => {
    const change = isNew
      ? "new"
      : next[key] !== current[key]
        ? blank(current[key])
          ? "was empty"
          : "replaced"
        : "";
    console.log(
      `  ${label.padEnd(13)} ${blank(next[key]) ? "(empty)" : next[key]}${change ? `   <- ${change}` : ""}`,
    );
  };
  console.log(
    `  ${"Status".padEnd(13)} ${isNew ? "No profile yet" : current.isPublished ? "Published" : "Draft"} (role: ${user.role})`,
  );
  console.log(`  ${"Address".padEnd(13)} ${env.site}/team/${next.slug}`);
  show("Display name", "displayName");
  show("Headline", "headline");
  show("Tagline", "tagline");
  show("Photo", "photoUrl");
  show("WhatsApp", "whatsappNumber");
  if (blank(next.whatsappNumber))
    console.log(
      "  Note: no WhatsApp number, so the page has no WhatsApp button.",
    );

  const missing = [
    user.isBanned && "the account is banned",
    !OWNER_ROLES.has(String(user.role).trim().toLowerCase()) &&
      "the account is not in a sales position",
    blank(next.displayName) && "no display name",
    blank(next.headline) && "no headline",
    person.photoUrl === ""
      ? "waiting for the photo (photoUrl in the brief)"
      : blank(next.photoUrl) && "no photo",
    !blank(next.photoUrl) &&
      !(await servesImage(next.photoUrl)) &&
      "the photo address does not serve an image",
  ].filter(Boolean);
  if (missing.length) {
    console.log(`  [HELD] Not publishing: ${missing.join(", ")}.`);
    return false;
  }

  const changed = [...FILL_IF_EMPTY, "photoUrl"].some(
    (k) => next[k] !== current[k],
  );
  if (current.isPublished && !changed) {
    console.log("  Already published. Nothing to do.");
    return true;
  }
  if (!apply) {
    console.log("  Ready to publish.");
    return true;
  }

  const values = [
    next.displayName,
    next.headline,
    next.tagline,
    next.photoUrl,
    next.whatsappNumber,
  ];
  if (isNew) {
    await client.query(
      `insert into salesprofile
         (id, "userId", slug, "isPublished", "displayName", headline, tagline,
          "photoUrl", "whatsappNumber", bio, "coverImageUrl")
       values ($6, $7, $8, true, $1, $2, $3, $4, $5, '', '')`,
      [...values, crypto.randomUUID(), user.id, next.slug],
    );
  } else {
    // Guarded on updatedAt so an edit saved in the admin meanwhile wins.
    const res = await client.query(
      `update salesprofile
          set "displayName" = $1, headline = $2, tagline = $3, "photoUrl" = $4,
              "whatsappNumber" = $5, "isPublished" = true, "updatedAt" = now()
        where id = $6
          and date_trunc('milliseconds', "updatedAt") = date_trunc('milliseconds', $7::timestamp)`,
      [...values, current.id, current.updatedAt],
    );
    if (res.rowCount !== 1) {
      console.log("  [HELD] It was edited while this ran. Run it again.");
      return false;
    }
  }
  console.log(`  PUBLISHED ${env.site}/team/${next.slug}`);
  return true;
}

let ok = true;
try {
  await client.connect();
  console.log(`\n${envName}${apply ? "" : " (report only)"}`);
  for (const person of people) ok = (await handle(person)) && ok;
  console.log(
    apply
      ? "\nThe /team list updates within a minute or two.\n"
      : "\nNothing changed. Add --apply to publish the ones that are ready.\n",
  );
} catch (err) {
  console.error(`\n[FAIL] ${err.message}\n`);
  ok = false;
} finally {
  await client.end().catch(() => {});
}
if (!ok) process.exitCode = 1;
