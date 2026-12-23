import { describe, expect, it } from "vitest";
import { CAR_MAKES } from "@/lib/vehicle-inquiry";
import { BLOG_POSTS } from "../blog";
import {
  CHINESE_CARS_ANSWER,
  CHINESE_CARS_DESCRIPTION,
  CHINESE_CARS_DOCUMENTS,
  CHINESE_CARS_FACTS,
  CHINESE_CARS_FAQS,
  CHINESE_CARS_GUIDES,
  CHINESE_CARS_PATH,
  CHINESE_CARS_QUOTE,
  CHINESE_CARS_STEPS,
  CHINESE_CARS_TAG,
  CHINESE_CARS_TITLE,
  CHINESE_MAKES,
  CHINESE_MODELS,
} from "../chinese-cars";
import { MAKE_MODELS } from "../make-models";
import { tagPath } from "../vehicle-tags";

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

const allCopy = [
  CHINESE_CARS_TITLE,
  CHINESE_CARS_DESCRIPTION,
  CHINESE_CARS_ANSWER,
  ...CHINESE_CARS_FACTS.flatMap((f) => [f.label, f.value]),
  ...CHINESE_CARS_STEPS.flatMap((s) => [s.title, s.body]),
  ...CHINESE_CARS_QUOTE.toUs,
  ...CHINESE_CARS_QUOTE.toCustoms,
  ...CHINESE_CARS_DOCUMENTS,
  ...CHINESE_CARS_FAQS.flatMap((f) => [f.q, f.a]),
  ...CHINESE_MODELS.map((m) => m.line),
  ...CHINESE_CARS_GUIDES.map((g) => g.label),
].join("\n");

describe("/import-chinese-cars metadata (seo-page-rules.md T-01, T-02)", () => {
  it("keeps the title within 60 characters, keyword first", () => {
    expect(CHINESE_CARS_TITLE.length).toBeLessThanOrEqual(60);
    expect(CHINESE_CARS_TITLE.startsWith("Import Chinese RHD Cars")).toBe(true);
  });

  it("keeps the description 120–155 characters, with the keyword", () => {
    expect(CHINESE_CARS_DESCRIPTION.length).toBeGreaterThanOrEqual(120);
    expect(CHINESE_CARS_DESCRIPTION.length).toBeLessThanOrEqual(155);
    expect(CHINESE_CARS_DESCRIPTION.toLowerCase()).toContain(
      "import chinese rhd cars",
    );
  });
});

describe("/import-chinese-cars copy", () => {
  it("opens on a 40–55 word direct answer that starts 'You can'", () => {
    expect(
      CHINESE_CARS_ANSWER.startsWith("You can import Chinese RHD cars"),
    ).toBe(true);
    expect(words(CHINESE_CARS_ANSWER)).toBeGreaterThanOrEqual(40);
    expect(words(CHINESE_CARS_ANSWER)).toBeLessThanOrEqual(55);
  });

  it("answers every FAQ in 40–60 words", () => {
    for (const faq of CHINESE_CARS_FAQS) {
      expect(words(faq.a), faq.q).toBeGreaterThanOrEqual(40);
      expect(words(faq.a), faq.q).toBeLessThanOrEqual(60);
    }
  });

  it("uses none of the banned concierge or over-claim phrases", () => {
    const banned =
      /so you don't have to|handle everything|hassle-free|door-to-door|delivered to your door|fully cleared|taxes included|we clear customs/i;
    expect(allCopy).not.toMatch(banned);
  });

  it("makes no price, cheapness or duty-rate claim", () => {
    expect(allCopy).not.toMatch(/cheapest|cheaper|0%|duty[- ]free|\$\d|£\d/i);
  });

  // Business instruction 2026-12-22: the page never says where a car is
  // exported from. China is named only as where a car is made (duty).
  it("names no source country", () => {
    expect(allCopy).not.toMatch(
      /australia|new zealand|thailand|exported from|imported from|from china/i,
    );
  });

  it("never claims auction buying (auctions are Japan only)", () => {
    expect(allCopy).not.toMatch(/auction/i);
  });
});

describe("/import-chinese-cars wiring", () => {
  it("offers every make in the inquiry form's make list", () => {
    for (const make of CHINESE_MAKES) expect(CAR_MAKES).toContain(make);
  });

  it("offers every model on the page in the form's model list", () => {
    for (const { make, model } of CHINESE_MODELS) {
      expect(MAKE_MODELS[make], make).toContain(model);
    }
  });

  it("owns the chinese-cars tag", () => {
    expect(tagPath(CHINESE_CARS_TAG)).toBe(CHINESE_CARS_PATH);
  });

  it("links only guides that exist", () => {
    const slugs = new Set(BLOG_POSTS.map((post) => post.slug));
    for (const guide of CHINESE_CARS_GUIDES) {
      expect(slugs.has(guide.slug), guide.slug).toBe(true);
    }
  });
});
