// ─────────────────────────────────────────────────────────────────────────────
// Keyword ownership registry (seo-page-rules.md T-22, law L-2).
//
// One primary keyword, one URL. Two pages that target the same search compete
// with each other, and Google picks one of them for us. This file says which
// page owns which keyword; src/config/__tests__/seo-registry.test.ts fails when
// a second page claims one that is taken.
//
// ── ADDING A PAGE ────────────────────────────────────────────────────────────
//
//   • A blog post, a source-country page or a destination page: nothing to do
//     here. Each is read from its own registry.
//   • A static page: add it to src/config/static-routes.ts and claim its keyword
//     in STATIC_KEYWORDS below.
//   • A page from the content build plan: when it ships, delete its row from
//     src/config/seo-planned.json in the same change. The test says so.
//
// If the test reports a clash, the fix is a different keyword or a merge with a
// 308 — never a tweak to make the string differ. A blog post's `primaryKeyword`
// is printed on its page (ArticleShell), so changing one is a copy change.
//
// Nothing the site serves imports this file: it exists for the test, and for
// whoever is planning the next page.
// ─────────────────────────────────────────────────────────────────────────────

import { BLOG_BASE_PATH, BLOG_POSTS } from "@/config/blog";
import { CHINESE_CARS_PATH } from "@/config/chinese-cars";
import { COUNTRY_BASE_PATH, SOURCE_COUNTRY_PAGES } from "@/config/countries";
import { destinationPagePath } from "@/config/destination-page";
import { DESTINATION_PAGES } from "@/config/destination-pages";
import { SRI_LANKA_TOOLS } from "@/config/sri-lanka-tools";
import { TAG_BASE_PATH, TAG_COLLECTIONS } from "@/config/vehicle-tags";
import { AUCTION_CARS_PATH, B2B_GALLERY_PATH } from "@/lib/listing-audience";
import { STOCK_PUBLIC_PATH } from "@/lib/stock";
import planned from "./seo-planned.json";

export type KeywordOwner = {
  /** The page's path. The home page is "/". */
  path: string;
  /** The one search this page is written to answer. */
  keyword: string;
};

export type PlannedKeyword = KeywordOwner & {
  /** The batch it ships in: L1–L8 landing, B01–B23 blog, T0–T4 tools. */
  batch: string;
};

/**
 * Pages with no keyword field of their own. Each keyword is the phrase the
 * page's title and H1 already carry, so this records what is live rather than
 * what we might like it to be.
 */
export const STATIC_KEYWORDS: Record<string, string> = {
  "/": "import any car from any country",
  "/b2c": "import your dream car",
  "/b2c/gallery": "cars to import",
  "/b2b": "car sourcing for dealers",
  "/saas": "dealer platform for imported stock",
  "/japanese-luxury-cars-lhd": "LHD luxury and sports cars from Japan",
  "/about-us": "about Providence Auto",
  "/contact": "contact Providence Auto",
  // Decided 2026-11-03: /import-cars-from/japan keeps "import cars from Japan"
  // and this page, the hub for the Japan routes, takes "Japanese import cars".
  "/import-japanese-cars": "Japanese import cars",
  "/import-japanese-cars/uk": "import Japanese cars to the UK",
  "/import-japanese-cars/uk/personal-buyer": "private Japanese car import UK",
  "/import-japanese-cars/dealership": "Japanese car imports for UK dealerships",
  "/import-japanese-cars-to-ireland": "import a Japanese car to Ireland",
  "/indian-manufactured-cars": "Indian manufactured cars",
  "/ireland-cost-calculator": "Ireland car import cost calculator",
  ...Object.fromEntries(
    SRI_LANKA_TOOLS.map((tool) => [tool.path, tool.keyword]),
  ),
  "/import-bikes": "import bikes",
  // Framed on the inquiry, never "dealer car sourcing" — /b2b keeps that phrase
  // (business instruction 2026-09-30).
  "/b2b-inquiry": "B2B inquiry",
  "/team": "car import consultant",
  "/blog": "car import guides",
  "/latest-news": "car import news",
  "/import-cars-from": "import cars from 7 countries",
  "/privacy-policy": "Providence Auto privacy policy",
  [STOCK_PUBLIC_PATH]: "cars in stock with FOB prices",
  [B2B_GALLERY_PATH]: "dealer gallery",
  [AUCTION_CARS_PATH]: "Japanese auction cars",
  [CHINESE_CARS_PATH]: "import Chinese RHD cars",
};

/**
 * Page families this registry cannot list, and why. The pages are database rows
 * or dated stories, so there is no set of them to read when the tests run.
 */
