import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { DESTINATIONS } from "@/config/destinations";
import { NEWS_CATEGORIES } from "@/config/news";
import {
  CONSULTATIONS,
  consultantDescription,
  consultantsForCountry,
  DESTINATION_CHECKS,
  DESTINATION_PAGES,
  destinationRows,
  modelExamples,
  namedCountries,
  otherDestinations,
  TEAM_ANSWER,
  TEAM_DESCRIPTION,
  TEAM_FAQS,
  TEAM_H1,
  TEAM_STEPS,
  TEAM_TITLE,
} from "@/config/team-page";
import { ogImage } from "@/lib/og-image";
import { faqJsonLd } from "@/lib/seo";

const words = (s: string) => s.trim().split(/\s+/).length;

const country = (name: string) => ({ country: name, flag: "", note: "" });
const member = (slug: string, ...countries: string[]) => ({
  slug,
  displayName: slug,
  sourcingCountries: countries.map(country),
});

describe("/team search details", () => {
  it("title, description, H1 and answer are within their limits", () => {
    expect(TEAM_TITLE.length).toBeLessThanOrEqual(60);
    expect(TEAM_TITLE.slice(0, 35)).toMatch(/car import consultant/i);
    expect(TEAM_DESCRIPTION.length).toBeGreaterThanOrEqual(120);
    expect(TEAM_DESCRIPTION.length).toBeLessThanOrEqual(155);
    expect(TEAM_H1).toMatch(/car import consultants/i);
    expect(TEAM_ANSWER).toMatch(/^You can .*car import consultant/);
    expect(words(TEAM_ANSWER)).toBeGreaterThanOrEqual(40);
    expect(words(TEAM_ANSWER)).toBeLessThanOrEqual(55);
  });

  it("every FAQ answer is 40–60 words and reaches the structured data", () => {
    for (const { q, a } of TEAM_FAQS) {
      expect(words(a), q).toBeGreaterThanOrEqual(40);
      expect(words(a), q).toBeLessThanOrEqual(60);
    }
    expect(
      faqJsonLd(TEAM_FAQS).mainEntity.map((e) => [
        e.name,
        e.acceptedAnswer.text,
      ]),
    ).toEqual(TEAM_FAQS.map((f) => [f.q, f.a]));
  });

  it("keeps to the vocabulary and states no figure for a tax or age rule", () => {
    const copy = [
      TEAM_ANSWER,
      TEAM_DESCRIPTION,
      ...CONSULTATIONS.flatMap((c) => [c.title, c.body]),
      ...TEAM_STEPS.flatMap((s) => [s.title, s.desc]),
      ...TEAM_FAQS.flatMap((f) => [f.q, f.a]),
      ...Object.values(DESTINATION_CHECKS).map((d) => d.checks),
    ].join(" ");
    expect(copy).not.toMatch(
      /door-to-door|to your door|hassle|handle everything|so you don't have to|\b(buy|sell)\b/i,
    );
    expect(copy).not.toMatch(/\d+\s?%|\d+[- ]years?/);
  });
});

describe("/team destinations", () => {
  it("gives every market with reviewed rules a row, and lists each market once", () => {
    const expected = DESTINATIONS.filter(
      (d) => d.depth === "full" && d.focusList,
    ).map((d) => d.slug);
    expect(destinationRows().map((r) => r.slug)).toEqual(expected);
    const shown = [...destinationRows(), ...otherDestinations()].map(
      (d) => d.slug,
    );
    expect(new Set(shown).size).toBe(DESTINATIONS.length);
    expect(shown.length).toBe(DESTINATIONS.length);
  });

  it("names the right-hand-drive rule only where the registry carries it", () => {
    for (const d of DESTINATIONS) {
      const check = DESTINATION_CHECKS[d.slug];
      if (!check) continue;
      expect(/right-hand-drive rule/.test(check.checks), d.slug).toBe(
        Boolean(d.rhdOnly),
      );
    }
  });

  it("links only to pages that exist", () => {
    for (const { href } of Object.values(DESTINATION_PAGES)) {
      expect(existsSync(`src/app/(marketing)${href}/page.tsx`), href).toBe(
        true,
      );
    }
  });
});

