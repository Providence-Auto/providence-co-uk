import { describe, expect, it } from "vitest";
import { DESTINATIONS, getDestination } from "@/config/destinations";
import {
  buildCarJsonLd,
  buildCarMetadata,
  carOgImagePath,
  carOgSource,
  carPath,
  clampDescription,
  META_DESCRIPTION_LIMIT,
  pickTitle,
  titleSaysRhd,
} from "@/lib/car-page";

const CAR = {
  _id: "7d9c1d6d-f759-41e4-84f5-d52de35d9ec0",
  make: "Nissan",
  model: "Patrol",
  year: "2027",
  countryOfOrigin: "Australia",
  heroImageUrl: "/cars/nissan-patrol-y63/front.webp",
  images: ["/cars/nissan-patrol-y63/front.webp"],
  notes: "The Y63 Patrol drops the V8 for a 317 kW twin-turbo V6.",
  slug: "nissan-patrol-y63",
  status: "Active",
};

// The worst case for the character limits: the longest model name the gallery
// actually holds, against the longest destination name in the registry.
const LONG_CAR = {
  ...CAR,
  make: "Mercedes-Benz",
  model: "Maybach S 580 e First Class",
  year: "2026",
  slug: "mercedes-maybach-s-580-e-first-class-rhd",
};

describe("clampDescription", () => {
  it("takes the first candidate that fits", () => {
    expect(clampDescription(["short", "shorter"])).toBe("short");
    expect(clampDescription(["x".repeat(200), "fits"])).toBe("fits");
  });

  it("trims at a word boundary when nothing fits", () => {
    const out = clampDescription([
      `${"alpha ".repeat(40)}omega`,
      `${"beta ".repeat(40)}omega`,
    ]);

    expect(out.length).toBeLessThanOrEqual(META_DESCRIPTION_LIMIT);
    expect(out.endsWith("…")).toBe(true);
    // No dangling partial word and no space or comma before the ellipsis.
    expect(out).not.toMatch(/[\s,.;:—-]…$/);
  });
});

