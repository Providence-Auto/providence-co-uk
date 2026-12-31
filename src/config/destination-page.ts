// ─────────────────────────────────────────────────────────────────────────────
// The shape of an "Import a car to <country>" landing page, the lines every one
// of them shares, and the rule that decides whether it may be indexed.
//
// seo-page-rules.md P-08. The list of pages is src/config/destination-pages.ts;
// the template is src/app/(marketing)/import-cars-to/[destination]/.
//
// This is a second file beside src/config/destinations.ts, not more fields in
// it, because that registry is sent to the browser with every car page and this
// copy must not be. The name, the drive side, the region and the inquiry form's
// country are still read from there, never repeated here.
//
// ── ADDING A COUNTRY ─────────────────────────────────────────────────────────
//
//   1. Write its entry in a file of its own, on import-to-ireland.ts's pattern.
//      The wording is agreed with the business first (page-types.md §3).
//   2. Give a fact a `source` only after opening that source, and set `checked`
//      to that day. A rate, a limit or a sea time without one fails the test.
//   3. Add it to DESTINATION_PAGES and to ARTICLE_CTA_ROUTES, and delete its row
//      from seo-planned.json.
//
// Too few sourced facts is not an error: the page renders, stays out of the
// index and the sitemap, and `destinationGaps` says what is missing.
// ─────────────────────────────────────────────────────────────────────────────

import {
  INSPECTION_STANDARD,
  listSentence,
  SHIPPING_DOCUMENTS,
  SOURCE_COUNTRY_PAGES,
} from "./countries";
import {
  countryKey,
  type DestinationConfig,
  getDestination,
} from "./destinations";

export const DESTINATION_BASE_PATH = "/import-cars-to";

/** Sourced facts a page needs before it may be indexed (P-08). */
export const MIN_SOURCED_FACTS = 5;

export type DestinationFactRow = {
  label: string;
  value: string;
  /**
   * Keys into the page's `sources`. Set on a fact about the country that was
   * read from an authority; left off a line about our own service.
   */
  source?: string[];
};

export type DestinationRoute = {
  /** Slug of the source country's page in src/config/countries.ts. */
  from: string;
  body: string;
  href: string;
  link: string;
  /** Set when `body` states a rule about this route. Keys into `sources`. */
  source?: string[];
};

export type DestinationPage = {
  /** Slug in src/config/destinations.ts. */
  slug: string;
  /**
   * The page's URL, when it is not `/import-cars-to/<slug>`. Ireland's page is
   * older than the family, and a live URL is never renamed (T-21).
   */
  legacyPath?: string;
  /** The country mid-sentence: "Ireland", "the UK", "the Bahamas". */
  place: string;
  /** Where the car lands, mid-sentence: "an Irish port", "Mombasa". */
  port: string;
  /** The one search this page owns (src/config/seo-registry.ts). */
  keyword: string;
  meta: { title: string; description: string; keywords: string[] };
  /** 40–55 words, starting "You can import a car to …". */
  answer: string;
  hero: { image: string; alt: string; ogImage: string };
  /** The day every source below was last opened, YYYY-MM-DD. */
  checked: string;
  sources: Record<string, { label: string; href: string }>;
  /** What the drive side means for the buyer. Follows "drives on the …". */
  driveSideNote?: string;
  /** This country's own rules. The shared rows are added by the template. */
  facts: DestinationFactRow[];
  steps: { title: string; desc: string }[];
  /** Tax lines of the quote, by name and never by rate. */
  taxes: string[];
  /** A tool that works the taxes out, where we have one. */
  taxTool?: { href: string; label: string; heroLabel: string };
  documents: {
    /** Prepared by us for this country, on top of the shared list. */
    withCar: string[];
    /** Full heading over the buyer's own list. */
    yoursHeading: string;
    yours: string[];
  };
  routes: DestinationRoute[];
  popular: {
    heading: string;
    items: { label: string; note: string; href: string }[];
  };
  faqs: { q: string; a: string }[];
  /** Blog slugs. The first is linked from the steps, the second from the quote. */
  guides: string[];
};

/** The registry entry a page belongs to. Throws, because a typo is a bug. */
export function destinationOf(page: DestinationPage): DestinationConfig {
  const destination = getDestination(page.slug);
  if (!destination) throw new Error(`No destination "${page.slug}"`);
  return destination;
}

export function destinationPagePath(page: DestinationPage): string {
  return page.legacyPath ?? `${DESTINATION_BASE_PATH}/${page.slug}`;
}

export function destinationHeading(page: DestinationPage): string {
  return `Import a car to ${page.place}`;
}

