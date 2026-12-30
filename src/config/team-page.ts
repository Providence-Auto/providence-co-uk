// ─────────────────────────────────────────────────────────────────────────────
// Providence Auto — /team, the page for "car import consultant".
//
// The page answers someone looking for a *person*: a consultant to import a car
// to a given country, from a given country, or of a given type, and anyone who
// wants automotive advice or a free consultation first (business instruction
// 2026-12-31). It does not compete with the pages that own the product
// searches: "import cars from Japan" stays with /import-cars-from/japan and
// "import luxury cars" with /import/luxury-cars, and every section here links
// to its owner instead of using that phrase as a heading.
//
// Rules this file is written under:
//
//  1. Nothing is said about a consultant that is not on their own profile. The
//     country table names a consultant only where their profile lists that
//     country (`consultantsForCountry`).
//  2. No tax, duty or age *figure*. The destination table says what is checked,
//     and each check is one src/config/destinations.ts already carries for that
//     market. The numbers live on the guides, sourced and dated.
//  3. "Free" is the consultation, never the import (business instruction
//     2026-12-31).
//  4. No grade or inspection standard is stated for a collectable car: how the
//     inspection applies to a classic is still an open question
//     (search-query-map.md §6.14).
// ─────────────────────────────────────────────────────────────────────────────

import {
  listSentence,
  SOURCE_COUNTRIES_SENTENCE,
  SOURCE_COUNTRY_PAGES,
} from "@/config/countries";
import {
  countryKey,
  DESTINATIONS,
  type DestinationConfig,
} from "@/config/destinations";

export const TEAM_PATH = "/team";

export const TEAM_TITLE =
  "Car Import Consultants: Free Consultation | Providence Auto";

export const TEAM_DESCRIPTION =
  "Talk to a car import consultant, free. Import a car to your country, from any of seven countries, or find a collectable or luxury car. Ask us today.";

export const TEAM_KEYWORDS = [
  "car import consultant",
  "car import consultants",
  "free car import consultation",
  "car import specialist",
  "luxury car import consultant",
  "collectable car sourcing consultation",
  "automotive advice",
];

export const TEAM_H1 = "Car import consultants for your country and your car";

/** The direct answer under the H1: 40–55 words, quotable on its own. */
export const TEAM_ANSWER =
  "You can talk to a car import consultant free of charge, before you commit to a car. One named person advises on the car, your country's import rules and the landed price, then stays with your import from the first message until the car reaches your port, and supports its clearance.";

/** Opens the inquiry form with this page recorded as where the lead came from. */
export const TEAM_REQUEST_HREF = `/request?ref=${encodeURIComponent(TEAM_PATH)}`;

export const TEAM_WHATSAPP_MESSAGE =
  "Hi Providence Auto, I'd like a free consultation about importing a car.";

// ── Free consultation ────────────────────────────────────────────────────────

export const CONSULTATIONS: { title: string; body: string }[] = [
  {
    title: "Automotive advice before you choose a car",
    body: "Not sure which model, year or country suits you? Tell a consultant your budget and where the car is going. You get a straight answer on what can be registered there, and what it costs landed at your port.",
  },
  {
    title: "Finding a collectable car",
    body: "Name the model, the year and the specification you want. Your consultant looks for it through our teams in seven countries, and tells you what the history and the paperwork show before you decide.",
  },
  {
    title: "Exporting a luxury car to your country",
    body: "Rolls-Royce, Ferrari, Bentley or Maybach: your consultant compares the source countries, explains the export paperwork and gives you one landed price. We export the car and ship it to your port.",
  },
];

// ── To a country ─────────────────────────────────────────────────────────────

type DestinationCheck = { checks: string; arrives: string };

/**
 * What a consultant confirms first for each market we hold reviewed rules for.
 * Every item restates a claim on that market's entry in
 * src/config/destinations.ts, without its figures.
 */
export const DESTINATION_CHECKS: Record<string, DestinationCheck> = {
  "united-kingdom": {
    checks: "Duty and VAT, and the NOVA and DVLA paperwork.",
    arrives: "Arrives at a UK port.",
  },
  ireland: {
    checks: "Duty, VAT and VRT, and the NCTS inspection papers.",
    arrives: "Arrives at an Irish port.",
  },
  kenya: {
    checks:
      "The age limit, the right-hand-drive rule and the pre-export inspection.",
    arrives: "Arrives at Mombasa.",
  },
  tanzania: {
    checks:
      "The extra excise on older cars, the right-hand-drive rule and the pre-shipment inspection.",
    arrives: "Arrives at Dar es Salaam.",
  },
  uganda: {
    checks: "The age limit and the URA taxes.",
    arrives: "Arrives at Mombasa, then travels overland to Kampala.",
  },
  mauritius: {
    checks:
      "The excise band for the engine size, the right-hand-drive rule and the import permit.",
    arrives: "Arrives at Port Louis.",
  },
  seychelles: {
    checks:
      "Whether a used car qualifies for a concession, and the right-hand-drive rule.",
    arrives: "Arrives at Port Victoria.",
  },
  "trinidad-and-tobago": {
    checks:
      "The age limit, the right-hand-drive rule and the import licence, before the car ships.",
    arrives: "Arrives at Port of Spain.",
  },
  jamaica: {
    checks:
      "The age limit, the right-hand-drive rule and the Trade Board licence, before the car ships.",
    arrives: "Arrives at Kingston.",
  },
  grenada: {
    checks:
      "The environmental levy, which rises with the car's age, and the right-hand-drive rule.",
    arrives: "Arrives at St George's.",
  },
  "new-zealand": {
    checks: "The entry-certification standards and the MPI biosecurity clean.",
    arrives: "Arrives at a New Zealand port.",
  },
};

