// ─────────────────────────────────────────────────────────────────────────────
// /import-cars-to-ireland — the landing page's copy, in one place.
//
// Until 2026-12-29 this URL was a 1,973-line guide competing with our own guide,
// /blog/importing-cars-to-ireland. It was split (page-types.md §4): the
// explanation lives in the guides, and this page sells one service. Ten sections
// from seo-page-rules.md P-08, approved by the business on 2026-12-29 with:
//
//   • NO RATES. The four charges are named, never priced. The calculator and the
//     guides carry the figures, so a budget change does not touch this page.
//   • NO SEA TIME from Japan. Our pages disagreed (6–10 weeks here, 6–8 on the
//     Japan page), so the time is confirmed in the quote.
//   • PAYMENT in the words already live: released only once the car is inspected
//     and cleared. No deposit, stages or quote turnaround.
//   • WHAT IRISH BUYERS ASK FOR is the business's own answer, not a guess.
//
// CNF to an Irish port; the clearance, the taxes and the registration are the
// buyer's (business-context.md §4). src/config/__tests__/import-to-ireland.test.ts
// enforces all of it.
// ─────────────────────────────────────────────────────────────────────────────

import {
  COUNTRY_BASE_PATH,
  INSPECTION_STANDARD,
  SHIPPING_DOCUMENTS,
  SOURCE_COUNTRIES_SENTENCE,
} from "./countries";

export const IRELAND_PATH = "/import-cars-to-ireland";

export const IRELAND_PAGE = {
  path: IRELAND_PATH,
  title: "Import a Car to Ireland: Get a Quote | Providence Auto",
  description:
    "Import a car to Ireland, inspected before you pay and shipped to an Irish port, with duty, VAT and VRT worked out before you commit. Get a quote.",
  keywords: [
    "import cars to ireland",
    "import a car to ireland",
    "car import ireland",
    "import car from japan to ireland",
    "import car from uk to ireland",
  ],
  h1: "Import a car to Ireland",
  answer:
    "You can import a car to Ireland from Japan, the UK or any of our seven source countries. Our own team there inspects it before your money moves and ships it to an Irish port. You see the landed figure before you commit: our price, and the duty, VAT and VRT you pay on arrival.",
  heroImage: "/source-cars/qashqai-hero.webp",
  heroAlt: "A Nissan Qashqai",
  ogImage: "/source-cars/og/qashqai.jpg",
} as const;

/** Plain values. The two deadlines are the only figures, sourced below. */
export const IRELAND_FACTS: { label: string; value: string }[] = [
  {
    label: "Drive side",
    value: "Ireland drives on the left, so right-hand-drive cars fit",
  },
  {
    label: "Where we export from",
    value: `Our own teams in ${SOURCE_COUNTRIES_SENTENCE}`,
  },
  {
    label: "Before you pay",
    value: "Our multi-point inspection, photographed and sent to you",
  },
  {
    label: "Shipped to",
    value: "An Irish port, CNF, under marine insurance",
  },
  {
    label: "Sea time",
    value: "Confirmed in your quote, for your source country and sailing",
  },
  {
    label: "What you pay us",
    value: "The car, the export paperwork, freight and marine cover",
  },
  {
    label: "What you pay in Ireland",
    value:
      "Customs duty where it applies, VAT, VRT and the NOx levy, in your own name",
  },
  {
    label: "Registration appointment",
    value: "Booked with the NCTS within 7 days of the car's arrival",
  },
  {
    label: "Registration complete",
    value: "Within 30 days of the car's arrival",
  },
];

/** Where the two deadlines and the NCTS document list come from. */
export const IRELAND_SOURCES = {
  checked: "29 December 2026",
  links: [
    {
      label: "Citizens Information",
      href: "https://www.citizensinformation.ie/en/moving-country/moving-to-ireland/coming-to-live-in-ireland/importing-car-into-ireland/",
    },
    {
      label: "Revenue",
      href: "https://www.revenue.ie/en/vrt/registration-of-imported-used-vehicles/index.aspx",
    },
  ],
};

export const IRELAND_STEPS: { title: string; desc: string }[] = [
  {
    title: "Tell us the car you want",
    desc: "Send the make, model, year and budget. Before you commit, we confirm the customs tariff for your exact model and calculate its VRT, so you decide on the whole figure.",
  },
  {
    title: "We find it at source",
    desc: "Our team in the source country searches for your car. In Japan that means dealers and auctions, graded 4.0 or above, with bids only up to the maximum you approve. In the UK it means dealers, specialist retailers and private sellers.",
  },
  { title: "We inspect it before you pay", desc: INSPECTION_STANDARD },
  {
    title: "We clear it for export and ship it",
    desc: "The car travels to an Irish port under marine insurance, with tracking updates. Your Irish customs declaration and registration pack are prepared before it sails.",
  },
  {
    title: "You clear it and register it",
    desc: "The import entry, the taxes and the registration are in your name, with every form filled in and checked before you sign it. The car is registered at an NCTS centre, and our team stays on the file with you.",
  },
];

