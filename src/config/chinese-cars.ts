// /import-chinese-rhd-cars — Chinese-brand cars in right-hand drive, exported
// new from Australia and New Zealand.
//
// A landing page under page-types.md §3, a P-11 vehicle-class page in
// seo-page-rules.md (an origin class, like /indian-manufactured-cars). The
// business asked for it on 2026-11-30 (BYD, Jaecoo, Omoda, Jetour, Xpeng,
// Chery, Geely, Zeekr and the like in right-hand drive, sourced from Australia
// or New Zealand, with twelve listings on it) and answered the same day that
// these cars are exported **new, from dealers in Australia and New Zealand**.
//
// Re-targeted the same day after an SEO audit, on the business's instruction:
// the page ranks for "Chinese RHD cars" queries — the class, each make and
// each model — not for "import from Australia/New Zealand", and it says why
// the cars are exported from those two markets. The URL moved from
// /import-chinese-cars (it 308s here) to carry the keyword (seo-page-rules T-20).
//
// Every claim about Providence is on the list in seo-page-rules.md §2.2 or is
// the business's own answer above. Every world fact (duty, GST, luxury car
// tax, the EU's countervailing duty) names its primary source and was read on
// 30 November 2026:
//   • ABF, Customs Tariff Schedule 3, chapter 87 (last updated 1 Jul 2026):
//     passenger cars 8703 at 5% general rate.
//   • ABF, Schedule 12 "Chinese originating goods" (last updated 20 Oct 2026):
//     all rates Free except the listed lines; 8703 is not listed.
//   • NZ Customs, Working Tariff Document, Section XVII (effective 20 Oct
//     2026): 8703 passenger cars "Free" at the normal tariff.
//   • ATO, "GST-free sales" (updated 14 Sep 2026): exported goods are
//     GST-free if exported within 60 days of payment or invoice.
//   • ATO, "When luxury car tax doesn't apply" (updated 16 Apr 2024): LCT
//     doesn't apply "to a car exported as a GST-free export".
//   • ATO, "How GST works": GST "is a broad-based tax of 10%".
//   • IRD, "Zero-rated supplies" (updated 22 Jun 2026): exported goods qualify
//     for zero-rating if exported within 28 days of the time of supply.
//   • UK Trade Tariff, commodity 8703 80 10 90: 10% third-country duty
//     (erga omnes), no preferential rate for China.
//   • Commission Implementing Regulation (EU) 2024/2754 of 29 October 2024:
//     definitive countervailing duty on new battery-electric cars originating
//     in China — BYD 17.0%, Geely 18.8%, SAIC 35.3%, other cooperating 20.7%,
//     all others 35.3%.
// Deliberately absent: any price or "cheapest" claim (the guides compare
// listed prices with their basis stated), Jetour (not on sale in AU or NZ),
// and any warranty claim.

import { COUNTRY_BASE_PATH } from "@/config/countries";

export const CHINESE_CARS_PATH = "/import-chinese-rhd-cars";
/** The page's first URL; next.config.ts 308s it here. */
export const CHINESE_CARS_OLD_PATH = "/import-chinese-cars";
/** The landing-page tag every listing on this page carries. */
export const CHINESE_CARS_TAG = "chinese-cars";
/** The date every rate and rule on the page was read at its source. */
export const CHINESE_CARS_CHECKED = "30 November 2026";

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
export type ChineseMake = (typeof CHINESE_MAKES)[number];

/** "BYD, Chery, … and Zeekr". */
export const CHINESE_MAKES_SENTENCE = `${CHINESE_MAKES.slice(0, -1).join(
  ", ",
)} and ${CHINESE_MAKES[CHINESE_MAKES.length - 1]}`;

/** The two source markets, as `COUNTRY_PAGES` slugs. */
export const CHINESE_CAR_SOURCES = ["australia", "new-zealand"] as const;

export const CHINESE_CARS_TITLE =
  "Import Chinese RHD Cars: BYD, Jaecoo, Chery & More";

export const CHINESE_CARS_DESCRIPTION =
  "Import Chinese RHD cars new, from BYD, Jaecoo, Chery, Xpeng, Geely and Zeekr, exported from Australia and New Zealand. Get your landed quote first.";

