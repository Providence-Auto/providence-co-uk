// /import-chinese-cars — Chinese-brand cars in right-hand drive, exported new
// from Australia and New Zealand.
//
// A landing page under page-types.md §3, a P-11 vehicle-class page in
// seo-page-rules.md (an origin class, like /indian-manufactured-cars). The
// business asked for it on 2026-11-30: a page marketing BYD, Jaecoo, Omoda,
// Jetour, Xpeng, Chery, Geely, Zeekr and the like in right-hand drive, with
// Australia or New Zealand as the source market and twelve model listings
// shown on it. The same day it answered that these cars are exported **new,
// from dealers in Australia and New Zealand**.
//
// The sections follow the agreed P-11 set: the keyword H1 and direct answer,
// a facts table for the class, the models (the listings, and the same models
// as text links), the steps, what the quote covers, the documents, the form,
// a pre-purchase FAQ, then the guides and the one secondary CTA.
//
// Every claim about Providence is on the list in seo-page-rules.md §2.2, or is
// the business's own answer above. Deliberately absent, and why:
// - Any price, "cheapest" or duty claim about Australia or New Zealand. The
//   request explained the business case (local pricing, 0% duty there), but
//   that is a world claim with no primary source checked, and the car is still
//   China-built at the buyer's own port, whatever it paid in Australia.
// - Jetour. It is not yet on sale in Australia or New Zealand (checked
//   2026-11-30), so no page names it as something you can import from there.
// - Any warranty claim. A manufacturer's warranty is written for its own
//   market; nothing documents how one travels with an exported car.

import { COUNTRY_BASE_PATH } from "@/config/countries";

export const CHINESE_CARS_PATH = "/import-chinese-cars";
/** The landing-page tag every listing on this page carries. */
export const CHINESE_CARS_TAG = "chinese-cars";

/** The makes on the page, in the form's spelling (CAR_MAKES). */
export const CHINESE_MAKES = [
  "BYD",
  "Chery",
  "Geely",
  "Jaecoo",
  "Omoda",
  "Xpeng",
  "Zeekr",
] as const;

/** "BYD, Chery, … and Zeekr". */
export const CHINESE_MAKES_SENTENCE = `${CHINESE_MAKES.slice(0, -1).join(
  ", ",
)} and ${CHINESE_MAKES[CHINESE_MAKES.length - 1]}`;

/** The two source markets, as `COUNTRY_PAGES` slugs. */
export const CHINESE_CAR_SOURCES = ["australia", "new-zealand"] as const;

export const CHINESE_CARS_TITLE =
  "Import Chinese Cars in RHD from Australia & NZ";

export const CHINESE_CARS_DESCRIPTION =
  "Import Chinese cars new in right-hand drive, from BYD to Zeekr, through our teams in Australia and New Zealand. See your landed quote first.";

// The direct answer (BLUF, and the AI-answer extract). 40–55 words.
export const CHINESE_CARS_ANSWER =
  "You can import Chinese cars in right-hand drive, new from dealers in Australia and New Zealand: BYD, Jaecoo, Omoda, Chery, Xpeng, Geely and Zeekr. Our own teams there inspect each car before your money moves and export it to your port, and you see one landed figure before you commit.";

// The proof line, as brand-position.md §9 writes it, less the destination
// count, which the page does not print.
export const CHINESE_CARS_PROOF = [
  "15+ years trading",
  "Our own teams in seven countries",
  "200+ dealership clients",
];

/** The class facts, as label → value. Plain values, no adjectives. */
export const CHINESE_CARS_FACTS: { label: string; value: string }[] = [
  {
    label: "Exported from",
    value: "Australia and New Zealand, by our own teams in both",
  },
  {
    label: "Steering",
    value: "Right-hand drive, as sold new in Australia and New Zealand",
  },
  {
    label: "Condition",
    value: "New, from dealers in Australia and New Zealand",
  },
  { label: "Makes", value: CHINESE_MAKES_SENTENCE },
  {
    label: "Powertrains",
    value:
      "Electric, plug-in hybrid, hybrid and petrol, depending on the model",
  },
  {
    label: "Inspection",
    value: "Multi-point and photographed, before your money moves",
  },
  {
    label: "Exporter of record",
    value: "Our own office in Australia or New Zealand",
  },
  {
    label: "How it ships",
    value:
      "RoRo or container, under marine cover and tracked by milestone, CNF to your port",
  },
  {
    label: "Where it ships",
    value:
      "Markets that drive on the left, among them the United Kingdom, Ireland, Kenya, Tanzania, Uganda, Mauritius and Fiji",
  },
];

