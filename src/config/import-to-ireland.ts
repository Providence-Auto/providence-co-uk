// ─────────────────────────────────────────────────────────────────────────────
// /import-cars-to-ireland — Ireland's entry for the destination template
// (src/config/destination-page.ts).
//
// Until 2026-12-29 this URL was a 1,973-line guide competing with our own guide,
// /blog/importing-cars-to-ireland. It was split (page-types.md §4): the
// explanation lives in the guides, and this page sells one service. The sections
// were approved by the business on 2026-12-29 with:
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
// buyer's (business-context.md §4). src/config/__tests__/destination-pages.test.tsx
// enforces all of it.
// ─────────────────────────────────────────────────────────────────────────────

import { COUNTRY_BASE_PATH } from "./countries";
import {
  type DestinationPage,
  deliveryFaq,
  INSPECT_STEP,
  PAYMENT_FAQ,
  quoteFaq,
} from "./destination-page";

const PORT = "an Irish port";

export const IRELAND: DestinationPage = {
  slug: "ireland",
  legacyPath: "/import-cars-to-ireland",
  place: "Ireland",
  port: PORT,
  keyword: "import cars to Ireland",
  meta: {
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
  },
  answer:
    "You can import a car to Ireland from Japan, the UK or any of our seven source countries. Our own team there inspects it before your money moves and ships it to an Irish port. You see the landed figure before you commit: our price, and the duty, VAT and VRT you pay on arrival.",
  hero: {
    image: "/source-cars/qashqai-hero.webp",
    alt: "A Nissan Qashqai",
    ogImage: "/source-cars/og/qashqai.jpg",
  },
  checked: "2026-12-29",
  sources: {
    citizens: {
      label: "Citizens Information",
      href: "https://www.citizensinformation.ie/en/moving-country/moving-to-ireland/coming-to-live-in-ireland/importing-car-into-ireland/",
    },
    revenueVrt: {
      label: "Revenue on VRT",
      href: "https://www.revenue.ie/en/vrt/calculating-vrt/applying-tax.aspx",
    },
    revenueGb: {
      label: "Revenue on cars from Great Britain",
      href: "https://www.revenue.ie/en/vrt/registration-of-imported-used-vehicles/registering-vehicle-from-gb.aspx",
    },
  },
  driveSideNote: "so right-hand-drive cars fit",
  facts: [
    {
      label: "What you pay in Ireland",
      value:
        "Customs duty where it applies, VAT, VRT and the NOx levy, in your own name",
      source: ["citizens", "revenueVrt"],
    },
    {
      label: "Registration appointment",
      value: "Booked with the NCTS within 7 days of the car's arrival",
      source: ["citizens"],
    },
    {
      label: "Registration complete",
      value: "Within 30 days of the car's arrival",
      source: ["citizens"],
    },
    {
      label: "Number plates",
      value: "On the car within 3 days of registration",
      source: ["citizens"],
    },
    {
      label: "Roadworthiness test",
      value: "The NCT, for a car four years old or more",
      source: ["citizens"],
    },
  ],
  steps: [
    {
      title: "Tell us the car you want",
      desc: "Send the make, model, year and budget. Before you commit, we confirm the customs tariff for your exact model and calculate its VRT, so you decide on the whole figure.",
    },
    {
      title: "We find it at source",
      desc: "Our team in the source country searches for your car. In Japan that means dealers and auctions, graded 4.0 or above, with bids only up to the maximum you approve. In the UK it means dealers, specialist retailers and private sellers.",
    },
    INSPECT_STEP,
    {
      title: "We clear it for export and ship it",
      desc: "The car travels to an Irish port under marine insurance, with tracking updates. Your Irish customs declaration and registration pack are prepared before it sails.",
    },
    {
      title: "You clear it and register it",
      desc: "The import entry, the taxes and the registration are in your name, with every form filled in and checked before you sign it. The car is registered at an NCTS centre, and our team stays on the file with you.",
    },
  ],
  taxes: ["Customs duty where it applies, and VAT", "VRT and the NOx levy"],
  taxTool: {
    href: "/ireland-cost-calculator",
    label: "Calculate duty, VAT and VRT for one car",
    heroLabel: "Calculate the taxes",
  },
  documents: {
    withCar: [
      "The Irish customs declaration and NCTS pack, prepared for you to sign",
    ],
    yoursHeading: "You bring these to the registration appointment",
    // As Citizens Information lists them.
    yours: [
      "Proof of your identity, name and address",
      "Proof of your PPS number",
      "The Vehicle Purchase Details form (VRTVPD2) for a private car",
    ],
  },
  routes: [
    {
      from: "japan",
      body: "You choose from right-hand-drive cars at dealers and auctions across Japan, graded 4.0 or above. Where a car comes through auction, you see its auction sheet with an English translation before we bid.",
      href: "/import-japanese-cars-to-ireland",
      link: "Import a Japanese car to Ireland",
    },
    {
      from: "united-kingdom",
      body: "You see the car's public MOT and mileage record, and a check for finance, write-offs and theft, before you pay. A car from Great Britain still needs an Irish customs declaration.",
      href: `${COUNTRY_BASE_PATH}/united-kingdom`,
      link: "Import cars from the UK",
      source: ["revenueGb"],
    },
  ],
  // The business's own answer on 2026-12-29.
  popular: {
    heading: "What Irish buyers ask us for most",
    items: [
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
    ],
  },
  // Quote, payment, timing, delivery and registration only. Tax is the guides'.
  faqs: [
    quoteFaq("Ireland", PORT, "duty, VAT and VRT"),
    PAYMENT_FAQ,
    {
      q: "How long does it take to import a car to Ireland?",
      a: "It depends on the source country and the sailing, so your consultant confirms the time in your quote. Allow time first to find and inspect the right car. Once it arrives, you book the NCTS appointment within 7 days and complete the registration within 30 days.",
    },
    deliveryFaq(PORT),
    {
      q: "Who registers the car and pays the VRT?",
      a: "You do, because Revenue charges the person the car is registered to. We calculate the VRT before you commit and prepare the registration pack, so you arrive at the NCTS centre with your forms filled in and checked.",
    },
  ],
  guides: [
    "importing-cars-to-ireland",
    "cost-of-importing-a-car-to-ireland",
    "vrt-explained-ireland",
    "import-car-from-japan-or-uk-to-ireland",
    "cheapest-way-to-import-a-car-to-ireland",
    "cheapest-cars-to-import-to-ireland",
  ],
};
