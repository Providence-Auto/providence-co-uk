// /import-chinese-rhd-cars — Chinese-brand cars in right-hand drive, exported
// new.
//
// **The page names no source country** (business instruction 2026-12-22: we
// do not import from China, and we export these cars from various countries,
// which the page does not need to say). The earlier framing — two named
// source markets, why the cars came from them, their ports and their
// country pages — was removed that day. Never print where a car is exported
// from; chinese-cars.test.ts fails the build if the copy names a source.
//
// A landing page under page-types.md §3, a P-11 vehicle-class page in
// seo-page-rules.md (an origin class, like /indian-manufactured-cars). The
// business asked for it on 2026-11-30 (BYD, Jaecoo, Omoda, Jetour, Xpeng,
// Chery, Geely, Zeekr and the like in right-hand drive, with twelve listings
// on it) and answered the same day that these cars are exported **new**.
//
// Re-targeted the same day after an SEO audit, on the business's instruction:
// the page ranks for "Chinese RHD cars" queries — the class, each make and
// each model. The URL moved from
// /import-chinese-cars (it 308s here) to carry the keyword (seo-page-rules T-20).
//
// Every claim about Providence is on the list in seo-page-rules.md §2.2 or is
// the business's own answer above. Every world fact (the destination duty
// rules) names its primary source and was read on 30 November 2026:
//   • UK Trade Tariff, commodity 8703 80 10 10: 10% third-country duty
//     (erga omnes), no preferential rate for China.
//   • Commission Implementing Regulation (EU) 2024/2754 of 29 October 2024:
//     definitive countervailing duty on new battery-electric cars originating
//     in China — BYD 17.0%, Geely 18.8%, SAIC 35.3%, other cooperating 20.7%,
//     all others 35.3%.
// Deliberately absent: any price or "cheapest" claim (the guides compare
// listed prices with their basis stated), Jetour, and any warranty claim.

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

export const CHINESE_CARS_TITLE =
  "Import Chinese RHD Cars: BYD, Jaecoo, Chery & More";

export const CHINESE_CARS_DESCRIPTION =
  "Import Chinese RHD cars new, from BYD, Jaecoo, Omoda, Chery, Xpeng, Geely and Zeekr, inspected before your money moves. Get your landed quote first.";

// The direct answer (BLUF, and the AI-answer extract). 40–55 words.
export const CHINESE_CARS_ANSWER =
  "You can import Chinese RHD cars new, from BYD, Jaecoo, Omoda, Chery, Xpeng, Geely and Zeekr, in the factory right-hand-drive specification. Our own team inspects each car before your money moves and exports it to your port, and you see one landed figure before you commit.";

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
    label: "Steering",
    value: "Right-hand drive, the factory specification",
  },
  {
    label: "Condition",
    value: "New",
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
};