/** The landing page that owns "import a car to <country>", where one exists. */
export const DESTINATION_PAGES: Record<
  string,
  { href: string; label: string }
> = {
  "united-kingdom": {
    href: "/import-japanese-cars/uk",
    label: "Import Japanese cars to the UK",
  },
  ireland: { href: "/import-cars-to-ireland", label: "Import cars to Ireland" },
};

export type DestinationRow = DestinationCheck & {
  slug: string;
  name: string;
  page?: { href: string; label: string };
};

/**
 * Markets with a row of their own. `focusList: false` markets stay in the
 * complete list below the table (business-context.md §14.2).
 */
export function destinationRows(): DestinationRow[] {
  return DESTINATIONS.flatMap((d) => {
    const check = DESTINATION_CHECKS[d.slug];
    return check && d.focusList
      ? [
          {
            slug: d.slug,
            name: d.name,
            ...check,
            page: DESTINATION_PAGES[d.slug],
          },
        ]
      : [];
  });
}

/** Every other market we ship to, in registry order. */
export function otherDestinations(): DestinationConfig[] {
  const shown = new Set(destinationRows().map((r) => r.slug));
  return DESTINATIONS.filter((d) => !shown.has(d.slug));
}

// ── From a country ───────────────────────────────────────────────────────────

export type TeamMember = {
  slug: string;
  displayName: string;
  sourcingCountries: { country: string; flag: string; note: string }[];
};

/**
 * A profile's countries without the blank rows the editor can leave behind,
 * which rendered as an empty badge.
 */
export function namedCountries<T extends { country?: string | null }>(
  countries: T[] | null | undefined,
): T[] {
  return (countries ?? []).filter((c) => c.country?.trim());
}

/** Each country a profile names: one row may hold two ("Australia and New Zealand"). */
function countryParts(
  countries: { country?: string | null }[] | null | undefined,
): string[] {
  return namedCountries(countries).flatMap((c) =>
    (c.country ?? "")
      .split(/\s+and\s+|[,&/]/i)
      .map((part) => part.replace(/^\s*the\s+/i, "").trim())
      .filter(Boolean),
  );
}

/** The consultants whose own profile lists this country. */
export function consultantsForCountry<M extends TeamMember>(
  members: M[],
  country: string,
): M[] {
  const wanted = countryKey(country.replace(/^the\s+/i, ""));
  return members.filter((m) =>
    countryParts(m.sourcingCountries).some((c) => countryKey(c) === wanted),
  );
}

// ── By type of car ───────────────────────────────────────────────────────────

/** Tag pages offered as car types, in page order. Shown only while indexable. */
export const TEAM_TAGS = [
  "luxury-cars",
  "suvs",
  "electric-cars",
  "hybrid-cars",
  "7-seater-cars",
];

type NamedVehicle = { make?: string | null; model?: string | null };

/**
 * A few models to name in a row, one per make. Cars already named in another
 * row (`used`) come last, so an electric SUV does not head three rows running.
 * Adds what it picks to `used`.
 */
export function modelExamples(
  vehicles: NamedVehicle[],
  used: Set<string> = new Set(),
  limit = 4,
): string[] {
  const named = vehicles
    .map((v) => ({
      make: (v.make ?? "").trim(),
      name: `${v.make ?? ""} ${v.model ?? ""}`.replace(/\s+/g, " ").trim(),
    }))
    .filter((v) => v.name);
  const makes = new Set<string>();
  const picked: string[] = [];
  for (const v of [
    ...named.filter((v) => !used.has(v.name)),
    ...named.filter((v) => used.has(v.name)),
  ]) {
    if (picked.length === limit) break;
    if (makes.has(v.make)) continue;
    makes.add(v.make);
    picked.push(v.name);
  }
  for (const name of picked) used.add(name);
  return picked;
}

/** The consultant who takes left-hand-drive inquiries, by profile slug. */
export const LHD_CONSULTANT_SLUG = "amy-woodings";

