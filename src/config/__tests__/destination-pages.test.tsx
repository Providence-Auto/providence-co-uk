// The "Import a car to <country>" family (seo-page-rules.md P-08, T-95). Every
// entry in DESTINATION_PAGES is held to the same rules, so a new country is
// checked the moment it is added. A second, invented entry is rendered too: the
// template must carry nothing that belongs to one country.

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import DestinationLanding from "@/app/(marketing)/import-cars-to/[destination]/DestinationLanding";
import {
  destinationMetadata,
  destinationSchemas,
} from "@/app/(marketing)/import-cars-to/[destination]/metadata";
import { ARTICLE_CTA_ROUTES, resolveBlogCta } from "@/config/article-ctas";
import { getPost } from "@/config/blog";
import { SOURCE_COUNTRY_PAGES } from "@/config/countries";
import {
  type DestinationPage,
  deliveryFaq,
  destinationFacts,
  destinationGaps,
  destinationHeading,
  destinationIndexable,
  destinationOf,
  destinationPagePath,
  destinationQuote,
  documentsWithCar,
  exportCountries,
  INSPECT_STEP,
  PAYMENT_FAQ,
  quoteFaq,
} from "@/config/destination-page";
import {
  DESTINATION_PAGES,
  getDestinationPage,
  neighbouringPages,
} from "@/config/destination-pages";
import { countryKey } from "@/config/destinations";
import { IRELAND } from "@/config/import-to-ireland";
import { liveKeywords, normaliseKeyword } from "@/config/seo-registry";
import { COUNTRIES } from "@/lib/countries";

// The form reaches the database through its server action; here it only has to
// receive the right country. The header needs a mounted router, and the mesh is
// decoration.
vi.mock("@/components/requestForm", () => ({
  default: ({ prefill }: { prefill?: { countryOfImport?: string } }) => (
    <div data-form-country={prefill?.countryOfImport} />
  ),
}));
vi.mock("@/components/MinimalHeader", () => ({ default: () => null }));
vi.mock("@/components/GradientMesh", () => ({ default: () => null }));

const words = (s: string) => s.trim().split(/\s+/).length;
const publicFile = (p: string) => path.join(process.cwd(), "public", p);
const appDir = path.join(process.cwd(), "src/app/(marketing)");

const render = (page: DestinationPage) =>
  renderToStaticMarkup(<DestinationLanding page={page} />);
/** What a reader sees: no scripts, no tags, entities decoded. */
const visibleText = (html: string) => {
  const el = document.createElement("div");
  el.innerHTML = html.replace(/<script[\s\S]*?<\/script>/g, "");
  return (el.textContent ?? "").replace(/\s+/g, " ");
};

/** Every string a page renders, with the source that backs it, if any. */
function copyOf(page: DestinationPage): { text: string; sourced: boolean }[] {
  const plain = (...text: string[]) =>
    text.map((t) => ({ text: t, sourced: false }));
  return [
    ...plain(page.meta.title, page.meta.description, page.answer),
    ...destinationFacts(page).flatMap((f) => [
      ...plain(f.label),
      { text: f.value, sourced: Boolean(f.source?.length) },
    ]),
    ...page.steps.flatMap((s) => plain(s.title, s.desc)),
    ...destinationQuote(page).flatMap((q) => plain(q.item, q.payee)),
    ...plain(
      ...documentsWithCar(page),
      page.documents.yoursHeading,
      ...page.documents.yours,
    ),
    ...page.routes.flatMap((r) => [
      { text: r.body, sourced: Boolean(r.source?.length) },
      ...plain(r.link),
    ]),
    ...plain(page.popular.heading),
    ...page.popular.items.flatMap((i) => plain(i.label, i.note)),
    ...page.faqs.flatMap((f) => plain(f.q, f.a)),
  ];
}

// Not a page and not a claim: Kenya's slug with placeholder wording, so that
// anything Irish left in the template has nowhere to hide.
const SAMPLE: DestinationPage = {
  slug: "kenya",
  place: "Kenya",
  port: "the sample port",
  keyword: "sample keyword",
  meta: { title: "Sample title", description: "Sample.", keywords: [] },
  answer: "Sample answer.",
  hero: {
    image: "/source-cars/prado.webp",
    alt: "Sample",
    ogImage: "/source-cars/og/japan.jpg",
  },
  checked: "2026-01-02",
  sources: {
    used: { label: "Sample authority", href: "https://example.com/used" },
    unused: { label: "Unused authority", href: "https://example.com/unused" },
  },
  facts: [1, 2, 3, 4, 5].map((n) => ({
    label: `Sample rule ${n}`,
    value: `Sample value ${n}`,
    source: ["used"],
  })),
  steps: [{ title: "Sample step", desc: "Sample." }, INSPECT_STEP],
  taxes: ["Sample tax"],
  documents: {
    withCar: ["Sample document"],
    yoursHeading: "Sample heading",
    yours: ["Sample proof"],
  },
  routes: [
    {
      from: "japan",
      body: "Sample route rule.",
      href: "/import-cars-from/japan",
      link: "Import cars from Japan",
      source: ["used"],
    },
  ],
  popular: {
    heading: "Sample cars",
    items: [{ label: "SUVs", note: "Sample", href: "/import/suvs" }],
  },
  faqs: [
    quoteFaq("Kenya", "the sample port", "sample tax"),
    PAYMENT_FAQ,
    deliveryFaq("the sample port"),
  ],
  guides: [],
};