export const CHINESE_CARS_STEPS = [
  {
    title: "Tell us the car and your port.",
    body: "The model, the grade, the colour, and the port you are importing to.",
  },
  {
    title: "See your landed figure.",
    body: "Itemised, with your country's import rules confirmed for that car, before you commit.",
  },
  {
    title: "We find it and inspect it.",
    body: "Our team in Australia or New Zealand finds the car new at a dealer and inspects it, photographed, before your money moves.",
  },
  {
    title: "We export it and ship it.",
    body: "Our own office clears it for export, and it ships RoRo or by container under marine cover, tracked by milestone.",
  },
  {
    title: "It arrives at your port.",
    body: "With the document pack and clearance support. The import entry, the duty and the registration are made in your name.",
  },
];

/** What the landed quote is made of: components, never a figure. */
export const CHINESE_CARS_QUOTE = {
  toUs: [
    "The car, new, in the grade and colour you chose",
    "Sea freight to your destination port",
    "Marine cover for the voyage",
  ],
  toCustoms: [
    "Import duty, at your country's rate for a China-built car",
    "VAT, GST or the local sales tax",
    "Any registration charge or levy your country adds",
  ],
};

/** Export-side documents, as the Australia and New Zealand pages list them, less deregistration (the car is new). */
export const CHINESE_CARS_DOCUMENTS = [
  "Proof of ownership",
  "Customs export declaration",
  "Biosecurity cleaning record where your country requires one",
  "The document pack for clearance at your port",
];

// Pre-purchase questions only, rendered as plain <h3> + <p> and read by the
// FAQPage JSON-LD from this same list. 40–60 words per answer.
export const CHINESE_CARS_FAQS = [
  {
    q: "Can I buy a BYD or a Jaecoo in right-hand drive and ship it to my country?",
    a: "Yes. You can import BYD, Jaecoo and the other Chinese brands on this page in right-hand drive, new from dealers in Australia or New Zealand, where they are sold new in that hand. Our own teams there inspect the car and export it to your port, with one landed figure agreed first.",
  },
  {
    q: "Are the cars new or used?",
    a: "New. Our teams in Australia and New Zealand export these models new from local dealers, in the grade and colour you choose. Tell us the exact specification and your destination port, and you see the landed figure for that car before anything is committed.",
  },
  {
    q: "Which countries can you ship a Chinese car to?",
    a: "Markets that drive on the left, among them the United Kingdom, Ireland, Kenya, Tanzania, Uganda, Mauritius and Fiji. Your consultant confirms your country's import rules for the exact car before you commit, and the car ships CNF to your port.",
  },
  {
    q: "What does my quote include?",
    a: "Your quote is one landed figure in two parts: the CNF price you pay us, which covers the car, freight and marine cover to your port, and the duty and local taxes you pay your own customs authority on arrival. You see it itemised before you commit.",
  },
  {
    q: "When does my money move?",
    a: "Your funds are held and released only once the car is confirmed, inspected and cleared for shipment, so you see the photographed inspection before your money moves. One named consultant owns your import, from your first message to the car's arrival at your port.",
  },
  {
    q: "Do you deliver the car to my door?",
    a: "No. We ship CNF to your country's port, under marine cover and with milestone tracking. Customs clearance, registration and the last stretch from the port are yours; we prepare the document pack, explain each step and support you through clearance.",
  },
];

/** The guides that own the research queries, and the two source pages. */
export const CHINESE_CARS_GUIDES = [
  {
    slug: "how-to-import-a-car-from-australia",
    label: "How to import a car from Australia",
  },
  {
    slug: "how-to-import-a-car-from-new-zealand",
    label: "How to import a car from New Zealand",
  },
  {
    slug: "cost-to-import-a-car-from-australia",
    label: "What it costs to import a car from Australia",
  },
  {
    slug: "cost-to-import-a-car-from-new-zealand",
    label: "What it costs to import a car from New Zealand",
  },
];

export const CHINESE_CARS_SOURCE_LINKS = [
  {
    href: `${COUNTRY_BASE_PATH}/australia`,
    label: "Import cars from Australia",
  },
  {
    href: `${COUNTRY_BASE_PATH}/new-zealand`,
    label: "Import cars from New Zealand",
  },
];
