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
  it("has the fifteen guides and the two source-market articles", () => {
    expect(CHINESE_RHD_POSTS).toHaveLength(17);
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
});
