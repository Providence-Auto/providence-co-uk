import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getBody } from "@/content/blog";
import { BLOG_POSTS } from "../blog";
import { CHINESE_RHD_POSTS } from "../blog-chinese-rhd";

const body = (slug: string) =>
  readFileSync(
    path.join(process.cwd(), "src/content/blog", `${slug}.tsx`),
    "utf8",
  );

const slugs = new Set(BLOG_POSTS.map((p) => p.slug));

describe("Chinese RHD Cars cluster", () => {
  it("has every guide of the cluster", () => {
    expect(CHINESE_RHD_POSTS).toHaveLength(49);
  });

  it("registers a body for every post", () => {
    for (const p of CHINESE_RHD_POSTS)
      expect(getBody(p.slug), p.slug).toBeDefined();
  });

  it("gives every table-of-contents entry a heading in the body", () => {
    for (const p of CHINESE_RHD_POSTS) {
      const src = body(p.slug);
      for (const item of p.toc) {
        expect(src, `${p.slug} #${item.id}`).toContain(`id="${item.id}"`);
      }
    }
  });

  // brand-position.md §12: at most one contextual sentence-link in the body,
  // to the same landing page the CTA points at.
  it("links its landing page exactly once in the body", () => {
    for (const p of CHINESE_RHD_POSTS) {
      const landing = (p.ctaHref ?? "").split("#")[0];
      const src = body(p.slug);
      const hits = src.split(`href="${landing}"`).length - 1;
      expect(hits, `${p.slug} → ${landing}`).toBe(1);
      expect(src, p.slug).toContain("<Disclaimer>");
    }
  });

  it("only relates posts that exist", () => {
    for (const p of CHINESE_RHD_POSTS) {
      for (const r of p.related)
        expect(slugs.has(r), `${p.slug} → ${r}`).toBe(true);
    }
  });

  it("keeps SEO titles within 60 characters", () => {
    for (const p of CHINESE_RHD_POSTS) {
      expect(p.seoTitle.length, p.slug).toBeLessThanOrEqual(60);
    }
  });

  // Business decision 2026-12-22: guides published since then name no source
  // country and print no price.
  it("keeps source countries and prices out of the grade guides", () => {
    const guides = CHINESE_RHD_POSTS.filter((p) =>
      p.slug.endsWith("-grades-explained"),
    );
    expect(guides).toHaveLength(10);
    for (const p of guides) {
      const prose = body(p.slug).split("export default")[1] + JSON.stringify(p);
      expect(prose, p.slug).not.toMatch(
        /australia|new zealand|ANCAP|\bADR\b|drive-?away|[$£€]\s?\d/i,
      );
    }
  });
});
