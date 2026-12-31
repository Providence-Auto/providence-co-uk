import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import nextConfig from "../../../next.config";
import { MERGED_CAR_PAGES } from "../merged-car-pages";

const SRC = path.join(process.cwd(), "src");
const sources = readdirSync(SRC, { recursive: true, encoding: "utf8" })
  .filter((file) => /\.(ts|tsx)$/.test(file))
  .filter((file) => !/__tests__|merged-car-pages/.test(file))
  .map((file) => readFileSync(path.join(SRC, file), "utf8"));

describe("merged car pages", () => {
  it.each(MERGED_CAR_PAGES)("sends $from to the kept page", async (page) => {
    const redirects = (await nextConfig.redirects?.()) ?? [];
    expect(redirects).toContainEqual({
      source: `/b2c/gallery/${page.from}/:path*`,
      destination: `/b2c/gallery/${page.to}/:path*`,
      permanent: true,
    });
  });

  it("never redirects twice", () => {
    const from = new Set(MERGED_CAR_PAGES.map((page) => page.from));
    for (const { to } of MERGED_CAR_PAGES) expect(from.has(to)).toBe(false);
  });

  it("leaves no link to a merged page on the site", () => {
    for (const { from } of MERGED_CAR_PAGES) {
      expect(
        sources.some((text) => text.includes(from)),
        from,
      ).toBe(false);
    }
  });
});
