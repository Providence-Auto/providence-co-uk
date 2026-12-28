import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ARTICLE_CTAS, resolveBlogCta } from "@/config/article-ctas";
import { getPost } from "@/config/blog";
import {
  IRELAND_DOCUMENTS,
  IRELAND_FACTS,
  IRELAND_FAQS,
  IRELAND_GUIDES,
  IRELAND_PAGE,
  IRELAND_PATH,
  IRELAND_POPULAR,
  IRELAND_QUOTE,
  IRELAND_ROUTES,
  IRELAND_STEPS,
} from "@/config/import-to-ireland";
import { COUNTRIES } from "@/lib/countries";

const words = (s: string) => s.trim().split(/\s+/).length;
const publicFile = (p: string) => path.join(process.cwd(), "public", p);

/** Every string the page renders from config. */
const copy = [
  IRELAND_PAGE.title,
  IRELAND_PAGE.description,
  IRELAND_PAGE.h1,
  IRELAND_PAGE.answer,
  ...IRELAND_FACTS.flatMap((f) => [f.label, f.value]),
  ...IRELAND_STEPS.flatMap((s) => [s.title, s.desc]),
  ...IRELAND_QUOTE.flatMap((q) => [q.item, q.payee]),
  ...IRELAND_DOCUMENTS.withCar,
  ...IRELAND_DOCUMENTS.yours,
  ...IRELAND_ROUTES.flatMap((r) => [r.heading, r.body, r.link]),
  ...IRELAND_POPULAR.flatMap((p) => [p.label, p.note]),
  ...IRELAND_FAQS.flatMap((f) => [f.q, f.a]),
];

describe("/import-cars-to-ireland", () => {
  it("keeps the title, description and direct answer within their limits", () => {
    expect(IRELAND_PAGE.title.length).toBeLessThanOrEqual(60);
    expect(IRELAND_PAGE.description.length).toBeLessThanOrEqual(155);
    expect(IRELAND_PAGE.answer).toMatch(/^You can import a car to Ireland/);
    expect(words(IRELAND_PAGE.answer)).toBeGreaterThanOrEqual(40);
    expect(words(IRELAND_PAGE.answer)).toBeLessThanOrEqual(55);
  });

  it("has its images on disk", () => {
    expect(existsSync(publicFile(IRELAND_PAGE.heroImage))).toBe(true);
    expect(existsSync(publicFile(IRELAND_PAGE.ogImage))).toBe(true);
  });

  // Business decision 2026-12-29: the charges are named, never priced. The
  // calculator and the guides carry the rates.
  it("states no rate, price or sea time", () => {
    for (const line of copy) {
      expect(line).not.toMatch(/\d\s?%|€|per cent|\bweeks?\b/i);
    }
  });

  // business-context.md §4: CNF to a port, clearance supported, taxes the
  // owner's. writing-angle.md §2 and §10: the retired and shop vocabulary.
  it("makes no delivery, clearance or concierge claim", () => {
    for (const line of copy) {
      expect(line).not.toMatch(
        /door-to-door|hassle|we handle|so you don't have to|we clear customs|we pay|\bbuy\b|\bsell\b/i,
      );
    }
  });

  // page-types.md §4: the guides own the research questions.
  it("leaves the research headings to the guides", () => {
    for (const { q } of IRELAND_FAQS) {
      expect(q).not.toMatch(/how much|what is (vrt|omsp)|nox|worth/i);
    }
  });

  it("links to live guides that link back to it", () => {
    for (const slug of IRELAND_GUIDES) {
      expect(getPost(slug), slug).toBeTruthy();
    }
    for (const slug of [
      "importing-cars-to-ireland",
      "cost-of-importing-a-car-to-ireland",
      "vrt-explained-ireland",
      "cheapest-way-to-import-a-car-to-ireland",
      "import-car-from-japan-or-uk-to-ireland",
    ]) {
      const post = getPost(slug);
      expect(post && resolveBlogCta(post).href, slug).toBe(
        ARTICLE_CTAS.irelandAny.href,
      );
    }
    expect(ARTICLE_CTAS.irelandAny.href).toBe(`${IRELAND_PATH}#inquiry`);
    const guide = readFileSync(
      path.join(
        process.cwd(),
        "src/content/blog/importing-cars-to-ireland.tsx",
      ),
      "utf8",
    );
    expect(guide.split(`href="${IRELAND_PATH}"`)).toHaveLength(2);
  });

  it("presets a country the form knows", () => {
    expect(COUNTRIES.some((c) => c.n === "Ireland")).toBe(true);
  });
});
