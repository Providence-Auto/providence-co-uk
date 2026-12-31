// One primary keyword, one URL (seo-page-rules.md L-2, T-22). A failure here
// means two pages would compete for the same search. Give the new one a
// different keyword or merge it — see the note at the top of seo-registry.ts.

import { describe, expect, it } from "vitest";
import {
  findClashes,
  KNOWN_CLASHES,
  liveKeywords,
  normaliseKeyword,
  PLANNED_KEYWORDS,
  STATIC_KEYWORDS,
} from "@/config/seo-registry";
import { STATIC_INDEXABLE_ROUTES } from "@/config/static-routes";

const live = liveKeywords();
const byKeyword = (a: { keyword: string }, b: { keyword: string }) =>
  a.keyword.localeCompare(b.keyword);

describe("keyword ownership", () => {
  it("has no clash that is not already on the known list", () => {
    const clashes = findClashes([...live, ...PLANNED_KEYWORDS]);
    const known = KNOWN_CLASHES.map(({ keyword, paths }) => ({
      keyword: normaliseKeyword(keyword),
      paths: [...paths].sort(),
    }));
    expect(clashes.sort(byKeyword)).toEqual(known.sort(byKeyword));
  });

  it("says how each known clash will be fixed", () => {
    for (const clash of KNOWN_CLASHES) {
      expect(clash.found).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(clash.fix.length).toBeGreaterThan(20);
    }
  });

  it("gives every static page in the sitemap a keyword", () => {
    const missing = STATIC_INDEXABLE_ROUTES.map((route) => route || "/").filter(
      (route) => !STATIC_KEYWORDS[route],
    );
    expect(missing).toEqual([]);
  });

  it("lists each live page once, with a keyword", () => {
    const paths = live.map((owner) => owner.path);
    expect(new Set(paths).size).toBe(paths.length);
    expect(live.filter((owner) => !normaliseKeyword(owner.keyword))).toEqual(
      [],
    );
  });

  it("drops a planned page from the plan once it is live", () => {
    const livePaths = new Set(live.map((owner) => owner.path));
    const shipped = PLANNED_KEYWORDS.filter((page) => livePaths.has(page.path));
    // Delete these rows from src/config/seo-planned.json.
    expect(shipped).toEqual([]);
  });

  it("has one planned row per URL", () => {
    const paths = PLANNED_KEYWORDS.map((page) => page.path);
    expect(new Set(paths).size).toBe(paths.length);
  });
});

describe("normaliseKeyword", () => {
  it("treats wordings of the same search as one", () => {
    const same = [
      "import cars from Japan",
      "Import a car from Japan",
      "importing cars from japan",
    ].map(normaliseKeyword);
    expect(new Set(same).size).toBe(1);
  });

  it("keeps different searches apart", () => {
    const different = [
      "import a car to Kenya",
      "how to import a car to Kenya",
      "import a car from Kenya",
      "Kenya car import duty",
    ].map(normaliseKeyword);
    expect(new Set(different).size).toBe(different.length);
  });
});