export const CHINESE_MODELS: ChineseModel[] = [
  {
    slug: "byd-shark-6",
    make: "BYD",
    model: "Shark 6",
    line: "Plug-in hybrid dual-cab ute, 321–350 kW, up to 3,500 kg braked towing",
  },
  {
    // BYD sells it as the Ti7 in most markets; the page carries both names.
    slug: "byd-titan-7-dm-ti7",
    make: "BYD",
    model: "TiTAN 7 DM (Ti7)",
    line: "Seven-seat plug-in hybrid SUV, front- or all-wheel drive, up to 155 km electric range (NEDC)",
  },
  {
    slug: "byd-sealion-7",
    make: "BYD",
    model: "Sealion 7",
    line: "Electric mid-size SUV, 82.56 kWh battery, 230–390 kW",
  },
  {
    slug: "byd-sealion-6",
    make: "BYD",
    model: "Sealion 6",
    line: "Plug-in hybrid mid-size SUV, up to 140 km electric range (NEDC)",
  },
  {
    slug: "byd-atto-3-evo",
    make: "BYD",
    model: "Atto 3 EVO",
    line: "Electric compact SUV, 420–510 km range (WLTP)",
  },
  {
    slug: "chery-tiggo-4",
    make: "Chery",
    model: "Tiggo 4",
    line: "Small SUV, 1.5-litre turbo petrol or 1.5-litre hybrid",
  },
  {
    slug: "chery-tiggo-7",
    make: "Chery",
    model: "Tiggo 7",
    line: "Mid-size SUV, turbo petrol or Super Hybrid plug-in hybrid",
  },
  {
    slug: "geely-ex5",
    make: "Geely",
    model: "EX5",
    line: "Electric mid-size SUV, 450–475 km range (WLTP)",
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
  },
  {
    slug: "jaecoo-j8-shs",
    make: "Jaecoo",
    model: "J8 SHS",
    line: "Seven-seat plug-in hybrid SUV, 315 kW, all-wheel drive",
  },
  {
    slug: "omoda-e5",
    make: "Omoda",
    model: "E5",
    line: "Electric compact SUV, 430 km range (WLTP)",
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
  },
  {
    slug: "zeekr-7x",
    make: "Zeekr",
    model: "7X",
    line: "Electric SUV, 800-volt system, 310–475 kW",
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
    market:
      "Kenya, Tanzania, Zimbabwe, Uganda, Jamaica, Trinidad & Tobago, Barbados, Fiji and Sri Lanka",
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
    body: "Our own team finds the car new and inspects it, photographed, before your money moves.",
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

/** Export-side documents, less deregistration (the car is new). */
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
    a: "Yes. You can import Chinese RHD cars from BYD, Jaecoo, Omoda, Chery, Xpeng, Geely and Zeekr new, in the factory right-hand-drive specification. Our own team inspects the car before your money moves and exports it to your port, and you see one landed figure, itemised, before you commit.",
  },
  {
    q: "Is a Chinese-brand car still Chinese at my border?",
    a: "Yes, if it was made in China. Customs duty follows the country where the car was made, not the country it was shipped from, so your country's rate for a China-built car applies. In Ireland that includes the EU's countervailing duty on Chinese battery-electric cars. Your consultant confirms the rate before you commit.",
  },
  {
    q: "Are the cars new or used?",
    a: "New. You import these models new, in the grade and colour you choose, and our own team inspects each one before your money moves. Tell us the exact specification and your destination port, and you see the landed figure for that car before anything is committed.",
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
    slug: "landed-cost-of-a-chinese-rhd-car",
    label: "The landed cost of a Chinese RHD car",
  },
  {
    slug: "import-duty-on-chinese-cars-uk",
    label: "Import duty on Chinese cars in the UK",
  },
  {
    slug: "is-an-imported-car-new-or-used",
    label: "Is an imported car new or used?",
  },
  {
    slug: "gbt-vs-ccs2-chinese-ev-charging",
    label: "Which plug does a Chinese EV have?",
  },
  {
    slug: "nedc-vs-wltp-range-chinese-cars",
    label: "NEDC vs WLTP range on Chinese cars",
  },
  {
    slug: "zeekr-7x-vs-byd-sealion-7",
    label: "Zeekr 7X vs BYD Sealion 7",
  },
  {
    slug: "xpeng-g6-vs-byd-sealion-7",
    label: "Xpeng G6 vs BYD Sealion 7",
  },
  {
    slug: "geely-ex5-vs-byd-atto-3-evo",
    label: "Geely EX5 vs BYD Atto 3 EVO",
  },
  {
    slug: "chery-tiggo-7-super-hybrid-vs-jaecoo-j7-shs",
    label: "Chery Tiggo 7 Super Hybrid vs Jaecoo J7 SHS",
  },
  {
    slug: "omoda-c9-shs-vs-jaecoo-j8-shs",
    label: "Omoda C9 SHS vs Jaecoo J8 SHS",
  },
  {
    slug: "chery-tiggo-4-hybrid-vs-jaecoo-j5-hybrid",
    label: "Chery Tiggo 4 Hybrid vs Jaecoo J5 Hybrid",
  },
  {
    slug: "best-chinese-electric-suvs-in-right-hand-drive",
    label: "Best Chinese electric SUVs in right-hand drive",
  },
  {
    slug: "byd-sealion-6-vs-byd-sealion-7",
    label: "BYD Sealion 6 vs BYD Sealion 7",
  },
  {
    slug: "chinese-rhd-car-glossary",
    label: "Chinese RHD car glossary",
  },
];
