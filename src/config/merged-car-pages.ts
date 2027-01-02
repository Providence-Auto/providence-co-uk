// Car pages that were merged into another page of the same model. The spare
// address, and every /import-to-<country> page under it, 308s to the kept one
// from next.config.ts. The rows themselves are merged per environment with
// scripts/merge-duplicate-car-pages.mjs.
//
// Never point an entry at a slug that is itself merged away: one hop only.

export const MERGED_CAR_PAGES: { from: string; to: string }[] = [
  // Two colours of one car: the kept page offers both.
  {
    from: "lexus-lx500d-limited-crimson-red-2022",
    to: "lexus-lx500d-limited-graphite-black-2022",
  },
  // Two hands of one car: the kept page offers both.
  {
    from: "mercedes-maybach-s-580-e-first-class-lhd",
    to: "mercedes-maybach-s-580-e-first-class-rhd",
  },
];
