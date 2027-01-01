// ─────────────────────────────────────────────────────────────────────────────
// The hand-listed, always-indexable pages.
//
// The sitemap and the keyword ownership registry (src/config/seo-registry.ts)
// both read this one list, so a page cannot be added to the sitemap without
// also claiming a keyword — the registry's test fails until it does.
//
// Every entry must be a URL that returns 200 and is meant to be indexed.
// "/dealer-dashboard" used to fail that (auth-gated, it answers 307), as did
// "/contact" before it existed. Google reported both under "Discovered -
// currently not indexed", which is what advertising a dead URL in your own
// sitemap looks like from the outside. /contact was built on 2026-11-03.
//
// /import-bikes is listed here but the sitemap still drops it while it links
// too few live bikes (classPageIndexable in src/config/vehicle-tags.ts).
// ─────────────────────────────────────────────────────────────────────────────

import { BLOG_BASE_PATH } from "@/config/blog";
import { COUNTRY_BASE_PATH } from "@/config/countries";
import { DEALER_SOURCING_PATH } from "@/config/dealer-sourcing";
import { NEWS_BASE_PATH } from "@/config/news";
import { SRI_LANKA_TOOLS } from "@/config/sri-lanka-tools";
import { BIKES_BASE_PATH } from "@/lib/vehicle-type";

/** In sitemap order. The home page is the empty string. */
export const STATIC_INDEXABLE_ROUTES: readonly string[] = [
  "",
  "/b2c",
  "/b2c/gallery",
  "/b2b",
  "/saas",
  "/japanese-luxury-cars-lhd",
  "/about-us",
  "/contact",
  "/import-japanese-cars",
  "/import-japanese-cars/uk",
  "/import-japanese-cars/uk/personal-buyer",
  "/import-japanese-cars/dealership",
  "/import-japanese-cars-to-ireland",
  "/indian-manufactured-cars",
  "/ireland-cost-calculator",
  ...SRI_LANKA_TOOLS.map((tool) => tool.path),
  BIKES_BASE_PATH,
  DEALER_SOURCING_PATH,
  "/team",
  BLOG_BASE_PATH,
  NEWS_BASE_PATH,
  COUNTRY_BASE_PATH,
];
