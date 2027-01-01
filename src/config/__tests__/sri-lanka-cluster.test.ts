import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { SRI_LANKA_NEWS_GROUPS } from "@/components/sri-lanka-tools/ClusterLinks";
import { getPost } from "@/config/blog";
import { SRI_LANKA_RULES_POSTS } from "@/config/blog-sri-lanka-rules";
import { SRI_LANKA_NEWS } from "@/config/news-sri-lanka";
import {
  SRI_LANKA_PILLAR_SLUG,
  SRI_LANKA_TOOLS,
} from "@/config/sri-lanka-tools";
import { STATIC_INDEXABLE_ROUTES } from "@/config/static-routes";

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const inPublic = (path: string) => existsSync(join("public", path));

describe("Sri Lanka tools", () => {
  it.each(SRI_LANKA_TOOLS.map((t) => [t.id, t] as const))(
    "%s has metadata a search result can show",
    (_id, tool) => {
      expect(tool.seoTitle.length).toBeLessThanOrEqual(60);
      expect(tool.description.length).toBeGreaterThanOrEqual(120);
      expect(tool.description.length).toBeLessThanOrEqual(155);
      expect(inPublic(`/og${tool.path}.jpg`)).toBe(true);
      expect(STATIC_INDEXABLE_ROUTES).toContain(tool.path);
      for (const faq of tool.faqs) {
        expect(words(faq.a), faq.q).toBeGreaterThanOrEqual(38);
        expect(words(faq.a), faq.q).toBeLessThanOrEqual(92);
      }
    },
  );

  it("points at guides that exist", () => {
    expect(getPost(SRI_LANKA_PILLAR_SLUG)).toBeDefined();
    for (const tool of SRI_LANKA_TOOLS) {
      expect(getPost(tool.guide.slug), tool.guide.slug).toBeDefined();
    }
  });
});

describe("Sri Lanka stories", () => {
  it("are all linked from the pillar guide, once", () => {
    const linked = SRI_LANKA_NEWS_GROUPS.flatMap((g) => g.slugs);
    expect([...linked].sort()).toEqual(
      SRI_LANKA_NEWS.map((a) => a.slug).sort(),
    );
  });

  it("use images that are on the site", () => {
    for (const a of SRI_LANKA_NEWS)
      expect(inPublic(a.heroImage), a.slug).toBe(true);
    for (const p of SRI_LANKA_RULES_POSTS)
      expect(inPublic(p.ogImage ?? p.heroImage), p.slug).toBe(true);
  });
});