describe.each(DESTINATION_PAGES.map((page) => [page.slug, page] as const))(
  "import to %s",
  (_slug, page) => {
    it("keeps the title, description and direct answer within their limits", () => {
      expect(page.meta.title.length).toBeLessThanOrEqual(60);
      expect(page.meta.title.toLowerCase()).toContain(
        destinationHeading(page).toLowerCase(),
      );
      expect(page.meta.description.length).toBeGreaterThanOrEqual(120);
      expect(page.meta.description.length).toBeLessThanOrEqual(155);
      expect(page.answer.startsWith(`You can ${firstLower(page)}`)).toBe(true);
      expect(words(page.answer)).toBeGreaterThanOrEqual(40);
      expect(words(page.answer)).toBeLessThanOrEqual(55);
    });

    it("owns its keyword, and carries it in the H1", () => {
      expect(liveKeywords()).toContainEqual({
        path: destinationPagePath(page),
        keyword: page.keyword,
      });
      expect(normaliseKeyword(destinationHeading(page))).toBe(
        normaliseKeyword(page.keyword),
      );
    });

    it("has its images on disk", () => {
      expect(existsSync(publicFile(page.hero.image))).toBe(true);
      expect(existsSync(publicFile(page.hero.ogImage))).toBe(true);
    });

    it("opens the form on its own country", () => {
      const { formCountry } = destinationOf(page);
      expect(COUNTRIES.some((c) => c.n === formCountry)).toBe(true);
      expect(render(page)).toContain(`data-form-country="${formCountry}"`);
    });

    // A missing number is not a failure, a wrong one is: a rate, a limit or a
    // time appears only on a line that names the source it was read from.
    it("states a figure only where a source backs it", () => {
      for (const { text, sourced } of copyOf(page)) {
        if (sourced) continue;
        expect(text).not.toMatch(
          /\d\s?%|[€£$]\s?\d|per cent|\b(\d+|one|two|three|four|five|six|seven|eight|ten)[ -](weeks?|months?|years?)\b/i,
        );
      }
    });

    it("dates its sources, and defines every one it names", () => {
      expect(page.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(new Date(page.checked).getTime()).not.toBeNaN();
      const keys = [...page.facts, ...page.routes].flatMap(
        (r) => r.source ?? [],
      );
      for (const key of keys) {
        expect(page.sources[key]?.href, key).toMatch(/^https:\/\//);
      }
    });

    // business-context.md §4: CNF to a port, clearance supported, taxes the
    // owner's. writing-angle.md §2 and §10: the retired and shop vocabulary.
    it("makes no delivery, clearance or concierge claim", () => {
      for (const { text } of copyOf(page)) {
        expect(text).not.toMatch(
          /door-to-door|hassle|we handle|so you don't have to|we clear customs|we pay|\bbuy\b|\bsell\b/i,
        );
      }
    });

    // page-types.md §4: the guides own the research questions.
    it("keeps its FAQ to pre-purchase questions", () => {
      for (const { q } of page.faqs) {
        expect(q).not.toMatch(/how much|what is|worth it/i);
      }
    });

    it("exports from our source countries, never from itself", () => {
      const own = countryKey(destinationOf(page).name);
      for (const route of page.routes) {
        const source = SOURCE_COUNTRY_PAGES.find((c) => c.slug === route.from);
        expect(source, route.from).toBeTruthy();
        expect(countryKey(source?.shortName ?? "")).not.toBe(own);
      }
    });

    it("links only to pages that exist", () => {
      const hrefs = [
        ...page.routes.map((r) => r.href),
        ...page.popular.items.map((i) => i.href),
        ...(page.taxTool ? [page.taxTool.href] : []),
      ];
      for (const href of hrefs) {
        const family = href.replace(
          /^\/(import|import-cars-from)\/[a-z0-9-]+$/,
          (_, base) =>
            base === "import" ? "/import/[tag]" : "/import-cars-from/[country]",
        );
        expect(existsSync(path.join(appDir, family, "page.tsx")), href).toBe(
          true,
        );
      }
      for (const slug of page.guides) expect(getPost(slug), slug).toBeTruthy();
      expect(ARTICLE_CTA_ROUTES as readonly string[]).toContain(
        destinationPagePath(page),
      );
    });

    it("serves one H1, every answer, and structured data that matches", () => {
      const html = render(page);
      const text = visibleText(html);
      expect(html.match(/<h1/g)).toHaveLength(1);
      expect(text).toContain(page.answer);

      const schemas = [
        ...html.matchAll(
          /<script type="application\/ld\+json">(.*?)<\/script>/g,
        ),
      ].map((m) => JSON.parse(m[1]));
      expect(schemas.map((s) => s["@type"])).toEqual([
        "Service",
        "BreadcrumbList",
        "FAQPage",
      ]);
      expect(schemas[0].areaServed.name).toBe(destinationOf(page).name);
      expect(schemas[2].dateModified).toBe(page.checked);
      expect(schemas[2].mainEntity).toHaveLength(page.faqs.length);
      for (const entry of schemas[2].mainEntity) {
        expect(text).toContain(entry.name);
        expect(text).toContain(entry.acceptedAnswer.text);
      }
    });
  },
);

function firstLower(page: DestinationPage) {
  const heading = destinationHeading(page);
  return heading.charAt(0).toLowerCase() + heading.slice(1);
}

describe("the indexing minimum", () => {
  const robots = (page: DestinationPage) =>
    destinationMetadata(page).robots as { index: boolean; follow: boolean };

  it("indexes a page with five sourced facts and a sourced route", () => {
    expect(destinationGaps(SAMPLE)).toEqual([]);
    expect(robots(SAMPLE)).toMatchObject({ index: true, follow: true });
  });

  it("holds back a page that is one fact short, and says so", () => {
    const short = { ...SAMPLE, facts: SAMPLE.facts.slice(1) };
    expect(destinationGaps(short)).toEqual(["4 of 5 sourced country facts"]);
    expect(robots(short)).toMatchObject({ index: false, follow: true });
  });

  it("does not count a fact without a source", () => {
    const [first, ...rest] = SAMPLE.facts;
    const unsourced = { label: first.label, value: first.value };
    expect(
      destinationIndexable({ ...SAMPLE, facts: [unsourced, ...rest] }),
    ).toBe(false);
  });

  it("holds back a page whose routes state no rule", () => {
    const routes = SAMPLE.routes.map((r) => ({ ...r, source: undefined }));
    expect(destinationGaps({ ...SAMPLE, routes })).toEqual([
      "no source route with a sourced rule",
    ]);
  });

  it("links a neighbour only once it is indexed", () => {
    const near = { ...SAMPLE, slug: "uganda", place: "Uganda" };
    const held = { ...SAMPLE, slug: "tanzania", facts: [] };
    const pages = [IRELAND, SAMPLE, near, held];
    expect(neighbouringPages(SAMPLE, pages)).toEqual([near]);
  });
});

describe("the template", () => {
  it("carries nothing from Ireland into another country's page", () => {
    const html = render(SAMPLE);
    expect(html).not.toMatch(/ireland|irish|\bvrt\b|ncts|qashqai/i);
    const text = visibleText(html);
    expect(text).toContain("Import a car to Kenya");
    expect(text).toContain("Import your car to Kenya in two steps");
    expect(text).toContain("Your landed quote covers four costs");
    expect(text).toContain("Importing to Kenya from Japan");
    expect(text).toContain(
      "Rules checked 2 January 2026 with Sample authority.",
    );
    expect(text).not.toContain("Unused authority");
    expect(html).toContain('data-form-country="Kenya"');
    expect(destinationSchemas(SAMPLE)[0]).toMatchObject({
      url: "https://www.providenceauto.co.uk/import-cars-to/kenya",
    });
  });

  it("leaves a source country out of its own list", () => {
    const uk = { ...SAMPLE, slug: "united-kingdom", place: "the UK" };
    expect(exportCountries(uk)).not.toMatch(/the UK/);
    expect(exportCountries(uk)).toMatch(/Japan/);
    expect(exportCountries(SAMPLE)).toMatch(/the UK/);
  });

  it("has no page for a market that has not been written", () => {
    expect(getDestinationPage("germany")).toBeUndefined();
  });
});

// The decisions the business made about this page on 2026-12-29.
describe("Ireland", () => {
  it("is indexed, at the address it always had", () => {
    expect(destinationGaps(IRELAND)).toEqual([]);
    expect(destinationPagePath(IRELAND)).toBe("/import-cars-to-ireland");
  });

  it("states no tax rate or sea time, sourced or not", () => {
    for (const { text } of copyOf(IRELAND)) {
      expect(text).not.toMatch(/\d\s?%|€|per cent|\bweeks?\b/i);
    }
  });

  it("is where the Irish guides send a reader who is ready", () => {
    for (const slug of [
      "importing-cars-to-ireland",
      "cost-of-importing-a-car-to-ireland",
      "vrt-explained-ireland",
      "cheapest-way-to-import-a-car-to-ireland",
      "import-car-from-japan-or-uk-to-ireland",
    ]) {
      const post = getPost(slug);
      expect(post && resolveBlogCta(post).href, slug).toBe(
        "/import-cars-to-ireland#inquiry",
      );
    }
    const guide = readFileSync(
      path.join(
        process.cwd(),
        "src/content/blog/importing-cars-to-ireland.tsx",
      ),
      "utf8",
    );
    expect(guide.split('href="/import-cars-to-ireland"')).toHaveLength(2);
  });
});
