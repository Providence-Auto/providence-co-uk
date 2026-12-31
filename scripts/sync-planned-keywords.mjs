// Writes src/config/seo-planned.json from the content build plan's appendices:
// every page that is planned but not built, with the keyword it will own.
//
//   node scripts/sync-planned-keywords.mjs <path to content-build-plan.md>
//
// Run it when the plan's manifest changes. A page that has since shipped must
// not come back, so rows whose path is already gone from the JSON are listed
// rather than silently re-added: pass --all to write every row in the plan.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const [planPath, ...flags] = process.argv.slice(2);
if (!planPath) {
  console.error("Usage: node scripts/sync-planned-keywords.mjs <plan.md>");
  process.exit(1);
}
const OUT = "src/config/seo-planned.json";
const lines = readFileSync(planPath, "utf8").split(/\r?\n/);

const rows = [];
let batch = "";
for (const line of lines) {
  // "### L1 — Phase 1 (7 pages)" / "### B01 — Phase 1"
  const heading = line.match(/^### ([LB]\d+) — /);
  if (heading) batch = heading[1];

  // Appendix A and B: | 1 | `path-or-slug` | keyword | …
  const page = line.match(/^\| \d+ \| `([^`]+)` \| ([^|]+) \|/);
  if (page && batch) {
    const [, slug, keyword] = page;
    rows.push({
      path: slug.startsWith("/") ? slug : `/blog/${slug}`,
      keyword: keyword.trim(),
      batch,
    });
    continue;
  }

  // Appendix C: | T1 or E1 | name | `path` | keyword | … | wave |
  if (/^\| [TE]\d+ \| /.test(line)) {
    const cells = line.split("|").map((cell) => cell.trim());
    rows.push({
      path: cells[3].replaceAll("`", ""),
      keyword: cells[4],
      batch: cells.find((cell, i) => i > 4 && /^T\d$/.test(cell)),
    });
  }
}

const incomplete = rows.filter((r) => !r.path || !r.keyword || !r.batch);
if (!rows.length || incomplete.length) {
  console.error("Could not read these rows:", incomplete);
  process.exit(1);
}

let out = rows;
if (existsSync(OUT) && !flags.includes("--all")) {
  const known = new Set(
    JSON.parse(readFileSync(OUT, "utf8")).map((r) => r.path),
  );
  const added = rows.filter((r) => !known.has(r.path));
  if (added.length) {
    console.log(
      "In the plan but not in the registry (new, or already shipped):",
    );
    for (const r of added) console.log(`  ${r.path}`);
    console.log("Left out. Pass --all to write every row in the plan.");
  }
  out = rows.filter((r) => known.has(r.path));
}

const body = out.map((r) => `  ${JSON.stringify(r)}`).join(",\n");
writeFileSync(OUT, `[\n${body}\n]\n`);
console.log(`${out.length} planned keywords written to ${OUT}`);