/** What the landed figure is made of — components, never a rate. */
export const IRELAND_QUOTE: { item: string; payee: string }[] = [
  { item: "The car's price in its source country", payee: "Paid to us" },
  {
    item: "Export costs: inspection, deregistration and export paperwork",
    payee: "Paid to us",
  },
  {
    item: "Freight to an Irish port and marine insurance",
    payee: "Paid to us",
  },
  {
    item: "Customs duty where it applies, and VAT",
    payee: "Paid in your name",
  },
  { item: "VRT and the NOx levy", payee: "Paid in your name" },
];

export const IRELAND_DOCUMENTS = {
  /** What we hand over with the car. */
  withCar: [
    "Our inspection report and photographs",
    "The export certificate or foreign registration document",
    ...SHIPPING_DOCUMENTS,
    "The Irish customs declaration and NCTS pack, prepared for you to sign",
  ],
  /** What Citizens Information lists for the registration appointment. */
  yours: [
    "Proof of your identity, name and address",
    "Proof of your PPS number",
    "The Vehicle Purchase Details form (VRTVPD2) for a private car",
  ],
};

export const IRELAND_ROUTES: {
  heading: string;
  body: string;
  href: string;
  link: string;
}[] = [
  {
    heading: "Importing to Ireland from Japan",
    body: "You choose from right-hand-drive cars at dealers and auctions across Japan, graded 4.0 or above. Where a car comes through auction, you see its auction sheet with an English translation before we bid.",
    href: "/import-japanese-cars-to-ireland",
    link: "Import a Japanese car to Ireland",
  },
  {
    heading: "Importing to Ireland from the UK",
    body: "You see the car's public MOT and mileage record, and a check for finance, write-offs and theft, before you pay. A car from Great Britain still needs an Irish customs declaration.",
    href: `${COUNTRY_BASE_PATH}/united-kingdom`,
    link: "Import cars from the UK",
  },
];

/** The business's own answer on 2026-12-29 to "what do Irish buyers ask for?" */
export const IRELAND_POPULAR: { label: string; note: string; href: string }[] =
  [
    {
      label: "Japanese hybrids",
      note: "Such as the Toyota Aqua, Prius, Corolla and Yaris, and the Honda Fit",
      href: "/import/hybrid-cars",
    },
    {
      label: "SUVs and 4x4s",
      note: "Family SUVs and larger four-wheel drives",
      href: "/import/suvs",
    },
    {
      label: "Electric cars",
      note: "Such as the Nissan Leaf",
      href: "/import/electric-cars",
    },
    {
      label: "Luxury, sports and classic cars",
      note: "Performance, prestige and older collectable cars",
      href: "/import/luxury-cars",
    },
  ];

/** Quote, payment, timing, delivery and registration only. Tax is the guides'. */
export const IRELAND_FAQS: { q: string; a: string }[] = [
  {
    q: "How do I get a quote to import a car to Ireland?",
    a: "Send the make, model, year and budget through the form on this page. A named consultant replies with the landed figure in two parts: what you pay us to an Irish port, and the duty, VAT and VRT you pay in your own name. You see both before you commit to anything.",
  },
  {
    q: "When do I pay, and is my money protected?",
    a: "Your funds are held and released only once the car is confirmed, inspected and cleared for shipment. You see our inspection report and photographs first, and if the car does not match the description you approved, it does not ship and you are not charged.",
  },
  {
    q: "How long does it take to import a car to Ireland?",
    a: "It depends on the source country and the sailing, so your consultant confirms the time in your quote. Allow time first to find and inspect the right car. Once it arrives, you book the NCTS appointment within 7 days and complete the registration within 30 days.",
  },
  {
    q: "Do you deliver the car to my door?",
    a: "No. We ship to an Irish port on CNF terms, and collection from the port is yours to arrange. You receive the full document pack, and our team supports you through customs clearance and registration.",
  },
  {
    q: "Who registers the car and pays the VRT?",
    a: "You do, because Revenue charges the person the car is registered to. We calculate the VRT before you commit and prepare the registration pack, so you arrive at the NCTS centre with your forms filled in and checked.",
  },
];

/** The Irish cluster. The first two are also linked from the steps and quote. */
export const IRELAND_GUIDES = [
  "importing-cars-to-ireland",
  "cost-of-importing-a-car-to-ireland",
  "vrt-explained-ireland",
  "import-car-from-japan-or-uk-to-ireland",
  "cheapest-way-to-import-a-car-to-ireland",
  "cheapest-cars-to-import-to-ireland",
];