// The direct answer (BLUF, and the AI-answer extract). 40–55 words.
export const CHINESE_CARS_ANSWER =
  "You can import Chinese RHD cars new, from BYD, Jaecoo, Omoda, Chery, Xpeng, Geely and Zeekr, in the right-hand-drive specification sold in Australia and New Zealand. Our own teams there inspect each car before your money moves and export it to your port, and you see one landed figure before you commit.";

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
];

/**
 * One line per model, keyed by the dossier slug. The page renders a model only
 * when its dossier is live, so a link never points at a missing page. Every
 * figure is the manufacturer's own (see each brief in scripts/briefs/).
 */
export type ChineseModel = {
  slug: string;
  make: ChineseMake;
  model: string;
  line: string;
  /**
   * Where we export it from, printed beside the line. Left out on purpose for
   * a model whose source country the page does not name (business
   * instruction 2026-12-22: the Omoda C9 SHS and Jaecoo J5 Hybrid).
   */
  source?: "Australia" | "New Zealand";
};

export const CHINESE_MODELS: ChineseModel[] = [
  {
    slug: "byd-shark-6",
    make: "BYD",
    model: "Shark 6",
    line: "Plug-in hybrid dual-cab ute, 321–350 kW, up to 3,500 kg braked towing",
    source: "Australia",
  },
  {
    slug: "byd-sealion-7",
    make: "BYD",
    model: "Sealion 7",
    line: "Electric mid-size SUV, 82.56 kWh battery, 230–390 kW",
    source: "Australia",
  },
  {
    slug: "byd-sealion-6",
    make: "BYD",
    model: "Sealion 6",
    line: "Plug-in hybrid mid-size SUV, up to 140 km electric range (NEDC)",
    source: "Australia",
  },
  {
    slug: "byd-atto-3-evo",
    make: "BYD",
    model: "Atto 3 EVO",
    line: "Electric compact SUV, 420–510 km range (WLTP)",
    source: "Australia",
  },
  {
    slug: "chery-tiggo-4",
    make: "Chery",
    model: "Tiggo 4",
    line: "Small SUV, 1.5-litre turbo petrol or 1.5-litre hybrid",
    source: "Australia",
  },
  {
    slug: "chery-tiggo-7",
    make: "Chery",
    model: "Tiggo 7",
    line: "Mid-size SUV, turbo petrol or Super Hybrid plug-in hybrid",
    source: "Australia",
  },
  {
    slug: "geely-ex5",
    make: "Geely",
    model: "EX5",
    line: "Electric mid-size SUV, 450–475 km range (WLTP)",
    source: "Australia",
  },
  {
    slug: "jaecoo-j5-hybrid",
    make: "Jaecoo",
    model: "J5 Hybrid",
    line: "Hybrid compact SUV, 165 kW and 295 Nm, 5.3 L/100 km",
  },
  {
    slug: "jaecoo-j7-shs",
    make: "Jaecoo",
    model: "J7 SHS",
    line: "Plug-in hybrid SUV, 106 km electric range (NEDC), 2WD or AWD",
    source: "New Zealand",
  },
  {
    slug: "jaecoo-j8-shs",
    make: "Jaecoo",
    model: "J8 SHS",
    line: "Seven-seat plug-in hybrid SUV, 315 kW, all-wheel drive",
    source: "New Zealand",
  },
  {
    slug: "omoda-e5",
    make: "Omoda",
    model: "E5",
    line: "Electric compact SUV, 430 km range (WLTP)",
    source: "New Zealand",
  },
  {
    slug: "omoda-c9-shs",
    make: "Omoda",
    model: "C9 SHS",
    line: "Plug-in hybrid SUV, three motors, all-wheel drive, 149 km electric range (WLTP)",
  },
  {
    slug: "xpeng-g6",
    make: "Xpeng",
    model: "G6",
    line: "Electric coupe SUV, 800-volt platform, 480–525 km range (WLTP)",
    source: "Australia",
  },
  {
    slug: "zeekr-7x",
    make: "Zeekr",
    model: "7X",
    line: "Electric SUV, 800-volt system, 310–475 kW",
    source: "Australia",
  },
];

/**
 * Why the cars are exported from Australia and New Zealand: the business's
 * instruction (2026-11-30), stated as sourced facts. The guides make the
 * argument with prices; the page states the rules and links them.
 */