/** Our source countries, without the destination itself when it is one. */
export function exportCountries(page: DestinationPage): string {
  const own = countryKey(destinationOf(page).name);
  return listSentence(
    SOURCE_COUNTRY_PAGES.filter((c) => countryKey(c.shortName) !== own).map(
      (c) => c.country,
    ),
  );
}

export function routeCountry(route: DestinationRoute): string {
  const source = SOURCE_COUNTRY_PAGES.find((c) => c.slug === route.from);
  if (!source) throw new Error(`No source country "${route.from}"`);
  return source.country;
}

/** The whole table: our service first, then the country's own rules. */
export function destinationFacts(page: DestinationPage): DestinationFactRow[] {
  const { name, drives } = destinationOf(page);
  const note = page.driveSideNote ? `, ${page.driveSideNote}` : "";
  return [
    { label: "Drive side", value: `${name} drives on the ${drives}${note}` },
    {
      label: "Where we export from",
      value: `Our own teams in ${exportCountries(page)}`,
    },
    {
      label: "Before you pay",
      value: "Our multi-point inspection, photographed and sent to you",
    },
    {
      label: "Shipped to",
      value: `${page.port.charAt(0).toUpperCase()}${page.port.slice(1)}, CNF, under marine insurance`,
    },
    {
      label: "Sea time",
      value: "Confirmed in your quote, for your source country and sailing",
    },
    {
      label: "What you pay us",
      value: "The car, the export paperwork, freight and marine cover",
    },
    ...page.facts,
  ];
}

/** What the landed figure is made of — components, never a rate. */
export function destinationQuote(
  page: DestinationPage,
): { item: string; payee: string }[] {
  const ours = [
    "The car's price in its source country",
    "Export costs: inspection, deregistration and export paperwork",
    `Freight to ${page.port} and marine insurance`,
  ];
  return [
    ...ours.map((item) => ({ item, payee: "Paid to us" })),
    ...page.taxes.map((item) => ({ item, payee: "Paid in your name" })),
  ];
}

export function documentsWithCar(page: DestinationPage): string[] {
  return [
    "Our inspection report and photographs",
    "The export certificate or foreign registration document",
    ...SHIPPING_DOCUMENTS,
    ...page.documents.withCar,
  ];
}

/** The sources the page actually rests on, in the order they are listed. */
export function usedSources(
  page: DestinationPage,
): { label: string; href: string }[] {
  const used = new Set(
    [...page.facts, ...page.routes].flatMap((row) => row.source ?? []),
  );
  return Object.entries(page.sources)
    .filter(([key]) => used.has(key))
    .map(([, source]) => source);
}

/**
 * What a page still needs before it may be indexed: P-08 asks for five sourced
 * facts about the country and one source route with a sourced rule of its own.
 * Empty means it is ready.
 */
export function destinationGaps(page: DestinationPage): string[] {
  const gaps: string[] = [];
  const sourced = page.facts.filter((f) => f.source?.length).length;
  if (sourced < MIN_SOURCED_FACTS) {
    gaps.push(`${sourced} of ${MIN_SOURCED_FACTS} sourced country facts`);
  }
  if (!page.routes.some((route) => route.source?.length)) {
    gaps.push("no source route with a sourced rule");
  }
  return gaps;
}

export function destinationIndexable(page: DestinationPage): boolean {
  return destinationGaps(page).length === 0;
}

// ── Lines a country's entry can reuse ────────────────────────────────────────

export const INSPECT_STEP = {
  title: "We inspect it before you pay",
  desc: INSPECTION_STANDARD,
};

export const PAYMENT_FAQ = {
  q: "When do I pay, and is my money protected?",
  a: "Your funds are held and released only once the car is confirmed, inspected and cleared for shipment. You see our inspection report and photographs first, and if the car does not match the description you approved, it does not ship and you are not charged.",
};

/** `taxes` names them mid-sentence: "duty, VAT and VRT". */
export const quoteFaq = (place: string, port: string, taxes: string) => ({
  q: `How do I get a quote to import a car to ${place}?`,
  a: `Send the make, model, year and budget through the form on this page. A named consultant replies with the landed figure in two parts: what you pay us to ${port}, and the ${taxes} you pay in your own name. You see both before you commit to anything.`,
});

export const deliveryFaq = (port: string) => ({
  q: "Do you deliver the car to my door?",
  a: `No. We ship to ${port} on CNF terms, and collection from the port is yours to arrange. You receive the full document pack, and our team supports you through customs clearance and registration.`,
});