describe("buildCarMetadata", () => {
  it("leads the base page title with the verb people search", () => {
    expect(buildCarMetadata(CAR, CAR.slug).title).toBe(
      "Import a 2027 Nissan Patrol",
    );
  });

  it("names the destination in the title and canonicalises to the car page", () => {
    const ireland = getDestination("ireland");
    if (!ireland) throw new Error("ireland missing");

    const meta = buildCarMetadata(CAR, CAR.slug, ireland);
    expect(meta.title).toBe("Import a 2027 Nissan Patrol to Ireland");
    expect(meta.alternates?.canonical).toBe("/b2c/gallery/nissan-patrol-y63");
  });

  // CLAUDE.md, SEO & AEO. Checked across every destination, because both
  // strings are built by concatenation and the limits are easy to blow without
  // noticing. The suffix is layout.tsx's "%s | Providence Auto" template, which
  // is part of what Google measures.
  it("keeps every rendered title under 60 for a normal model name", () => {
    for (const destination of DESTINATIONS) {
      const title = String(buildCarMetadata(CAR, CAR.slug, destination).title);
      expect(
        `${title} | Providence Auto`.length,
        `${destination.slug}: "${title}"`,
      ).toBeLessThan(60);
    }
  });

  // "Under 60" and "under 155" are the rules as written, so exactly at the
  // limit is one over. One of the committed briefs lands on exactly 60.
  it("treats the limits as exclusive", () => {
    const long = "x".repeat(META_DESCRIPTION_LIMIT);
    expect(clampDescription([long]).length).toBeLessThan(
      META_DESCRIPTION_LIMIT,
    );
    // 42 characters + " | Providence Auto" is exactly 60, so it must be rejected.
    expect(pickTitle(["y".repeat(42), "short"])).toBe("short");
  });

  // A 45-character model name is over the limit before a destination is added
  // to it, and the car page's own title already is too. What the variant must
  // not do is make it worse than the shortest honest phrasing.
  it("degrades to the shortest phrasing when the model name alone is too long", () => {
    const uk = getDestination("united-kingdom");
    if (!uk) throw new Error("united-kingdom missing");

    const title = String(buildCarMetadata(LONG_CAR, LONG_CAR.slug, uk).title);
    expect(title).toBe("2026 Mercedes-Benz Maybach S 580 e First Class to UK");
  });

  it("keeps every description under 155, for both model names", () => {
    for (const car of [CAR, LONG_CAR]) {
      for (const destination of DESTINATIONS) {
        const meta = buildCarMetadata(car, car.slug, destination);
        expect(
          String(meta.description).length,
          `${car.slug} / ${destination.slug}: "${meta.description}"`,
        ).toBeLessThanOrEqual(META_DESCRIPTION_LIMIT);
      }
    }
  });

  // The head must say what the page says. Reading the registry's base headline
  // here shipped a meta description and a link preview that contradicted the
  // heading on the page — the exact error `byOrigin` exists to prevent.
  it("describes the page with the origin's rule, not the base one", () => {
    const ireland = getDestination("ireland");
    if (!ireland) throw new Error("ireland missing");

    const japanCar = { ...CAR, countryOfOrigin: "Japan" };
    const japan = String(
      buildCarMetadata(japanCar, CAR.slug, ireland).description,
    );
    const base = String(buildCarMetadata(CAR, CAR.slug, ireland).description);

    expect(japan).toContain("zero customs duty");
    expect(base).not.toContain("zero customs duty");
    expect(base).toContain("VRT");

    // And the same in the structured data.
    const json = JSON.stringify(buildCarJsonLd(japanCar, CAR.slug, ireland));
    expect(json).toContain("zero customs duty");
  });

  // A noindex beside a canonical is a contradiction Google resolves its own
  // way, so no variant may carry one, whatever its depth.
  it("folds every destination onto the car page without a noindex", () => {
    for (const destination of DESTINATIONS) {
      const meta = buildCarMetadata(CAR, CAR.slug, destination);
      expect(meta.alternates?.canonical, destination.slug).toBe(
        "/b2c/gallery/nissan-patrol-y63",
      );
      expect(meta.robots, destination.slug).toEqual({
        index: true,
        follow: true,
      });
    }
  });

  it("declares OG image dimensions on every variant", () => {
    const meta = buildCarMetadata(CAR, CAR.slug, getDestination("kenya"));
    // biome-ignore lint/suspicious/noExplicitAny: narrowing Next's OG union
    const image = (meta.openGraph as any)?.images?.[0];
    expect(image?.width).toBe(1200);
    expect(image?.height).toBe(630);
    expect(image?.type).toBe("image/jpeg");
    expect(image?.url).toMatch(
      /^\/og\/car\/nissan-patrol-y63\.jpg\?v=[0-9a-f]{8}$/,
    );
  });

  // A WebP hero shipped as the og:image left the Torcal page with no preview
  // on WhatsApp and LinkedIn. The preview is the hero, re-cut as a JPEG.
  it("previews the hero through the JPEG route, never the raw file", () => {
    for (const destination of [undefined, getDestination("kenya")]) {
      const meta = buildCarMetadata(CAR, CAR.slug, destination);
      // biome-ignore lint/suspicious/noExplicitAny: narrowing Next's OG union
      const og = (meta.openGraph as any)?.images?.[0]?.url;
      // biome-ignore lint/suspicious/noExplicitAny: narrowing Next's Twitter union
      const tw = (meta.twitter as any)?.images?.[0];
      expect(og).toBe(carOgImagePath(CAR, CAR.slug));
      expect(tw).toBe(og);
      expect(og).not.toContain(".webp");
    }
  });

  it("changes the preview URL when the hero changes", () => {
    const before = carOgImagePath(CAR, CAR.slug);
    const after = carOgImagePath(
      { ...CAR, heroImageUrl: "/cars/nissan-patrol-y63/rear.webp" },
      CAR.slug,
    );
    expect(after).not.toBe(before);
  });

  it("falls back to the first gallery image, then the site card", () => {
    expect(carOgSource({ ...CAR, heroImageUrl: "" })).toBe(CAR.images[0]);
    expect(
      carOgImagePath({ ...CAR, heroImageUrl: "", images: [] }, CAR.slug),
    ).toBe("/og/default-audi-r8.jpg");
  });

  it("keeps a long-form notes description under 155", () => {
    const notes =
      "Bentley's first battery-electric car and its fourth model line, designed, engineered and built at Crewe. " +
      "A 113 kWh battery of 192 lithium-ion pouch cells runs at 800 volts for up to 375 miles WLTP.";
    const meta = buildCarMetadata({ ...CAR, notes }, CAR.slug);
    // The first sentence alone is under 120, so it carries the quote line.
    expect(meta.description).toBe(
      "Bentley's first battery-electric car and its fourth model line, designed, engineered and built at Crewe. Get a landed quote to your port.",
    );
    expect(meta.openGraph?.description).toBe(meta.description);
    // Notes too short for a snippet fall back to a sentence about the car.
    const short = String(buildCarMetadata(CAR, CAR.slug).description);
    expect(short).toBe(
      "Import the 2027 Nissan Patrol: its full specification, the gallery and a landed quote to your port, worked out before you commit.",
    );
    expect(short.length).toBeGreaterThanOrEqual(120);
    expect(short.length).toBeLessThan(155);
  });
});