// ── Steps ────────────────────────────────────────────────────────────────────

export const TEAM_STEPS: { title: string; desc: string }[] = [
  {
    title: "You talk to a consultant for free",
    desc: "Tell them the car, your budget and the country it is going to. They confirm that country's import rules before you commit to anything.",
  },
  {
    title: "You see one landed price",
    desc: "It is itemised: the price to your port that you pay us, and the duty and taxes you pay in your own country, in your own name.",
  },
  {
    title: "We inspect the car before you pay",
    desc: "Our own team inspects it and sends you the photographs. If it does not match what you approved, it does not ship and you are not charged.",
  },
  {
    title: "We clear it for export and ship it",
    desc: "The car sails by RoRo or container under marine insurance, and your consultant sends you the tracking updates.",
  },
  {
    title: "You receive it at your port",
    desc: "The full document pack is ready when the car arrives. Your consultant supports you through customs clearance and the registration paperwork.",
  },
];

// ── Questions ────────────────────────────────────────────────────────────────

export const TEAM_FAQS: { q: string; a: string }[] = [
  {
    q: "What does a car import consultant do?",
    a: "A car import consultant is your one contact for the whole import. At Providence Auto they advise on the car, confirm your country's import rules, give you one landed price, arrange the inspection, export paperwork and shipping through our own teams, and support you through clearance at your port.",
  },
  {
    q: "Is the consultation free?",
    a: "Yes. Talking to a consultant costs nothing, and you don't have to commit to a car first. Ask for advice on a model, a country's import rules or the landed cost. You only pay when you decide to import, and your payment is released only after the car has been inspected.",
  },
  {
    q: "Can a consultant help me import a car to my country?",
    a: `Yes, if it is one of the ${DESTINATIONS.length} countries on this page. Your consultant confirms the age limit, the drive side and the inspection rules for your exact car before you commit, then ships it to your port. The import entry and the registration are made in your name.`,
  },
  {
    q: "Which countries can I import a car from?",
    a: `You can import a car from ${SOURCE_COUNTRIES_SENTENCE}. We have our own team in each one, so the car is inspected by our people before you pay. If you're not sure which country suits your car, your consultant compares the landed price from each.`,
  },
  {
    q: "Can you help me find a collectable or classic car?",
    a: "Yes. The first consultation is free: name the model, the year and the specification you want. Your consultant looks for it through our teams in seven countries and tells you what the history and paperwork show. They also check whether your country treats an older car differently.",
  },
  {
    q: "Can I get advice on exporting a luxury car to my country?",
    a: "Yes, and the consultation is free. Your consultant compares the source countries for the car you want, explains the export paperwork and gives you one landed price to your port. For left-hand-drive countries, we export luxury, sports and hyper cars from Japan.",
  },
  {
    q: "Is a car import consultant the same as a customs agent?",
    a: "No. A customs agent makes the import entry in your country. Your consultant finds the car, prices it, and has it inspected, exported and shipped to your port, then prepares the document pack your customs agent needs. The entry is made in your name, with our support.",
  },
];

// ── Consultant pages ─────────────────────────────────────────────────────────

/** A country as it reads mid-sentence: "the UK", however the profile spells it. */
function inSentenceCountry(name: string): string {
  const key = countryKey(name);
  return (
    SOURCE_COUNTRY_PAGES.find((c) => countryKey(c.shortName) === key)
      ?.country ?? name
  );
}

/**
 * The meta description of a consultant's page, 120–155 characters: the name,
 * the countries on their profile where they fit, and the offer
 * (sales-profile-spec.md, "SEO / meta"). It used to be the tagline alone, which
 * is how six of the nine shipped with 27 to 64 characters.
 */
export function consultantDescription(p: {
  displayName?: string | null;
  sourcingCountries?: { country?: string | null }[] | null;
}): string {
  const name = p.displayName?.trim() || "a named consultant";
  const countries = countryParts(p.sourcingCountries).map(inSentenceCountry);
  const candidates = [
    countries.length > 0 &&
      `Import a car from ${listSentence(countries)} with ${name}, a Providence Auto sales consultant. Ask for a free consultation and one landed price.`,
    countries.length > 0 &&
      `Import a car from ${listSentence(countries)} with ${name} of Providence Auto. Ask for a free consultation today.`,
    `Import a car with ${name}, a Providence Auto sales consultant. Ask for a free consultation and get one landed price to your port.`,
    `Import a car with ${name}, a Providence Auto sales consultant. Ask for a free consultation today.`,
  ].filter((d): d is string => Boolean(d));
  return (
    candidates.find((d) => d.length >= 120 && d.length <= 155) ??
    candidates.filter((d) => d.length <= 155).at(-1) ??
    candidates[candidates.length - 1]
  );
}