export const UNLISTED_FAMILIES: { pattern: string; why: string }[] = [
  {
    pattern: "/b2c/gallery/<car>",
    why: "Database row. Owns 'import <make> <model>'; the title is built from the dossier (src/lib/car-page.ts).",
  },
  {
    pattern: "/b2b/gallery/<car>",
    why: "Database row, dealer-only listings.",
  },
  {
    pattern: "/import-bikes/<bike>",
    why: "Database row. Owns 'import <make> <model>' for a motorcycle.",
  },
  {
    pattern: "/import-cars-from/japan/auction-cars/<car>",
    why: "Database row, indexed only until its auction day.",
  },
  {
    pattern: "/import/<free tag>",
    why: "A tag typed in the admin. The curated ones, in TAG_COLLECTIONS, are listed.",
  },
  {
    pattern: "/team/<person>",
    why: "Database row. Owns the salesperson's name.",
  },
  {
    pattern: "/latest-news/<story>",
    why: "Dated reporting. News articles have no primary-keyword field, so none is claimed for them here.",
  },
  {
    pattern: "/latest-news/category/<category>",
    why: "Archive generated from NEWS_CATEGORIES.",
  },
];

/** Every live page whose keyword is known when the tests run. */
export function liveKeywords(): KeywordOwner[] {
  return [
    ...Object.entries(STATIC_KEYWORDS).map(([path, keyword]) => ({
      path,
      keyword,
    })),
    ...SOURCE_COUNTRY_PAGES.map((page) => ({
      path: `${COUNTRY_BASE_PATH}/${page.slug}`,
      keyword: `import cars from ${page.country}`,
    })),
    ...DESTINATION_PAGES.map((page) => ({
      path: destinationPagePath(page),
      keyword: page.keyword,
    })),
    ...TAG_COLLECTIONS.filter((tag) => !tag.redirectTo).map((tag) => ({
      path: `${TAG_BASE_PATH}/${tag.slug}`,
      keyword: `import ${tag.label}`,
    })),
    ...BLOG_POSTS.map((post) => ({
      path: `${BLOG_BASE_PATH}/${post.slug}`,
      keyword: post.primaryKeyword,
    })),
  ];
}

/**
 * Pages in the content build plan that have not been built. Holding their
 * keywords here stops a page written outside the plan from taking one. Written
 * by scripts/sync-planned-keywords.mjs; a planned URL is a proposal until its
 * batch is approved.
 */
export const PLANNED_KEYWORDS = planned as PlannedKeyword[];

/**
 * One spelling per search. "Import a car from Japan" and "importing cars from
 * Japan" are the same query to a search engine, so articles, plurals of "car"
 * and "importing" are folded together. Nothing cleverer: looser matching
 * reports pages that do not compete, and a test that cries wolf gets ignored.
 */
export function normaliseKeyword(keyword: string): string {
  return keyword
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .filter((word) => word !== "a" && word !== "an" && word !== "the")
    .map((word) =>
      word === "cars" ? "car" : word === "importing" ? "import" : word,
    )
    .join(" ");
}

export type KeywordClash = { keyword: string; paths: string[] };

/** Every keyword claimed by more than one page, live or planned. */
export function findClashes(owners: KeywordOwner[]): KeywordClash[] {
  const byKeyword = new Map<string, Set<string>>();
  for (const { path, keyword } of owners) {
    const key = normaliseKeyword(keyword);
    byKeyword.set(key, (byKeyword.get(key) ?? new Set()).add(path));
  }
  return [...byKeyword]
    .filter(([, paths]) => paths.size > 1)
    .map(([keyword, paths]) => ({ keyword, paths: [...paths].sort() }));
}

/**
 * Clashes that already existed when the registry was built, each with its fix.
 * This list only shrinks. The test fails on a clash that is not here, and also
 * on an entry here that has been fixed, so a finished one gets deleted.
 */
export const KNOWN_CLASHES: (KeywordClash & {
  found: string;
  fix: string;
})[] = [
  {
    keyword: "import a car to Sri Lanka",
    paths: ["/import-cars-to/sri-lanka", "/blog/importing-a-car-to-sri-lanka"],
    found: "2026-12-29",
    fix: "Before the planned landing page ships (L2), the live guide takes 'how to import a car to Sri Lanka'.",
  },
  {
    keyword: "how long does it take to import a car",
    paths: [
      "/blog/car-import-timeline-for-dealers",
      "/blog/how-long-does-it-take-to-import-a-car",
    ],
    found: "2026-12-29",
    fix: "The live guide already answers it. Extend that guide, and replace the planned post (B01) from the plan's reserve list.",
  },
];