describe("carPath", () => {
  it("prefers the slug and falls back to the id", () => {
    expect(carPath(CAR, "ignored")).toBe("/b2c/gallery/nissan-patrol-y63");
    expect(carPath({ ...CAR, slug: "" }, CAR._id)).toBe(
      `/b2c/gallery/${CAR._id}`,
    );
  });

  it("carries the destination segment", () => {
    expect(carPath(CAR, CAR.slug, getDestination("kenya"))).toBe(
      "/b2c/gallery/nissan-patrol-y63/import-to-kenya",
    );
  });
});

describe("buildCarJsonLd", () => {
  it("describes the car as a Car with a breadcrumb trail", () => {
    // biome-ignore lint/suspicious/noExplicitAny: schema.org graph
    const graph = buildCarJsonLd(CAR, CAR.slug)["@graph"] as any[];
    const product = graph.find((n) => n["@type"] === "Car");
    const crumbs = graph.find((n) => n["@type"] === "BreadcrumbList");

    expect(product.name).toBe("2027 Nissan Patrol");
    expect(product.brand.name).toBe("Nissan");
    expect(product.countryOfOrigin.name).toBe("Australia");
    expect(product.steeringPosition).toBe("RightHandDriving");
    expect(crumbs.itemListElement).toHaveLength(3);
    expect(crumbs.itemListElement.at(-1).item).toBe(
      "https://www.providenceauto.co.uk/b2c/gallery/nissan-patrol-y63",
    );
  });

  // A Patrol is built in Japan and exported from Australia. The structured data
  // names the factory's country; the duty copy must keep following the export
  // country, or the page would promise Japan's zero duty to an Irish buyer.
  it("states where the car was built without borrowing that country's duty", () => {
    const ireland = getDestination("ireland");
    if (!ireland) throw new Error("ireland missing");
    const built = { ...CAR, builtIn: "Japan" };
    const graph = buildCarJsonLd(built, CAR.slug, ireland)[
      "@graph"
      // biome-ignore lint/suspicious/noExplicitAny: schema.org graph
    ] as any[];
    const product = graph.find((n) => n["@type"] === "Car");

    expect(product.countryOfOrigin.name).toBe("Japan");
    expect(JSON.stringify(graph)).not.toContain("zero customs duty");
    expect(
      String(buildCarMetadata(built, CAR.slug, ireland).description),
    ).not.toContain("zero customs duty");
  });

  it("does not give a German car Japan's duty because Japan exported it", () => {
    const ireland = getDestination("ireland");
    if (!ireland) throw new Error("ireland missing");
    const head = (builtIn: string) =>
      JSON.stringify([
        buildCarJsonLd(
          { ...CAR, countryOfOrigin: "Japan", builtIn },
          CAR.slug,
          ireland,
        ),
        buildCarMetadata(
          { ...CAR, countryOfOrigin: "Japan", builtIn },
          CAR.slug,
          ireland,
        ).description,
      ]);

    expect(head("Germany")).not.toContain("zero customs duty");
    // Stating the same country twice, or none, changes nothing.
    expect(head("japan")).toContain("zero customs duty");
    expect(head("")).toContain("zero customs duty");
  });

  it("adds a fourth breadcrumb for a destination", () => {
    const graph = buildCarJsonLd(CAR, CAR.slug, getDestination("kenya"))[
      "@graph"
      // biome-ignore lint/suspicious/noExplicitAny: schema.org graph
    ] as any[];
    const crumbs = graph.find((n) => n["@type"] === "BreadcrumbList");

    expect(crumbs.itemListElement).toHaveLength(4);
    expect(crumbs.itemListElement.at(-1).name).toBe("Import to Kenya");
    // The third crumb still points at the car page, not at the variant.
    expect(crumbs.itemListElement[2].item).toBe(
      "https://www.providenceauto.co.uk/b2c/gallery/nissan-patrol-y63",
    );
  });

  // A landed-cost estimate published as an Offer is a price Google shows and
  // we have not agreed to honour. See the note on buildCarJsonLd.
  it("never publishes a price", () => {
    const json = JSON.stringify(
      buildCarJsonLd(
        { ...CAR, pricing: [{ country: "Kenya", currency: "USD", amount: 1 }] },
        CAR.slug,
        getDestination("kenya"),
      ),
    );
    expect(json).not.toContain("offers");
    expect(json).not.toContain("priceCurrency");
  });

  it("omits image when the dossier has none", () => {
    const graph = buildCarJsonLd(
      { ...CAR, heroImageUrl: "", images: [] },
      CAR.slug,
    )[
      "@graph"
      // biome-ignore lint/suspicious/noExplicitAny: schema.org graph
    ] as any[];
    expect(graph.find((n) => n["@type"] === "Car").image).toBeUndefined();
  });
});

describe("RHD in a Chinese-brand car's title", () => {
  const ZEEKR = {
    ...CAR,
    make: "Zeekr",
    model: "7X",
    year: "2026",
    slug: "zeekr-7x",
    tags: ["chinese-cars"],
    steeringOptions: ["RHD"],
  };

  it("says RHD on a right-hand-drive-only Chinese-brand car", () => {
    expect(buildCarMetadata(ZEEKR, "x").title).toBe(
      "Import a 2026 Zeekr 7X RHD",
    );
  });

  it("keeps RHD on the per-country page, inside the title limit", () => {
    const kenya = getDestination("kenya");
    const title = String(buildCarMetadata(ZEEKR, "x", kenya).title);
    expect(title).toContain("RHD to Kenya");
    expect(title.length).toBeLessThan(42);
  });

  it("leaves every other car's title alone", () => {
    expect(titleSaysRhd(CAR)).toBe(false);
    expect(buildCarMetadata(CAR, "x").title).toBe(
      "Import a 2027 Nissan Patrol",
    );
  });

  it("does not claim RHD on a car sold in both hands", () => {
    expect(titleSaysRhd({ ...ZEEKR, steeringOptions: ["RHD", "LHD"] })).toBe(
      false,
    );
  });
});
