// What the home page must never lose (redesigned 2027-01-02): every sentence,
// link and logo that was on it before, plus the facts it now reads from code.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";
import { describe, expect, it, vi } from "vitest";
import { SOURCE_COUNTRY_PAGES } from "@/config/countries";
import {
  COMPANY_FIGURES,
  DESTINATION_COUNT,
} from "@/config/destination-markets";
import {
  BRAND_LOGOS,
  FLAG_LOGOS,
  HOME_GLOBE_PALETTE,
  HOME_TILES,
} from "@/config/home";
import { isRegisteredTag, tagPath } from "@/config/vehicle-tags";

vi.mock("@/actions/spec-actions", () => ({
  getGalleryPreviewCars: vi.fn(async () => ({ success: true, data: [] })),
}));
vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({ push: vi.fn() }),
}));

const { default: Page, metadata } = await import("@/app/page");

const html = renderToStaticMarkup(<Page />);
const text = html
  .replace(/<[^>]+>/g, " ")
  .replace(/&#x27;/g, "'")
  .replace(/&amp;/g, "&")
  .replace(/\s+/g, " ")
  .replace(/ ([.,])/g, "$1");

describe("the home page keeps its content", () => {
  it.each([
    "World’s Largest Borderless Showroom.",
    "Import Any Car. From Any Country. To Any Port.",
    "Import your dream car anywhere in the world. Whether you are a car enthusiast or a dealership wanting to scale up, you can now import the exact vehicle you want, direct from the most tax-efficient markets on earth — through our own teams in the UK, Japan, the UAE, India, Thailand, Australia and New Zealand. We ship it to your port and support your clearance with the full document pack.",
    "Meet the seven countries behind every car",
    "Here’s how it works — request, export, ship.",
    "Tell us the car you want. Model, colour, trim — as specific as you like. We'll come back with a full global sourcing quote within 24 hours. No commitment required.",
    "We search the seven countries where we have our own teams to find your exact spec at the most tax-efficient price, and export it from there. Currency, supply, and timing all factored in. You see the comparison and approve the quote — nothing moves until you do.",
    "Your car is inspected, documented, exported and shipped to your destination port, with real-time updates at every stage. It arrives with the complete document pack, and our team supports you through clearance and registration.",
    "For Direct Buyers",
    "For 15 years we have supplied 200+ dealerships worldwide. Now you can import direct from the same markets they import from — and keep the margin a forecourt would have added.",
    "Find My Dream Car",
    "For Dealerships",
    "Import stock direct from our seven source countries, in the exact trims and specifications your customers ask for — and sell it without floor-planning it first.",
    "Scale Your Dealership",
    "The Gallery",
    "A curated selection of globally-sourced vehicles, ready to be commissioned to your exact specification.",
    "View Collection",
    "Trusted by our global partners",
    "Got a question? Message us.",
    "General enquiries go straight to our team on WhatsApp — pricing, timelines, whether a car can even be imported into your country. No form required.",
    "Chat on WhatsApp",
  ])("says: %s", (line) => {
    expect(text).toContain(line);
  });

  it("states the limits of the service (seo-page-rules.md T-82)", () => {
    expect(text).toContain(
      "We ship CNF to your destination port. You pay duty and local taxes in your own name, and we support your clearance with the full document pack.",
    );
  });

  it("has one H1, the offer", () => {
    expect(html.match(/<h1/g)).toHaveLength(1);
  });

  it("shows all 17 marques, 21 flags and 7 partners", () => {
    expect(BRAND_LOGOS).toHaveLength(17);
    expect(FLAG_LOGOS).toHaveLength(21);
    for (const logo of BRAND_LOGOS) expect(html).toContain(logo.src);
    for (const flag of FLAG_LOGOS) expect(html).toContain(flag.src);
    for (let i = 1; i <= 7; i++) {
      expect(html).toContain(`alt="Global Partner ${i}"`);
    }
  });

  it("keeps its title and canonical", () => {
    expect(metadata.title).toEqual({
      absolute: "Import Any Car, From Any Country | Providence Auto",
    });
    expect(metadata.alternates?.canonical).toBe("/");
  });
});

describe("the home page's links", () => {
  it("lands every Begin Inquiry button on the two paths", () => {
    expect(html).toContain('id="pathway-section"');
    expect(html).toContain('href="#pathway-section"');
    expect(html).toContain('href="/b2c"');
    expect(html).toContain('href="/b2b-inquiry"');
  });

  it("links the hub and each country we buy in", () => {
    expect(html).toContain('href="/import-cars-from"');
    expect(SOURCE_COUNTRY_PAGES).toHaveLength(7);
    for (const c of SOURCE_COUNTRY_PAGES) {
      expect(html).toContain(`href="/import-cars-from/${c.slug}"`);
    }
  });

  it("links six registered class pages", () => {
    expect(HOME_TILES).toHaveLength(6);
    for (const tile of HOME_TILES) {
      expect(isRegisteredTag(tile.tag)).toBe(true);
      expect(html).toContain(`href="${tagPath(tile.tag)}"`);
    }
  });
});

describe("the home page's figures come from code", () => {
  it("counts the destinations rather than typing them", () => {
    const figure = (label: string) =>
      COMPANY_FIGURES.find((f) => f.label === label)?.value;
    expect(figure("Destination markets served")).toBe(DESTINATION_COUNT);
    expect(figure("Countries with our own teams")).toBe(
      SOURCE_COUNTRY_PAGES.length,
    );
  });
});

describe("the home page's pictures and motion", () => {
  const dir = path.join(process.cwd(), "src/components/home");
  const sources = readdirSync(dir)
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => ({ f, src: readFileSync(path.join(dir, f), "utf8") }));

  it("only names pictures that exist", () => {
    const files = new Set(
      [...html.matchAll(/\/(?:home|car_logo|country\/flat)\/[\w.-]+/g)].map(
        (m) => m[0],
      ),
    );
    expect(files.size).toBeGreaterThan(45);
    for (const file of files) {
      expect(existsSync(path.join(process.cwd(), "public", file)), file).toBe(
        true,
      );
    }
  });

  // public/ is cached for 30 days. tile-* and studio-* have both held other
  // pictures, so a visitor who saw those would be shown the old ones.
  it("never brings back a tile filename that has been used before", () => {
    expect(html).not.toMatch(/\/home\/(?:tile|studio)-/);
  });

  // The uneven tiles were sent back on 2027-01-02: six equal pictures, no repeats.
  it("cuts all six tiles to one size", async () => {
    expect(new Set(HOME_TILES.map((t) => t.image)).size).toBe(6);
    for (const tile of HOME_TILES) {
      const { width, height } = await sharp(
        path.join(process.cwd(), "public", tile.image),
      ).metadata();
      expect([tile.image, width, height]).toEqual([tile.image, 1200, 800]);
    }
  });

  // An overflow-hidden ancestor is a scroll container, and a view() timeline
  // inside it never moves.
  it("never clips a scroll-linked element with overflow-hidden", () => {
    for (const { f, src } of sources) {
      if (src.includes("pa-scroll-")) {
        expect(src.includes("overflow-hidden"), f).toBe(false);
      }
    }
  });

  it("keeps scroll-linked motion behind the reduced-motion guard", () => {
    const css = readFileSync(
      path.join(process.cwd(), "src/app/globals.css"),
      "utf8",
    ).replace(/\/\*[\s\S]*?\*\//g, "");
    const start = css.search(
      /@media \(prefers-reduced-motion: no-preference\) \{\s*@supports \(animation-timeline: view\(\)\)/,
    );
    const end = css.indexOf("@keyframes pa-approach");
    expect(start).toBeGreaterThan(0);
    expect(css.slice(0, start) + css.slice(end)).not.toMatch(/\.pa-scroll-/);
  });

  it("draws exactly one route in red", () => {
    expect(HOME_GLOBE_PALETTE.arcs.filter((c) => c === "#e02639")).toHaveLength(
      1,
    );
  });
});