export const CHINESE_CARS_WHY: { title: string; body: string }[] = [
  {
    title: "Both markets sell these brands new in right-hand drive.",
    body: "BYD, Chery, Geely, Jaecoo, Omoda, Xpeng and Zeekr each sell a right-hand-drive range new in Australia or New Zealand, so the car you import is a current factory model in the hand your country drives.",
  },
  {
    title: "Australia charges no customs duty on Chinese-built cars.",
    body: "Under the China–Australia Free Trade Agreement, cars originating in China enter Australia free of duty (ABF, Customs Tariff Schedule 12), against a 5% general rate on passenger cars (Schedule 3).",
  },
  {
    title: "New Zealand charges no customs duty on passenger cars at all.",
    body: "The New Zealand Customs Working Tariff lists passenger cars at a normal tariff of Free, whatever their origin.",
  },
  {
    title: "An export leaves the local consumption taxes behind.",
    body: "In Australia, goods exported within 60 days of payment or invoice are GST-free, and luxury car tax doesn't apply to a car exported as a GST-free export (ATO). In New Zealand, exported goods are zero-rated for GST when exported within 28 days (IRD).",
  },
];

/**
 * What changes at the buyer's border. A China-built car is still Chinese for
 * customs wherever it was bought, so the destination's rate for a China-origin
 * car applies. Only markets with a rate read at its source are named.
 */
export const CHINESE_CARS_DESTINATIONS: { market: string; rule: string }[] = [
  {
    market: "United Kingdom",
    rule: "The UK Trade Tariff sets 10% third-country duty on passenger cars, with no preferential rate for China. Import VAT is charged on top.",
  },
  {
    market: "Ireland",
    rule: "A new battery-electric car made in China pays an EU countervailing duty on top of customs duty and VAT: 17.0% for BYD, 18.8% for Geely group makers, 20.7% for other cooperating makers and 35.3% for all others (Regulation (EU) 2024/2754). VRT is then charged at registration.",
  },
  {
    market: "Kenya, Tanzania, Uganda, Fiji and Sri Lanka",
    rule: "Duty and local taxes for your exact car, by its origin and powertrain, are confirmed by your consultant before you commit.",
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
    q: "Can I buy a Chinese car in right-hand drive and ship it to my country?",
    a: "Yes. You can import Chinese RHD cars from BYD, Jaecoo, Omoda, Chery, Xpeng, Geely and Zeekr new from dealers in Australia or New Zealand, where they are sold new in that hand. Our own teams there inspect the car and export it to your port, with one landed figure agreed first.",
  },
  {
    q: "Why are Chinese RHD cars imported from Australia and New Zealand?",
    a: "Both sell these brands new in right-hand drive. Australia charges no customs duty on Chinese-built cars under its free trade agreement with China, New Zealand charges none on passenger cars, and in both an export leaves the local GST behind under the tax authorities' export rules.",
  },
  {
    q: "Is a Chinese car exported from Australia still Chinese at my border?",
    a: "Yes. Customs duty follows the country where the car was made, not the country it was shipped from, so your country's rate for a China-built car applies. In Ireland that includes the EU's countervailing duty on Chinese battery-electric cars. Your consultant confirms the rate before you commit.",
  },
  {
    q: "Are the cars new or used?",
    a: "New. Our teams in Australia and New Zealand export these models new from local dealers, in the grade and colour you choose. Tell us the exact specification and your destination port, and you see the landed figure for that car before anything is committed.",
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

/** The guides that own the research queries (the Chinese RHD cluster first). */
export const CHINESE_CARS_GUIDES = [
  {
    slug: "how-to-import-a-chinese-rhd-car",
    label: "How to import a Chinese RHD car",
  },
  {
    slug: "where-chinese-rhd-cars-are-cheapest",
    label: "Where Chinese RHD cars are cheapest to import from",
  },
  {
    slug: "why-chinese-cars-are-cheaper-in-australia",
    label: "Why Chinese cars cost less in Australia",
  },
  {
    slug: "why-chinese-cars-are-cheaper-in-new-zealand",
    label: "Why Chinese cars cost less in New Zealand",
  },
  {
    slug: "landed-cost-of-a-chinese-rhd-car",
    label: "The landed cost of a Chinese RHD car",
  },
  {
    slug: "why-import-a-car-from-australia",
    label: "Why import a car from Australia",
  },
  {
    slug: "why-import-a-car-from-new-zealand",
    label: "Why import a car from New Zealand",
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