describe("/team consultants", () => {
  const members = [
    member("a", "Japan", "UK"),
    member("b", "United Kingdom", "Australia and New Zealand", "India "),
    member("c", ""),
  ];

  it("names a consultant only for a country on their profile", () => {
    const slugs = (name: string) =>
      consultantsForCountry(members, name).map((m) => m.slug);
    expect(slugs("Japan")).toEqual(["a"]);
    expect(slugs("the UK")).toEqual(["a", "b"]);
    expect(slugs("New Zealand")).toEqual(["b"]);
    expect(slugs("India")).toEqual(["b"]);
    expect(slugs("Thailand")).toEqual([]);
  });

  it("drops the blank country rows the editor can leave behind", () => {
    expect(
      namedCountries([country(""), country(" "), country("Japan")]),
    ).toEqual([country("Japan")]);
    expect(namedCountries(null)).toEqual([]);
  });

  it("writes a 120–155 character description for short and long profiles", () => {
    for (const p of [
      member("Ishak"),
      member("Chathuranga Pitigala"),
      member("Shanilka", "Japan", "UK", "Australia", "India"),
      member(
        "Dilshard Dawood",
        "United Kingdom",
        "Japan",
        "Australia and New Zealand",
        "India ",
      ),
      member("Shaqeeq Shahiq", "Japan", "United Kingdom", "India", "Australia"),
    ]) {
      const d = consultantDescription(p);
      expect(d.length, d).toBeGreaterThanOrEqual(120);
      expect(d.length, d).toBeLessThanOrEqual(155);
      expect(d).toContain(p.displayName);
      expect(d).not.toMatch(/and [^,.]+ and|from United Kingdom|, UK/);
    }
  });

  it("lists distinct model names", () => {
    expect(
      modelExamples([
        { make: "Lexus", model: "LX 600" },
        { make: "Lexus", model: "LX 600" },
        { make: "", model: null },
        { make: "BMW", model: "X5 " },
      ]),
    ).toEqual(["Lexus LX 600", "BMW X5"]);
    const used = new Set(["Lexus LX 600"]);
    expect(
      modelExamples(
        [
          { make: "Lexus", model: "LX 600" },
          { make: "Lexus", model: "GX 550" },
          { make: "Kia", model: "EV9" },
        ],
        used,
      ),
    ).toEqual(["Lexus GX 550", "Kia EV9"]);
    expect(used.has("Kia EV9")).toBe(true);
  });
});

describe("technical SEO", () => {
  it("news category titles and descriptions fit", () => {
    for (const c of NEWS_CATEGORIES) {
      expect(c.seoTitle.length, c.slug).toBeLessThanOrEqual(60);
      expect(c.description.length, c.slug).toBeLessThanOrEqual(155);
    }
    expect(new Set(NEWS_CATEGORIES.map((c) => c.seoTitle)).size).toBe(
      NEWS_CATEGORIES.length,
    );
  });

  it("a preview image carries its real size, and an unknown one no size", async () => {
    const local = "/team/ishak-2027.webp";
    const site = `https://www.providenceauto.co.uk${local}`;
    expect(await ogImage(local, "x")).toMatchObject({
      url: local,
      width: 1200,
      height: 1500,
    });
    expect(await ogImage(site, "x")).toMatchObject({ url: site, width: 1200 });
    const dev = `https://dev.providenceauto.co.uk${local}`;
    expect(await ogImage(dev, "x")).toMatchObject({ url: dev, height: 1500 });
    expect(
      await ogImage("https://images.unsplash.com/photo-1?q=80&w=2400", "x"),
    ).toMatchObject({ width: 1200, height: 630 });
    expect(await ogImage("https://example.com/a.jpg", "x")).toEqual({
      url: "https://example.com/a.jpg",
      alt: "x",
    });
    expect(await ogImage("/../package.json", "x")).toEqual({
      url: "/../package.json",
      alt: "x",
    });
  });
});
