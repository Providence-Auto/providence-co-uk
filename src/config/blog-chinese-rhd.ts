// ─────────────────────────────────────────────────────────────────────────────
// Chinese RHD Cars cluster: importing Chinese-brand cars in right-hand drive,
// where they cost less to export from and why — fifteen guides — plus two on
// why Australia and New Zealand make sense as source markets.
//
// Asked for by the business on 2026-11-30, with /import-chinese-rhd-cars.
// Informational pages (page-types.md §1.1): every tax, duty and government
// claim in a body names its primary source, read on 30 November 2026:
//   • ABF Customs Tariff, Schedule 3 chapter 87 (updated 1 Jul 2026) and
//     Schedule 12 "Chinese originating goods" (updated 20 Oct 2026).
//   • ATO: "How GST works", "GST-free sales" (updated 14 Sep 2026), "When
//     luxury car tax doesn't apply" (updated 16 Apr 2024), "Luxury car tax rate
//     and thresholds" (updated 1 Jun 2026).
//   • NZ Customs Working Tariff Document, Section XVII (effective 20 Oct 2026);
//     IRD "Zero-rated supplies" (updated 22 Jun 2026); NZTA media release on
//     road user charges for EVs and plug-in hybrids from 1 April 2024.
//   • UK Trade Tariff, commodity 8703 80 10 10, new battery-electric cars
//     (read through the API; 31 December 2026).
//   • Commission Implementing Regulation (EU) 2024/2754 (EUR-Lex).
//   • Model figures: the manufacturers' Australian and New Zealand sites and
//     brochures, as recorded in each car's brief in scripts/briefs/.
//   • Listed prices: omodajaecoo.co.nz and geely.com.au, read 30 Nov 2026,
//     printed with the basis each page states and never converted.
//   • BYD's Rayong plant: reported by the Bangkok Post and Nation Thailand
//     (July 2024), attributed as reporting.
// No rate is published that was not read at its source, no currency is
// forecast, and no exchange rate is applied.
//
// The three brand touchpoints (brand-position.md §12) point at
// /import-chinese-rhd-cars; the two source-market articles point at their
// /import-cars-from pages. Heroes are manufacturer photographs, used
// editorially, in public/blog/chinese-rhd/ (plates checked for the car pages).
// ─────────────────────────────────────────────────────────────────────────────

import { ARTICLE_CTAS, blogCtaFields, importFromCta } from "./article-ctas";
import type { BlogFAQ, BlogPost, BlogTocItem } from "./blog";

const PUBLISHED = "2026-11-30";
const WAVE_TWO = "2026-12-31";
const HERO = (slug: string) => `/blog/chinese-rhd/${slug}.webp`;
const OG = (slug: string) => `/blog/chinese-rhd/og/${slug}.jpg`;

type Entry = {
  slug: string;
  title: string;
  h1: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  primaryKeyword: string;
  keywords: string[];
  readingTimeMins: number;
  heroAlt: string;
  related: string[];
  toc: BlogTocItem[];
  faqs: BlogFAQ[];
  cta?: "chineseRhd" | "australia" | "new-zealand";
  isPillar?: boolean;
  /** Publish date when it is not the cluster's launch date. */
  published?: string;
  /** Set when an existing post is revised after it was published. */
  updated?: string;
};

function post(e: Entry): BlogPost {
  const cta =
    e.cta === "australia"
      ? importFromCta("australia", "Australia")
      : e.cta === "new-zealand"
        ? importFromCta("new-zealand", "New Zealand")
        : ARTICLE_CTAS.chineseRhd;
  return {
    slug: e.slug,
    title: e.title,
    h1: e.h1,
    seoTitle: e.seoTitle,
    description: e.description,
    excerpt: e.excerpt,
    cluster: "Chinese RHD Cars",
    primaryKeyword: e.primaryKeyword,
    keywords: e.keywords,
    author: "Providence Auto",
    publishDate: e.published ?? PUBLISHED,
    updatedDate: e.updated ?? e.published ?? PUBLISHED,
    readingTimeMins: e.readingTimeMins,
    heroImage: HERO(e.slug),
    ogImage: OG(e.slug),
    heroAlt: e.heroAlt,
    related: e.related,
    toc: e.toc,
    faqs: e.faqs,
    ...blogCtaFields(cta),
    ...(e.isPillar ? { isPillar: true } : {}),
  };
}

export const CHINESE_RHD_PILLAR = "how-to-import-a-chinese-rhd-car";

export const CHINESE_RHD_POSTS: BlogPost[] = [
  post({
    slug: CHINESE_RHD_PILLAR,
    isPillar: true,
    title: "How to Import a Chinese RHD Car",
    h1: "How to Import a Chinese RHD Car: The Complete Guide",
    seoTitle: "How to Import a Chinese RHD Car (2026 Guide)",
    description:
      "How to import a Chinese RHD car: which market to export from, the duty your country charges a China-built car, the paperwork and the checks, step by step.",
    excerpt:
      "Right-hand-drive BYDs, Jaecoos, Cherys and Zeekrs are built for markets like Australia and New Zealand. Here is how one reaches your port, and what you pay on the way.",
    primaryKeyword: "how to import a chinese rhd car",
    keywords: [
      "how to import a chinese car",
      "import chinese rhd car",
      "chinese right hand drive cars",
      "import byd right hand drive",
      "chinese car import duty",
      "buy chinese car from australia",
    ],
    readingTimeMins: 9,
    heroAlt: "A BYD Sealion 7 electric SUV in Atlantis Grey, driving",
    related: [
      "where-chinese-rhd-cars-are-cheapest",
      "landed-cost-of-a-chinese-rhd-car",
      "chinese-car-brands-that-build-right-hand-drive",
      "checks-before-importing-a-chinese-ev",
    ],
    toc: [
      { id: "short-answer", label: "How it works, in one paragraph" },
      { id: "where-from", label: "Where Chinese RHD cars come from" },
      { id: "steps", label: "The steps, in order" },
      { id: "origin", label: "Why the car is still Chinese at your border" },
      { id: "costs", label: "What you pay, and to whom" },
      { id: "mistakes", label: "The mistakes that cost the most" },
    ],
    faqs: [
      {
        q: "Can I import a Chinese car in right-hand drive?",
        a: "Yes. BYD, Chery, Geely, Jaecoo, Omoda, Xpeng and Zeekr each sell right-hand-drive models new in Australia or New Zealand, so a current factory car in the hand your country drives can be bought there and exported to your port, where it is cleared and registered in your name.",
      },
      {
        q: "Do I pay duty on a Chinese car bought in Australia?",
        a: "Your own country's duty is charged on the car's origin, not on where it was bought, so a China-built car pays your rate for China-built cars. Australia's own duty-free entry for Chinese cars does not travel with it to your border.",
      },
      {
        q: "How long does it take to import a Chinese RHD car?",
        a: "Sea transit from Australia runs roughly 2–4 weeks across Oceania and 4–7 weeks to Africa and Europe; from New Zealand roughly 2–3 weeks to Australia and the Pacific and 5–8 weeks further afield. Finding, inspecting and export clearance come before that.",
      },
    ],
  }),
  post({
    slug: "where-chinese-rhd-cars-are-cheapest",
    title: "Where Chinese RHD Cars Are Cheapest to Import From",
    h1: "Where Chinese RHD Cars Are Cheapest to Import From, and Why",
    seoTitle: "Where Chinese RHD Cars Are Cheapest to Import From",
    description:
      "Why Chinese RHD cars cost less to export from Australia and New Zealand: duty-free entry, GST-free exports and no luxury car tax on export, with sources.",
    excerpt:
      "The price of the same Chinese car differs by market because of the taxes inside it. Here is which layers an export from Australia or New Zealand leaves behind.",
    primaryKeyword: "cheapest place to buy chinese rhd cars",
    keywords: [
      "cheapest place to buy chinese cars",
      "where to buy chinese rhd cars",
      "chinese cars cheaper in australia",
      "chinese cars cheaper in new zealand",
      "byd cheapest country",
    ],
    readingTimeMins: 8,
    heroAlt: "Three BYD Shark 6 utes, blue, white and black, on a clifftop",
    related: [
      "why-chinese-cars-are-cheaper-in-australia",
      "why-chinese-cars-are-cheaper-in-new-zealand",
      "landed-cost-of-a-chinese-rhd-car",
      "importing-chinese-brand-cars-from-thailand",
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "layers", label: "The tax layers inside a car's price" },
      { id: "by-market", label: "The layers, market by market" },
      { id: "prices", label: "Reading a listed price" },
      { id: "your-border", label: "What still applies at your border" },
    ],
    faqs: [
      {
        q: "Which country is cheapest to buy a Chinese RHD car from?",
        a: "For export, Australia and New Zealand start from the lowest tax base among right-hand-drive markets: neither charges duty on a Chinese-built car, and an export leaves their GST behind. The UK and Ireland's prices already carry their own duty and VAT, which an exporter cannot shed.",
      },
      {
        q: "Is a Chinese car tax-free when exported from Australia?",
        a: "The Australian taxes are: the ATO treats goods exported within 60 days of payment or invoice as GST-free, and luxury car tax doesn't apply to a car exported as a GST-free export. Your own country's duty and tax are then charged when it arrives.",
      },
      {
        q: "Why not import a Chinese car from the UK?",
        a: "A Chinese car sold new in the UK entered Britain paying the UK's 10% third-country duty, so that duty is already inside its UK price. A car exported from Australia or New Zealand starts from a price with no import duty in it at all.",
      },
    ],
  }),
  post({
    slug: "why-chinese-cars-are-cheaper-in-australia",
    title: "Why Chinese Cars Cost Less in Australia",
    h1: "Why Chinese Cars Cost Less in Australia: Duty, GST and LCT Explained",
    seoTitle: "Why Chinese Cars Are Cheaper in Australia",
    description:
      "Why Chinese cars cost less in Australia: duty-free entry under ChAFTA, GST-free exports and no luxury car tax on export, checked at the ABF and ATO.",
    excerpt:
      "Australia charges no duty on a Chinese-built car, and an export sheds both GST and luxury car tax. The rules, read at the ABF and the ATO.",
    primaryKeyword: "why are chinese cars cheaper in australia",
    keywords: [
      "chinese cars cheaper in australia",
      "chafta car tariff",
      "australia import duty chinese cars",
      "luxury car tax export",
      "gst free export car australia",
    ],
    readingTimeMins: 7,
    heroAlt: "A white Geely EX5 driving across the Sydney Harbour Bridge",
    related: [
      "where-chinese-rhd-cars-are-cheapest",
      "why-import-a-car-from-australia",
      "importing-a-byd-in-right-hand-drive",
      "why-chinese-cars-are-cheaper-in-new-zealand",
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "duty", label: "No duty on a Chinese-built car" },
      { id: "gst", label: "GST, and why an export leaves it behind" },
      { id: "lct", label: "Luxury car tax, and the export exemption" },
      { id: "market", label: "A right-hand-drive market the brands chose" },
    ],
    faqs: [
      {
        q: "Does Australia charge import duty on Chinese cars?",
        a: "No. The Customs Tariff's Schedule 12 sets every rate for Chinese-originating goods at Free apart from a list of exceptions, and passenger cars are not on that list. The general rate on passenger cars from countries without an agreement is 5%.",
      },
      {
        q: "Is luxury car tax charged on an exported car?",
        a: "No. The ATO lists a car exported as a GST-free export among the cases where luxury car tax doesn't apply. LCT is 33% of the value above the threshold, which for 2026–27 is $91,661 for fuel-efficient vehicles and $80,809 for others.",
      },
      {
        q: "What is the 60-day rule for GST-free exports?",
        a: "The ATO treats exported goods as GST-free if they leave Australia within 60 days of the supplier receiving any payment or issuing an invoice, whichever comes first. The ATO can extend the period on application.",
      },
    ],
  }),
  post({
    slug: "why-chinese-cars-are-cheaper-in-new-zealand",
    title: "Why Chinese Cars Cost Less in New Zealand",
    h1: "Why Chinese Cars Cost Less in New Zealand",
    seoTitle: "Why Chinese Cars Are Cheaper in New Zealand",
    description:
      "Why Chinese cars cost less in New Zealand: no customs duty on passenger cars, zero-rated GST on exports and a right-hand-drive market, checked at source.",
    excerpt:
      "New Zealand charges no duty on passenger cars from anywhere, and an export is zero-rated for GST. Here is what that means for a Chinese RHD car.",
    primaryKeyword: "why are chinese cars cheaper in new zealand",
    keywords: [
      "chinese cars new zealand",
      "nz import duty cars",
      "gst zero rated export nz",
      "jaecoo nz",
      "omoda nz",
    ],
    readingTimeMins: 6,
    heroAlt: "A Model Green Jaecoo J7 SHS parked by the sea under pine trees",
    related: [
      "why-import-a-car-from-new-zealand",
      "where-chinese-rhd-cars-are-cheapest",
      "chinese-plug-in-hybrids-in-right-hand-drive",
      "why-chinese-cars-are-cheaper-in-australia",
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "duty", label: "No customs duty on passenger cars" },
      { id: "gst", label: "GST, and zero-rating an export" },
      { id: "ruc", label: "Road user charges, and why they stay behind" },
      { id: "prices", label: "Reading a New Zealand price" },
    ],
    faqs: [
      {
        q: "Does New Zealand charge duty on imported cars?",
        a: "No. New Zealand Customs' Working Tariff lists passenger cars, including electric and hybrid cars, at a normal tariff of Free, and the preferential rate for China is Free as well.",
      },
      {
        q: "Is GST charged on a car exported from New Zealand?",
        a: "Exported goods can be zero-rated, meaning GST is charged at 0%. Inland Revenue says goods entered for export must leave within 28 days of the time of supply unless it agrees an extension.",
      },
      {
        q: "Do I pay New Zealand road user charges on an exported EV?",
        a: "Road user charges are paid by vehicles using New Zealand's roads. Light electric vehicles and plug-in hybrids have paid them since 1 April 2024; a car exported new does not run up a New Zealand distance to pay for.",
      },
    ],
  }),
  post({
    slug: "chinese-car-brands-that-build-right-hand-drive",
    updated: WAVE_TWO,
    title: "Chinese Car Brands That Build Right-Hand Drive",
    h1: "Which Chinese Car Brands Build Right-Hand Drive?",
    seoTitle: "Chinese Car Brands That Build Right-Hand Drive",
    description:
      "Which Chinese car brands build right-hand drive: BYD, Chery, Geely, Jaecoo, Omoda, Xpeng and Zeekr, and the RHD models each sells in Australia and NZ.",
    excerpt:
      "Seven Chinese brands sell a right-hand-drive range new in Australia or New Zealand. Here are the models, from the brands' own sites.",
    primaryKeyword: "chinese car brands right hand drive",
    keywords: [
      "chinese rhd car brands",
      "which chinese cars are right hand drive",
      "byd right hand drive",
      "chery right hand drive",
      "jetour right hand drive",
      "are chinese cars rhd or lhd",
      "does china make right hand drive cars",
    ],
    readingTimeMins: 6,
    heroAlt: "A white Zeekr 7X electric SUV, rear three-quarter view",
    related: [
      "importing-a-byd-in-right-hand-drive",
      "chinese-plug-in-hybrids-in-right-hand-drive",
      "zeekr-7x-vs-xpeng-g6",
      CHINESE_RHD_PILLAR,
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "rhd-or-lhd", label: "Are Chinese cars RHD or LHD?" },
      { id: "brands", label: "The brands and their RHD models" },
      { id: "coming", label: "Brands not yet on sale in RHD there" },
      { id: "check", label: "How to check a model is RHD" },
    ],
    faqs: [
      {
        q: "Are Chinese cars RHD or LHD?",
        a: "Both. Cars for mainland China are left-hand drive, because traffic there keeps to the right. BYD, Chery, Geely, Jaecoo, Omoda, Xpeng and Zeekr also build right-hand-drive versions of some models for countries that drive on the left. Check the exact car, because one model name can be sold in both forms.",
      },
      {
        q: "Does BYD make right-hand-drive cars?",
        a: "Yes. BYD Australia sells the Shark 6, Sealion 7, Sealion 6 and Atto 3 EVO among others, all in right-hand drive for the Australian market.",
      },
      {
        q: "Is Jetour available in right-hand drive?",
        a: "Jetour builds right-hand-drive models for South Africa, and has said it will launch in New Zealand and Australia, but as of 30 November 2026 it was not yet on sale in either.",
      },
      {
        q: "Are Jaecoo and Omoda the same company?",
        a: "In Australia and New Zealand the two brands are sold through one distributor, Omoda Jaecoo, with one website for both.",
      },
    ],
  }),
  post({
    slug: "importing-a-byd-in-right-hand-drive",
    title: "Importing a BYD in Right-Hand Drive",
    h1: "Importing a BYD in Right-Hand Drive: Models, Specs and the Route",
    seoTitle: "Import a BYD in Right-Hand Drive: Models & Route",
    description:
      "Import a BYD in right-hand drive: the Shark 6, Sealion 7, Sealion 6 and Atto 3 EVO as sold in Australia, their specs, and how one reaches your port.",
    excerpt:
      "Four of BYD's Australian right-hand-drive models, from the Shark 6 ute to the Atto 3 EVO, with the figures BYD Australia publishes.",
    primaryKeyword: "import byd right hand drive",
    keywords: [
      "byd right hand drive",
      "import byd from australia",
      "byd shark 6 export",
      "byd sealion 7 rhd",
      "byd atto 3 rhd",
    ],
    readingTimeMins: 7,
    heroAlt: "A black BYD Atto 3 EVO in a studio, front three-quarter view",
    related: [
      "byd-shark-6-import-guide",
      "jaecoo-j7-shs-vs-byd-sealion-6",
      "importing-a-chinese-electric-car-to-the-uk",
      "why-chinese-cars-are-cheaper-in-australia",
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "models", label: "The four models, side by side" },
      { id: "electric", label: "The electric BYDs" },
      { id: "hybrid", label: "The plug-in hybrid BYDs" },
      { id: "route", label: "From an Australian dealer to your port" },
    ],
    faqs: [
      {
        q: "Which BYD models can I import in right-hand drive?",
        a: "BYD Australia sells, among others, the Shark 6 plug-in hybrid ute, the Sealion 7 electric SUV, the Sealion 6 plug-in hybrid SUV and the Atto 3 EVO electric compact SUV, all in right-hand drive.",
      },
      {
        q: "What charging connector do Australian BYDs use?",
        a: "BYD Australia's brochures list a CCS2 socket for DC charging and a Type 2 socket for AC charging on the Sealion 7 and Shark 6. Check that the network in your country uses the same standard.",
      },
      {
        q: "Does a BYD exported from Australia pay EU duty in Ireland?",
        a: "A new battery-electric BYD made in China pays the EU's countervailing duty of 17.0% for the BYD group on top of customs duty, wherever it was bought. The Shark 6 and Sealion 6 are plug-in hybrids, which that regulation does not cover.",
      },
    ],
  }),
  post({
    slug: "importing-a-chinese-electric-car-to-the-uk",
    updated: WAVE_TWO,
    title: "Importing a Chinese Electric Car to the UK",
    h1: "Importing a Chinese Electric Car to the UK",
    seoTitle: "Importing a Chinese Electric Car to the UK",
    description:
      "Importing a Chinese electric car to the UK: the 10% duty on a China-built car, import VAT, approval for a car built for Australia, and when it makes sense.",
    excerpt:
      "The UK sells most Chinese brands new already. Here is what an import from Australia or New Zealand pays at a UK port, and when it is worth it.",
    primaryKeyword: "importing a chinese electric car to the uk",
    keywords: [
      "import chinese ev uk",
      "uk import duty chinese electric cars",
      "byd import uk",
      "chinese car import tax uk",
    ],
    readingTimeMins: 6,
    heroAlt: "A lilac Xpeng G6 electric coupe SUV driving along a coast road",
    related: [
      "importing-a-chinese-electric-car-to-ireland",
      "checks-before-importing-a-chinese-ev",
      "landed-cost-of-a-chinese-rhd-car",
      "do-i-need-an-iva-test",
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "duty", label: "The duty on a China-built car" },
      { id: "approval", label: "Approval for a car built for Australia" },
      { id: "when", label: "When it makes sense" },
    ],
    faqs: [
      {
        q: "What duty does the UK charge on a Chinese electric car?",
        a: "The UK Trade Tariff sets third-country duty of 10% on battery-electric passenger cars, and China has no preferential rate. Import VAT is charged on top.",
      },
      {
        q: "Does the UK charge extra duty on Chinese EVs like the EU?",
        a: "The UK Trade Tariff showed no China-specific duty on battery-electric cars when checked on 30 November 2026: the 10% third-country rate applies.",
      },
      {
        q: "Will a car built for Australia need an IVA test in the UK?",
        a: "A car without GB type approval usually needs approval before it can be registered, and a car built for Australia is not built to GB approval. Check the approval route for the exact car before you commit.",
      },
    ],
  }),
  post({
    slug: "importing-a-chinese-electric-car-to-ireland",
    title: "Importing a Chinese Electric Car to Ireland",
    h1: "Importing a Chinese Electric Car to Ireland: the EU's Extra Duty",
    seoTitle: "Importing a Chinese Electric Car to Ireland",
    description:
      "Importing a Chinese electric car to Ireland: the EU's countervailing duty on China-made EVs, 17.0% to 35.3% by maker, on top of duty, VAT and VRT.",
    excerpt:
      "Ireland is in the EU, so a China-made battery-electric car pays the EU's countervailing duty whatever country it was bought in. The rates, by maker.",
    primaryKeyword: "importing a chinese electric car to ireland",
    keywords: [
      "eu tariff chinese electric cars ireland",
      "countervailing duty byd ireland",
      "import chinese ev ireland",
      "chinese car vrt ireland",
    ],
    readingTimeMins: 6,
    heroAlt:
      "An Omoda E5 electric SUV in a pale green launch paint, studio shot",
    related: [
      "importing-a-chinese-electric-car-to-the-uk",
      "chinese-plug-in-hybrids-in-right-hand-drive",
      "vrt-explained-ireland",
      "landed-cost-of-a-chinese-rhd-car",
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "cvd", label: "The EU's countervailing duty, by maker" },
      { id: "origin", label: "Why buying in Australia doesn't avoid it" },
      { id: "hybrids", label: "Plug-in hybrids are outside it" },
      { id: "vrt", label: "Then VAT and VRT" },
    ],
    faqs: [
      {
        q: "What extra duty does a Chinese EV pay in Ireland?",
        a: "Regulation (EU) 2024/2754 sets a countervailing duty on new battery-electric cars made in China: 17.0% for the BYD group, 18.8% for the Geely group, 35.3% for the SAIC group, 20.7% for other cooperating makers and 35.3% for all others, on top of customs duty.",
      },
      {
        q: "Does a Chinese EV bought in Australia avoid the EU duty?",
        a: "No. The duty applies to cars originating in China, so where the car was bought or shipped from does not change it.",
      },
      {
        q: "Do Chinese plug-in hybrids pay the EU's extra duty?",
        a: "The regulation covers new vehicles propelled solely by electric motors, including those with a range extender. A plug-in hybrid driven by its engine as well is outside it, and pays the normal duty, VAT and VRT.",
      },
    ],
  }),
  post({
    slug: "chinese-plug-in-hybrids-in-right-hand-drive",
    title: "Chinese Plug-In Hybrids in Right-Hand Drive",
    h1: "Chinese Plug-In Hybrids in Right-Hand Drive: The Models to Know",
    seoTitle: "Chinese Plug-In Hybrids in Right-Hand Drive",
    description:
      "Chinese plug-in hybrids in right-hand drive: Shark 6, Sealion 6, Jaecoo J7 and J8 SHS and Tiggo 7 Super Hybrid, with each one's electric range.",
    excerpt:
      "Plug-in hybrids from BYD, Jaecoo and Chery, with the electric range and output each maker publishes in Australia and New Zealand.",
    primaryKeyword: "chinese plug in hybrid right hand drive",
    keywords: [
      "chinese phev rhd",
      "jaecoo j8 shs",
      "byd sealion 6 phev",
      "chery tiggo 7 super hybrid",
      "byd shark 6 phev",
    ],
    readingTimeMins: 6,
    heroAlt: "A blue Jaecoo J8 SHS seven-seat SUV driving through a desert",
    related: [
      "jaecoo-j7-shs-vs-byd-sealion-6",
      "byd-shark-6-import-guide",
      "importing-a-chinese-electric-car-to-ireland",
      "chinese-car-brands-that-build-right-hand-drive",
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "models", label: "The models, side by side" },
      { id: "cycles", label: "NEDC, WLTP and what the range means" },
      { id: "duty", label: "Why a hybrid can pay less duty than an EV" },
    ],
    faqs: [
      {
        q: "Which Chinese plug-in hybrids come in right-hand drive?",
        a: "Among others: the BYD Shark 6 and Sealion 6, the Jaecoo J7 SHS and J8 SHS, and the Chery Tiggo 7 Super Hybrid, all sold new in Australia or New Zealand in right-hand drive.",
      },
      {
        q: "Which Chinese plug-in hybrid has the longest electric range?",
        a: "Of these, Jaecoo NZ quotes up to 169 km (NEDC) for the J8 SHS, and BYD Australia up to 140 km (NEDC) for the Sealion 6 Dynamic Extended. Each maker tests on its own published cycle, so compare like with like.",
      },
      {
        q: "Is a plug-in hybrid covered by the EU's duty on Chinese EVs?",
        a: "No. Regulation (EU) 2024/2754 covers cars propelled solely by electric motors. A plug-in hybrid pays the normal customs duty, VAT and VRT in Ireland.",
      },
    ],
  }),
  post({
    slug: "checks-before-importing-a-chinese-ev",
    title: "Checks Before Importing a Chinese EV",
    h1: "The Checks to Make Before Importing a Chinese EV",
    seoTitle: "Checks Before Importing a Chinese EV in RHD",
    description:
      "The checks before importing a Chinese EV in right-hand drive: charging connectors, warranty terms, approval at home and the duty on a China-built car.",
    excerpt:
      "Six things to check before you commit to a right-hand-drive Chinese EV from Australia or New Zealand, from the charging socket to the warranty.",
    primaryKeyword: "checks before importing a chinese ev",
    keywords: [
      "importing a chinese ev",
      "chinese ev warranty overseas",
      "ccs2 type 2 chinese ev",
      "import electric car checklist",
    ],
    readingTimeMins: 6,
    heroAlt: "The right-hand-drive dashboard of a BYD Sealion 7",
    related: [
      "importing-a-chinese-electric-car-to-the-uk",
      "importing-a-chinese-electric-car-to-ireland",
      CHINESE_RHD_PILLAR,
      "landed-cost-of-a-chinese-rhd-car",
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "checklist", label: "The six checks" },
      { id: "after", label: "After it lands" },
    ],
    faqs: [
      {
        q: "Will a Chinese EV's warranty work in my country?",
        a: "A manufacturer's warranty is written for the market the car was sold in. Read the terms for the exact car, and ask the brand's distributor in your own country whether it will honour them, before you commit.",
      },
      {
        q: "Can I charge an Australian-spec EV in the UK or Ireland?",
        a: "Australian BYDs list CCS2 for DC charging and Type 2 for AC, the same connector types used widely in the UK and Ireland. Check the exact car's sockets against your own home charger and public network.",
      },
      {
        q: "What should I check about duty on a Chinese EV?",
        a: "That your country's rate for a China-built electric car is the one in your quote. In the EU, Ireland included, that includes the countervailing duty on Chinese battery-electric cars.",
      },
    ],
  }),
  post({
    slug: "byd-shark-6-import-guide",
    title: "BYD Shark 6 Import Guide",
    h1: "BYD Shark 6 Import Guide: Grades, Towing and the Route From Australia",
    seoTitle: "BYD Shark 6 Import Guide: Grades & Towing",
    description:
      "BYD Shark 6 import guide: the Dynamic, Premium and Performance grades, 321–350 kW, 2,500–3,500 kg towing and the 29.6 kWh battery, from BYD Australia.",
    excerpt:
      "The Shark 6 is a plug-in hybrid dual-cab ute built in right-hand drive for Australia. The grades and figures BYD Australia publishes, and how one is exported.",
    primaryKeyword: "byd shark 6 import",
    keywords: [
      "byd shark 6",
      "byd shark 6 export",
      "byd shark 6 towing capacity",
      "byd shark 6 specs",
      "phev ute import",
    ],
    readingTimeMins: 6,
    heroAlt: "A Deep Sea Blue BYD Shark 6 ute on a grassy clifftop",
    related: [
      "importing-a-byd-in-right-hand-drive",
      "chinese-plug-in-hybrids-in-right-hand-drive",
      "importing-a-ute-or-4x4-from-australia",
      "why-import-a-car-from-australia",
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "grades", label: "The three grades" },
      { id: "specs", label: "The specifications that matter" },
      { id: "export", label: "Exporting one from Australia" },
    ],
    faqs: [
      {
        q: "How much can the BYD Shark 6 tow?",
        a: "BYD Australia rates the 1.5-litre Dynamic and Premium at 2,500 kg braked and the 2.0-litre Performance at 3,500 kg braked, with 750 kg unbraked across the range.",
      },
      {
        q: "Is the BYD Shark 6 a plug-in hybrid?",
        a: "Yes. It pairs a turbo petrol engine with a front and a rear electric motor and a 29.6 kWh BYD Blade battery, for 321 kW (1.5-litre) or 350 kW (2.0-litre) combined, with all-wheel drive on every grade.",
      },
      {
        q: "Can I import a BYD Shark 6 to Kenya or Fiji?",
        a: "The Shark 6 is built in right-hand drive for Australia, and can be exported new from there to markets that drive on the left. Your country's duty and rules for a China-built ute are confirmed before you commit.",
      },
    ],
  }),
  post({
    slug: "jaecoo-j7-shs-vs-byd-sealion-6",
    title: "Jaecoo J7 SHS vs BYD Sealion 6",
    h1: "Jaecoo J7 SHS vs BYD Sealion 6: Which Plug-In Hybrid to Import",
    seoTitle: "Jaecoo J7 SHS vs BYD Sealion 6 (RHD Compared)",
    description:
      "Jaecoo J7 SHS vs BYD Sealion 6 compared: electric range, outputs, drive and equipment from Jaecoo NZ and BYD Australia, for buyers importing in RHD.",
    excerpt:
      "Two right-hand-drive plug-in hybrid SUVs, compared on the figures their makers publish in New Zealand and Australia.",
    primaryKeyword: "jaecoo j7 shs vs byd sealion 6",
    keywords: [
      "jaecoo j7 vs sealion 6",
      "jaecoo j7 shs",
      "byd sealion 6",
      "best chinese phev suv",
    ],
    readingTimeMins: 6,
    heroAlt: "A white BYD Sealion 6 driving along a coastal road",
    related: [
      "chinese-plug-in-hybrids-in-right-hand-drive",
      "importing-a-byd-in-right-hand-drive",
      "zeekr-7x-vs-xpeng-g6",
      "why-chinese-cars-are-cheaper-in-new-zealand",
    ],
    toc: [
      { id: "short-answer", label: "The verdict in one line" },
      { id: "table", label: "Side by side" },
      { id: "range", label: "Electric range" },
      { id: "awd", label: "All-wheel drive" },
      { id: "source", label: "Where each one comes from" },
    ],
    faqs: [
      {
        q: "Which has the longer electric range, the J7 SHS or the Sealion 6?",
        a: "On each maker's NEDC figures, the Sealion 6 Dynamic Extended quotes up to 140 km and the J7 SHS EX+ 2WD 106 km. Both are NEDC, so they compare directly.",
      },
      {
        q: "Do both come with all-wheel drive?",
        a: "Yes, as options: the J7 SHS EX+ AWD adds a 113 kW rear motor, and the Sealion 6 Premium Extended adds a rear motor for 253 kW combined.",
      },
      {
        q: "Where is each one exported from?",
        a: "The J7 SHS figures here are Jaecoo New Zealand's, and the Sealion 6 figures BYD Australia's; each is exported new from that market.",
      },
    ],
  }),
  post({
    slug: "zeekr-7x-vs-xpeng-g6",
    title: "Zeekr 7X vs Xpeng G6",
    h1: "Zeekr 7X vs Xpeng G6: Two 800-Volt Chinese EVs in Right-Hand Drive",
    seoTitle: "Zeekr 7X vs Xpeng G6 (RHD Compared)",
    description:
      "Zeekr 7X vs Xpeng G6 compared: batteries, WLTP range, power and charging from the makers' Australian specifications, for buyers importing in RHD.",
    excerpt:
      "Two 800-volt electric SUVs sold in right-hand drive in Australia, compared on the figures each maker publishes there.",
    primaryKeyword: "zeekr 7x vs xpeng g6",
    keywords: [
      "zeekr 7x",
      "xpeng g6",
      "zeekr 7x range",
      "xpeng g6 rhd",
      "800v electric suv",
    ],
    readingTimeMins: 6,
    heroAlt: "A white Zeekr 7X electric SUV in side profile",
    related: [
      "chinese-car-brands-that-build-right-hand-drive",
      "checks-before-importing-a-chinese-ev",
      "jaecoo-j7-shs-vs-byd-sealion-6",
      "importing-a-chinese-electric-car-to-ireland",
    ],
    toc: [
      { id: "short-answer", label: "The verdict in one line" },
      { id: "table", label: "Side by side" },
      { id: "charging", label: "Charging" },
      { id: "duty", label: "The duty question for Ireland" },
    ],
    faqs: [
      {
        q: "Which has more range, the Zeekr 7X or the Xpeng G6?",
        a: "On the makers' Australian WLTP figures, the Zeekr 7X Long Range RWD targets 615 km and the Xpeng G6 RWD Long Range 525 km. The Zeekr carries a 100 kWh battery, the Xpeng 80.8 kWh.",
      },
      {
        q: "Are both 800-volt cars?",
        a: "Yes. ZEEKR Australia lists a full-stack 800V system and XPENG Australia a full-domain 800V silicon-carbide platform.",
      },
      {
        q: "Which is quicker, the Zeekr 7X or Xpeng G6?",
        a: "The Zeekr 7X Performance AWD quotes about 3.8 seconds to 100 km/h with 475 kW, and the Xpeng G6 AWD Performance 4.13 seconds with 358 kW.",
      },
    ],
  }),
  post({
    slug: "landed-cost-of-a-chinese-rhd-car",
    title: "The Landed Cost of a Chinese RHD Car",
    h1: "The Landed Cost of a Chinese RHD Car, Line by Line",
    seoTitle: "Landed Cost of a Chinese RHD Car, Line by Line",
    description:
      "The landed cost of a Chinese RHD car exported from Australia or New Zealand: the price at source, freight and cover, then the duty and tax at your end.",
    excerpt:
      "What goes into the landed figure for a Chinese RHD car, in the order it is paid, and which side of the border each line falls on.",
    primaryKeyword: "landed cost of a chinese rhd car",
    keywords: [
      "chinese car import cost",
      "landed cost car import",
      "cost to import a chinese car",
      "byd import cost",
    ],
    readingTimeMins: 6,
    heroAlt: "A white Chery Tiggo 7 parked beside a timber-clad building",
    related: [
      "where-chinese-rhd-cars-are-cheapest",
      "cost-to-import-a-car-from-australia",
      "cost-to-import-a-car-from-new-zealand",
      CHINESE_RHD_PILLAR,
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "source", label: "At source: the car, ex-GST" },
      { id: "voyage", label: "The voyage: freight and marine cover" },
      { id: "destination", label: "At your end: duty, tax and registration" },
      { id: "example", label: "A worked structure, without invented numbers" },
    ],
    faqs: [
      {
        q: "What is included in the landed cost of an imported Chinese car?",
        a: "The car at source, freight to your port and marine cover, then the duty, VAT or GST and any registration tax your country charges, plus clearance and port charges at your end.",
      },
      {
        q: "Is GST included when a car is exported from Australia?",
        a: "An export within 60 days of payment or invoice is GST-free under the ATO's rules, so Australian GST is not part of the price of an exported car.",
      },
      {
        q: "Who pays the import duty on a Chinese car?",
        a: "You do, as the importer, to your own customs authority when the car arrives. It is charged on the car's origin, which for these models is China.",
      },
    ],
  }),
  post({
    slug: "importing-chinese-brand-cars-from-thailand",
    title: "Importing Chinese-Brand Cars from Thailand",
    h1: "Importing Chinese-Brand Cars from Thailand",
    seoTitle: "Importing Chinese-Brand Cars from Thailand",
    description:
      "Importing Chinese-brand cars from Thailand: BYD builds right-hand-drive cars at Rayong, and origin, not brand, decides the duty at your border.",
    excerpt:
      "BYD opened a right-hand-drive car plant in Thailand in 2024. Why a Thai-built Chinese-brand car can be a different customs question from a China-built one.",
    primaryKeyword: "importing chinese brand cars from thailand",
    keywords: [
      "byd thailand factory",
      "byd rayong",
      "thai built byd",
      "import byd from thailand",
    ],
    readingTimeMins: 5,
    heroAlt: "A silver BYD Atto 3 EVO driving along a coast road, side view",
    related: [
      "where-chinese-rhd-cars-are-cheapest",
      "how-to-import-a-car-from-thailand",
      "importing-a-chinese-electric-car-to-ireland",
      CHINESE_RHD_PILLAR,
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "rayong", label: "BYD's plant in Rayong" },
      { id: "origin", label: "Origin decides the duty" },
      { id: "check", label: "What to check before you commit" },
    ],
    faqs: [
      {
        q: "Does BYD build cars in Thailand?",
        a: "Yes. The Bangkok Post and Nation Thailand reported in July 2024 that BYD opened a plant in Rayong province building right-hand-drive cars, its first in South-East Asia, with the Dolphin as the first model off the line.",
      },
      {
        q: "Is a Thai-built BYD treated as Chinese at the border?",
        a: "Not necessarily. Duty is charged on a car's origin, and whether a car assembled in Thailand counts as Thai or Chinese origin is decided by your own country's rules of origin. The certificate of origin and the build country on the documents settle it, so ask for both before you commit.",
      },
      {
        q: "Which BYD models are built in Thailand?",
        a: "Ask for the build country of the exact car before you commit. It is on the car's documents and decides the duty, so a quote should name it.",
      },
    ],
  }),
  post({
    slug: "why-import-a-car-from-australia",
    title: "Why Import a Car from Australia",
    h1: "Why Import a Car from Australia? Five Reasons It Makes Sense",
    seoTitle: "Why Import a Car from Australia? 5 Reasons",
    description:
      "Why import a car from Australia: a right-hand-drive market, a deep new-car range including Chinese brands, GST-free exports and five ports, with sources.",
    excerpt:
      "Right-hand drive, a broad new and used market, export taxes that stay behind, and five loading ports. Why Australia makes sense as a source.",
    primaryKeyword: "why import a car from australia",
    keywords: [
      "import car from australia",
      "buy car in australia export",
      "australian car export",
      "australia rhd cars",
    ],
    readingTimeMins: 6,
    heroAlt: "A BYD Shark 6 ute driving down a red dirt road at sunset",
    cta: "australia",
    related: [
      "how-to-import-a-car-from-australia",
      "why-chinese-cars-are-cheaper-in-australia",
      "cost-to-import-a-car-from-australia",
      "why-import-a-car-from-new-zealand",
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "rhd", label: "1. It drives on the left" },
      { id: "range", label: "2. A wide new-car market" },
      { id: "tax", label: "3. Export taxes stay behind" },
      { id: "checks", label: "4. A national finance and write-off register" },
      { id: "ports", label: "5. Five ports and the routes from them" },
    ],
    faqs: [
      {
        q: "Is it worth importing a car from Australia?",
        a: "It can be: Australia is a right-hand-drive market where an export is GST-free under the ATO's rules and luxury car tax doesn't apply to a GST-free export, so the starting price for an exported car leaves those taxes out. Your own duty then applies at your border.",
      },
      {
        q: "Are Australian cars right-hand drive?",
        a: "Yes. Australia drives on the left and its cars are right-hand drive, built to Australian Design Rules.",
      },
      {
        q: "How long does shipping from Australia take?",
        a: "Roughly 2–4 weeks across Oceania and 4–7 weeks to Africa and Europe, from Sydney, Melbourne, Brisbane, Fremantle or Adelaide.",
      },
    ],
  }),
  post({
    slug: "why-import-a-car-from-new-zealand",
    title: "Why Import a Car from New Zealand",
    h1: "Why Import a Car from New Zealand? The Case in Five Points",
    seoTitle: "Why Import a Car from New Zealand? 5 Reasons",
    description:
      "Why import a car from New Zealand: right-hand drive, no duty on passenger cars, zero-rated GST on exports, ex-Japan stock and three ports, with sources.",
    excerpt:
      "No duty on passenger cars, GST zero-rated on export, a right-hand-drive market with new Chinese brands and ex-Japan stock. Why New Zealand works as a source.",
    primaryKeyword: "why import a car from new zealand",
    keywords: [
      "import car from new zealand",
      "buy car in nz export",
      "new zealand car export",
      "nz rhd cars",
    ],
    readingTimeMins: 6,
    heroAlt: "A silver Jaecoo J8 SHS seven-seat SUV on a wet mountain road",
    cta: "new-zealand",
    related: [
      "how-to-import-a-car-from-new-zealand",
      "why-chinese-cars-are-cheaper-in-new-zealand",
      "new-zealand-vs-japan-for-used-imports",
      "why-import-a-car-from-australia",
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "rhd", label: "1. It drives on the left" },
      { id: "duty", label: "2. No duty on passenger cars" },
      { id: "gst", label: "3. GST is zero-rated on export" },
      { id: "stock", label: "4. New Chinese brands and ex-Japan stock" },
      { id: "ports", label: "5. Three ports and the routes from them" },
    ],
    faqs: [
      {
        q: "Is it worth importing a car from New Zealand?",
        a: "It can be: New Zealand charges no customs duty on passenger cars, an export is zero-rated for GST when it leaves within 28 days, and it is a right-hand-drive market with new Chinese brands and ex-Japan used stock. Your own duty applies at your border.",
      },
      {
        q: "Are New Zealand cars right-hand drive?",
        a: "Yes. New Zealand drives on the left, and its new and used cars are right-hand drive.",
      },
      {
        q: "How long does shipping from New Zealand take?",
        a: "Roughly 2–3 weeks to Australia and the Pacific and 5–8 weeks further afield, from Auckland, Tauranga or Lyttelton.",
      },
    ],
  }),

  // ── Second set, 31 December 2026: explainers and comparisons that name no
  // source country (business decision 2026-12-22 for the landing page).
  post({
    slug: "is-an-imported-car-new-or-used",
    published: WAVE_TWO,
    title: "Is an Imported Car New or Used? How Each Country Decides",
    h1: "Is an Imported Car New or Used? How Each Country Decides",
    seoTitle: "Is an Imported Car New or Used? Rules by Country",
    description:
      "Is an imported car new or used at the border? What the UK, Kenya, Fiji and Mauritius look at, and why the first registration date usually decides it.",
    excerpt:
      "A car with delivery miles can still count as used. The first registration, not the odometer, is what most authorities look at.",
    primaryKeyword: "is an imported car new or used",
    keywords: [
      "new or used imported car",
      "v267 declaration of newness",
      "date of first registration import",
      "import brand new car rules",
      "unregistered car import",
      "nearly new car import age limit",
    ],
    readingTimeMins: 4,
    heroAlt: "A Jaecoo J5 Hybrid SUV parked on a driveway",
    related: [
      "how-to-import-a-chinese-rhd-car",
      "checks-before-importing-a-chinese-ev",
      "import-duty-on-chinese-cars-uk",
      "do-i-need-an-iva-test",
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "by-country", label: "What each country looks at" },
      { id: "uk", label: "The UK test has four parts" },
      {
        id: "short-registration",
        label: "Why a few weeks on a number plate matters",
      },
      { id: "ask", label: "What to ask before the car ships" },
    ],
    faqs: [
      {
        q: "Does delivery mileage make a car used?",
        a: "Not by itself in the UK. The DVLA accepts a car as new when it has reasonable delivery mileage, has never been permanently registered in another country, has not been sold at retail, and is a current model or one that ended production in the last two years. All four conditions have to be met.",
      },
      {
        q: "Is an unregistered car always treated as new?",
        a: "No. The DVLA's used-vehicle form, V55/5, covers older vehicles that have never been registered. A car that sat unregistered for years, or whose model ended production more than two years ago, does not meet the DVLA's test for a new vehicle even though it has never had a number plate.",
      },
      {
        q: "Which date does Kenya use for the age limit?",
        a: "Kenya counts from the year of first registration, not the year of manufacture, according to The Star's report of the Kenya Bureau of Standards notice of 24 November 2026. From 1 January 2027 a used vehicle must have been first registered on or after 1 January 2020.",
      },
      {
        q: "What proves that an imported car is new?",
        a: "For UK registration, the manufacturer's certificate of newness, or form V267 if you cannot get one. Keep the invoice, the export paperwork and anything that shows whether the car was ever registered abroad, because the registration history is what authorities ask about first.",
      },
    ],
  }),
  post({
    slug: "import-duty-on-chinese-cars-uk",
    published: WAVE_TWO,
    title: "Import Duty on Chinese Cars in the UK",
    h1: "Import Duty on Chinese Cars in the UK: Electric, Hybrid, Petrol and Pickup",
    seoTitle: "Import Duty on Chinese Cars UK: 10% by Powertrain",
    description:
      "Import duty on Chinese cars in the UK is 10%, electric or petrol, with no extra China tariff. The codes, the VAT and the 0% line that misleads people.",
    excerpt:
      "The UK charges 10% on a Chinese-built car whatever powers it. The tariff also shows a 0% line, and it is only for ambulances.",
    primaryKeyword: "import duty on chinese cars uk",
    keywords: [
      "chinese car import tax uk",
      "uk tariff on chinese electric cars",
      "8703 80 10",
      "import duty byd uk",
      "uk duty on chinese hybrid cars",
      "chinese pickup import duty uk",
    ],
    readingTimeMins: 4,
    heroAlt: "An Omoda E5 electric SUV, front three-quarter view",
    related: [
      "importing-a-chinese-electric-car-to-the-uk",
      "importing-a-chinese-electric-car-to-ireland",
      "landed-cost-of-a-chinese-rhd-car",
      "is-an-imported-car-new-or-used",
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "rates", label: "The rate for each type of car" },
      { id: "zero-line", label: "Why the tariff also says 0%" },
      { id: "origin", label: "Duty follows the factory, not the badge" },
      { id: "eu", label: "How Ireland and the EU differ" },
      { id: "example", label: "What 10% means on a real entry" },
    ],
    faqs: [
      {
        q: "Does the UK charge extra tariffs on Chinese electric cars?",
        a: "No, not when the UK Trade Tariff was read on 31 December 2026. A new battery-electric car pays the standard 10% third-country duty, the same as one built in any country without a trade preference. The European Union does charge an extra countervailing duty on battery-electric cars built in China, which is why Ireland is different.",
      },
      {
        q: "Is there a 0% duty rate for Chinese cars in the UK?",
        a: "No. The tariff shows a 0% suspension beside the 10% rate on passenger-car codes, but its footnote limits it to ambulances. It does not apply to an ordinary car. A car built in China pays 10%, because the tariff lists no preferential rate for China.",
      },
      {
        q: "Does a Chinese-brand car built in Thailand pay the same duty?",
        a: "Duty follows the country where the car was made, not the badge, so a car built outside China is treated by its own origin. The 10% rate still applies unless the UK has a preference for that country and the car qualifies for it with proof of origin.",
      },
      {
        q: "Is VAT charged as well as import duty?",
        a: "Yes. The UK Trade Tariff shows import VAT at 20% on these cars, and it is charged on top of the duty. Vehicle approval, the first registration fee and road tax are separate again, and all of them are paid by the importer in their own name.",
      },
    ],
  }),
  post({
    slug: "nedc-vs-wltp-range-chinese-cars",
    published: WAVE_TWO,
    title: "NEDC vs WLTP Range on Chinese Cars",
    h1: "NEDC vs WLTP Range: How Big Is the Gap on Chinese Cars?",
    seoTitle: "NEDC vs WLTP Range on Chinese Cars: The Real Gap",
    description:
      "NEDC vs WLTP range compared on six Chinese cars using the makers' own figures. WLTP came out 12% to 16% lower, so check the test name before the number.",
    excerpt:
      "The same car can be sold with two range figures. On six versions with both published, WLTP was 12% to 16% lower than NEDC.",
    primaryKeyword: "nedc vs wltp range",
    keywords: [
      "nedc to wltp",
      "byd sealion 7 real range",
      "nedc range explained",
      "cltc vs wltp",
      "chinese ev range figures",
      "jaecoo j7 electric range",
    ],
    readingTimeMins: 4,
    heroAlt: "A BYD Sealion 7 electric SUV in side profile",
    related: [
      "checks-before-importing-a-chinese-ev",
      "gbt-vs-ccs2-chinese-ev-charging",
      "zeekr-7x-vs-byd-sealion-7",
      "chinese-plug-in-hybrids-in-right-hand-drive",
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "table", label: "The gap on six versions" },
      { id: "why", label: "Why the two tests disagree" },
      { id: "compare", label: "How to compare two cars fairly" },
    ],
    faqs: [
      {
        q: "Is WLTP range closer to real driving than NEDC?",
        a: "WLTP is the more demanding test. Kia's comparison gives it an average speed of 46.6 km/h against 34 km/h for NEDC, and a higher top speed. Both are laboratory figures, so motorway speeds, cold weather, heating and a full load can still bring real range below the WLTP number.",
      },
      {
        q: "Can I convert NEDC range to WLTP?",
        a: "Only roughly. On the six car versions compared here, WLTP was between 11.8% and 15.9% lower than NEDC. That is a spread, not a rule. If a maker publishes only an NEDC figure, treat it as optimistic and ask whether a WLTP figure exists for the same grade.",
      },
      {
        q: "What is CLTC range?",
        a: "CLTC is the test cycle China uses for cars sold there. It is a different test from both NEDC and WLTP, so a CLTC figure should not be set beside a WLTP one. If an advert quotes a long range and does not name the test, ask which cycle it is.",
      },
      {
        q: "Why do two adverts show different ranges for the same car?",
        a: "Usually because they quote different tests, different grades or different charge windows. BYD's Sealion 7 page prints 567 km and 482 km for the same grade, one on NEDC and one on WLTP. Match the test, the grade and the battery before comparing anything.",
      },
    ],
  }),
  post({
    slug: "gbt-vs-ccs2-chinese-ev-charging",
    published: WAVE_TWO,
    title: "GB/T vs CCS2: Which Plug Does a Chinese EV Have?",
    h1: "GB/T vs CCS2: Which Charging Plug Does a Chinese EV Have?",
    seoTitle: "GB/T vs CCS2: Which Plug Does a Chinese EV Have?",
    description:
      "GB/T vs CCS2 explained: cars built for China use GB/T plugs, which do not fit UK or EU chargers. How to check the socket before you import a Chinese EV.",
    excerpt:
      "The same model can leave the factory with two different sockets. One fits chargers in Britain, Ireland and Hong Kong. The other does not.",
    primaryKeyword: "gb/t vs ccs2",
    keywords: [
      "gbt charging port",
      "chinese ev charger type",
      "byd ccs2 or gbt",
      "type 2 charging chinese car",
      "gb/t adapter uk",
      "chinese ev charging abroad",
    ],
    readingTimeMins: 4,
    heroAlt: "An Xpeng G6 electric SUV, rear three-quarter view",
    related: [
      "checks-before-importing-a-chinese-ev",
      "nedc-vs-wltp-range-chinese-cars",
      "importing-a-byd-in-right-hand-drive",
      "importing-a-chinese-electric-car-to-the-uk",
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "standards", label: "Which plug is used where" },
      { id: "cars", label: "What the makers list on right-hand-drive cars" },
      { id: "adapters", label: "What an adapter can and cannot do" },
      { id: "check", label: "Four checks before you commit" },
    ],
    faqs: [
      {
        q: "Can a GB/T car charge at a UK charger?",
        a: "Not directly. UK public chargers have to offer Type 2 or CCS2 connectors, and Hong Kong's Transport Department says those are not compatible with equipment built to China's GB/T 20234 standard unless a suitable device such as an adapter is used. A car with CCS2 and Type 2 sockets avoids the problem.",
      },
      {
        q: "Do right-hand-drive BYDs have CCS2?",
        a: "BYD's right-hand-drive brochures list CCS2 for fast charging on the Sealion 7, Sealion 6 and Shark 6, and Type 2 for home charging on the Sealion 7 and Sealion 6. Check the brochure for the exact grade and market of the car you are looking at.",
      },
      {
        q: "Is a GB/T to CCS2 adapter a good answer?",
        a: "Treat it as a fallback, not a plan. The two systems differ in how the car and the charger communicate as well as in the shape of the plug, so an adapter has to suit the car, the charger and the power level. Ask the charger operator whether adapters are allowed.",
      },
      {
        q: "How do I tell GB/T and Type 2 apart?",
        a: "They look alike, so do not judge from a photo of a closed flap. Ask for a clear picture of the open sockets and the name of each standard in writing. A car built for China has separate sockets for slow and fast charging, while CCS2 combines them in one.",
      },
    ],
  }),
  post({
    slug: "zeekr-7x-vs-byd-sealion-7",
    published: WAVE_TWO,
    title: "Zeekr 7X vs BYD Sealion 7",
    h1: "Zeekr 7X vs BYD Sealion 7: Range, Charging and Power Compared",
    seoTitle: "Zeekr 7X vs BYD Sealion 7 (RHD Compared)",
    description:
      "Zeekr 7X vs BYD Sealion 7 in right-hand drive: WLTP range, charging speed, power and space from the makers' figures, and which one suits which buyer.",
    excerpt:
      "Near-identical wheelbases, very different charging. The Zeekr goes further and charges faster; the BYD keeps the choice simple.",
    primaryKeyword: "zeekr 7x vs byd sealion 7",
    keywords: [
      "byd sealion 7 vs zeekr 7x",
      "zeekr 7x range",
      "byd sealion 7 range",
      "zeekr 7x rhd",
      "byd sealion 7 right hand drive",
      "chinese electric suv comparison",
    ],
    readingTimeMins: 4,
    heroAlt: "A BYD Sealion 7 electric SUV, front three-quarter view",
    related: [
      "zeekr-7x-vs-xpeng-g6",
      "xpeng-g6-vs-byd-sealion-7",
      "nedc-vs-wltp-range-chinese-cars",
      "gbt-vs-ccs2-chinese-ev-charging",
    ],
    toc: [
      { id: "short-answer", label: "The verdict" },
      { id: "table", label: "Side by side" },
      { id: "charging", label: "What the charging gap means in practice" },
      { id: "who", label: "Which one suits you" },
    ],
    faqs: [
      {
        q: "Which has the longer range, the Zeekr 7X or the BYD Sealion 7?",
        a: "The Zeekr 7X. Its Long Range version has a 615 km WLTP target from a 100 kWh battery. The longest-range Sealion 7, the Premium, is rated at 482 km WLTP from 82.56 kWh. The entry Zeekr, with a 75 kWh battery, is level with the BYD at 480 km.",
      },
      {
        q: "Which charges faster, the Zeekr 7X or the BYD Sealion 7?",
        a: "The Zeekr 7X, by a wide margin at a powerful enough charger. Its maker lists peak DC rates of 420 to 450 kW, against 150 kW for the Sealion 7. At a 50 kW or 150 kW public charger most of that advantage disappears, because the charger sets the limit.",
      },
      {
        q: "Do both cars come in all-wheel drive?",
        a: "Yes, in their top versions. The Zeekr 7X Performance AWD makes 475 kW and the BYD Sealion 7 Performance AWD makes 390 kW. The other versions of both cars are rear-wheel drive. Choosing all-wheel drive costs range on both, compared with the longest-range rear-drive version.",
      },
    ],
  }),
  post({
    slug: "xpeng-g6-vs-byd-sealion-7",
    published: WAVE_TWO,
    title: "Xpeng G6 vs BYD Sealion 7",
    h1: "Xpeng G6 vs BYD Sealion 7: Which Electric SUV to Import?",
    seoTitle: "Xpeng G6 vs BYD Sealion 7 (RHD Compared)",
    description:
      "Xpeng G6 vs BYD Sealion 7 in right-hand drive: range, charging, power and boot space from the makers' figures, and which electric SUV suits your driving.",
    excerpt:
      "Similar range, but the Xpeng charges far faster and holds more in the boot. The BYD has more power in its entry version.",
    primaryKeyword: "xpeng g6 vs byd sealion 7",
    keywords: [
      "byd sealion 7 vs xpeng g6",
      "xpeng g6 range",
      "xpeng g6 rhd",
      "xpeng g6 charging speed",
      "byd sealion 7 boot space",
      "xpeng vs byd",
    ],
    readingTimeMins: 4,
    heroAlt: "An Xpeng G6 electric SUV, front three-quarter view",
    related: [
      "zeekr-7x-vs-xpeng-g6",
      "zeekr-7x-vs-byd-sealion-7",
      "nedc-vs-wltp-range-chinese-cars",
      "checks-before-importing-a-chinese-ev",
    ],
    toc: [
      { id: "short-answer", label: "The verdict" },
      { id: "table", label: "Side by side" },
      { id: "efficiency", label: "The Xpeng does more with a smaller battery" },
      { id: "who", label: "Which one suits you" },
    ],
    faqs: [
      {
        q: "Which has more range, the Xpeng G6 or the BYD Sealion 7?",
        a: "The Xpeng G6 Long Range, at 525 km WLTP against 482 km for the BYD Sealion 7 Premium. The entry Xpeng, with a 68.5 kWh battery, is rated at 480 km, so it nearly matches the BYD from a battery about 14 kWh smaller.",
      },
      {
        q: "How fast does the Xpeng G6 charge?",
        a: "Its maker quotes 10% to 80% in 12 minutes, with a peak of 382 kW on the Standard Range and 451 kW on the other two versions. That needs a very powerful charger. At a 150 kW unit the G6 charges at the charger's speed, much like the Sealion 7.",
      },
      {
        q: "Which has the bigger boot?",
        a: "The Xpeng G6 lists 571 litres behind the rear seats and 1,374 litres with them folded. BYD lists 500 litres for the Sealion 7, plus a 58-litre front boot. Makers do not always measure luggage space the same way, so take your largest item along if you can see the car.",
      },
    ],
  }),
  post({
    slug: "chery-tiggo-7-super-hybrid-vs-jaecoo-j7-shs",
    published: WAVE_TWO,
    title: "Chery Tiggo 7 Super Hybrid vs Jaecoo J7 SHS",
    h1: "Chery Tiggo 7 Super Hybrid vs Jaecoo J7 SHS: What Is the Difference?",
    seoTitle: "Chery Tiggo 7 vs Jaecoo J7: Plug-in Hybrids Compared",
    description:
      "Chery Tiggo 7 vs Jaecoo J7 plug-in hybrids in right-hand drive: electric range, battery, drive and equipment compared on the makers' own figures.",
    excerpt:
      "Two plug-in hybrids with near-identical batteries and very different characters. All-wheel drive is the deciding line.",
    primaryKeyword: "chery tiggo 7 vs jaecoo j7",
    keywords: [
      "tiggo 7 super hybrid vs jaecoo j7 shs",
      "jaecoo j7 vs chery tiggo 7",
      "chery super hybrid electric range",
      "jaecoo j7 shs awd",
      "chinese phev suv rhd",
    ],
    readingTimeMins: 4,
    heroAlt: "A Chery Tiggo 7 Super Hybrid SUV in turquoise blue",
    related: [
      "jaecoo-j7-shs-vs-byd-sealion-6",
      "chinese-plug-in-hybrids-in-right-hand-drive",
      "omoda-c9-shs-vs-jaecoo-j8-shs",
      "nedc-vs-wltp-range-chinese-cars",
    ],
    toc: [
      { id: "short-answer", label: "The verdict" },
      { id: "table", label: "Side by side" },
      { id: "fuel", label: "Read the fuel figure with care" },
      { id: "petrol", label: "Do not confuse it with the petrol Tiggo 7" },
      { id: "who", label: "Which one suits you" },
    ],
    faqs: [
      {
        q: "Are the Chery Tiggo 7 and the Jaecoo J7 the same car?",
        a: "No. Jaecoo is a brand of the Chery group, and the plug-in versions have near-identical battery sizes, 18.4 kWh and 18.3 kWh. The bodies are different, the Jaecoo is 40 mm shorter than the petrol Tiggo 7, and only the Jaecoo is listed with an all-wheel-drive version.",
      },
      {
        q: "Which has the longer electric range?",
        a: "The Jaecoo J7 SHS in two-wheel drive, at 100 to 106 km NEDC, depending on which Jaecoo document you read, against 93 km for the Tiggo 7 Super Hybrid. On the stricter WLTP test the Jaecoo is rated at 90 km. We found no WLTP figure for the Chery, so compare the two on NEDC only.",
      },
      {
        q: "Does the Chery Tiggo 7 Super Hybrid come with all-wheel drive?",
        a: "Its right-hand-drive model page lists the Super Hybrid in two versions, Urban and Ultimate, and neither is described as all-wheel drive. The Jaecoo J7 SHS is listed with all-wheel drive, using a second motor on the rear axle. If you need drive to all four wheels, that settles it.",
      },
    ],
  }),
  post({
    slug: "geely-ex5-vs-byd-atto-3-evo",
    published: WAVE_TWO,
    title: "Geely EX5 vs BYD Atto 3 EVO",
    h1: "Geely EX5 vs BYD Atto 3 EVO: Two Compact Electric SUVs Compared",
    seoTitle: "Geely EX5 vs BYD Atto 3 EVO (RHD Compared)",
    description:
      "Geely EX5 vs BYD Atto 3 EVO in right-hand drive: WLTP range, charging, acceleration and boot space, with the figures each maker does not publish.",
    excerpt:
      "The Atto 3 EVO's two versions are almost different cars. The Geely sits between them on range.",
    primaryKeyword: "geely ex5 vs byd atto 3",
    keywords: [
      "geely ex5 vs byd atto 3 evo",
      "byd atto 3 evo range",
      "geely ex5 range",
      "geely ex5 rhd",
      "compact chinese electric suv",
      "byd atto 3 evo premium vs dynamic",
    ],
    readingTimeMins: 4,
    heroAlt: "A Geely EX5 electric SUV, front three-quarter view",
    related: [
      "checks-before-importing-a-chinese-ev",
      "nedc-vs-wltp-range-chinese-cars",
      "importing-a-byd-in-right-hand-drive",
      "chinese-car-brands-that-build-right-hand-drive",
    ],
    toc: [
      { id: "short-answer", label: "The verdict" },
      { id: "table", label: "Side by side" },
      { id: "gaps", label: "What Geely does not publish" },
      { id: "who", label: "Which one suits you" },
    ],
    faqs: [
      {
        q: "Which goes further, the Geely EX5 or the BYD Atto 3 EVO?",
        a: "The BYD Atto 3 EVO Premium, at up to 510 km WLTP. The Geely EX5 is rated at 475 km for the Complete and 450 km for the Inspire. The Atto 3 EVO Dynamic is the shortest of the four at 420 km, so the answer depends on the version.",
      },
      {
        q: "What is the difference between the Atto 3 EVO Dynamic and Premium?",
        a: "Almost everything that matters for driving. The Dynamic has a 60.48 kWh battery, 150 kW and front-wheel drive. The Premium has 74.88 kWh, 230 kW and rear-wheel drive, and it charges at up to 220 kW. It also has a larger boot and a 101-litre front boot.",
      },
      {
        q: "How fast does the Geely EX5 charge?",
        a: "Geely lists up to 100 kW on a DC charger, with 30% to 80% in about 20 minutes, and 11 kW on AC. That suits home charging and occasional public stops. The BYD Atto 3 EVO Premium accepts up to 220 kW, which only helps where chargers that powerful exist.",
      },
    ],
  }),
  post({
    slug: "omoda-c9-shs-vs-jaecoo-j8-shs",
    published: WAVE_TWO,
    title: "Omoda C9 SHS vs Jaecoo J8 SHS",
    h1: "Omoda C9 SHS vs Jaecoo J8 SHS: Five Seats or Seven?",
    seoTitle: "Omoda C9 vs Jaecoo J8 SHS: Plug-in Hybrids Compared",
    description:
      "Omoda C9 SHS vs Jaecoo J8 SHS plug-in hybrids in right-hand drive: seats, electric range, power and boot space on the makers' figures, and which to pick.",
    excerpt:
      "Both list 169 km of electric range on the same test. The number of seats decides it for most families.",
    primaryKeyword: "omoda c9 vs jaecoo j8",
    keywords: [
      "jaecoo j8 shs vs omoda c9 shs",
      "omoda 9 vs jaecoo 8",
      "jaecoo j8 7 seater",
      "omoda c9 electric range",
      "chinese 7 seater hybrid suv",
      "large chinese phev rhd",
    ],
    readingTimeMins: 4,
    heroAlt:
      "An Omoda C9 SHS plug-in hybrid SUV wearing its Omoda 9 name plate",
    related: [
      "jaecoo-j7-shs-vs-byd-sealion-6",
      "chinese-plug-in-hybrids-in-right-hand-drive",
      "chery-tiggo-7-super-hybrid-vs-jaecoo-j7-shs",
      "nedc-vs-wltp-range-chinese-cars",
    ],
    toc: [
      { id: "short-answer", label: "The verdict" },
      { id: "table", label: "Side by side" },
      { id: "electric", label: "What 149 km of electric driving is worth" },
      { id: "who", label: "Which one suits you" },
    ],
    faqs: [
      {
        q: "Is the Omoda C9 the same as the Omoda 9?",
        a: "Yes. The Omoda C9 SHS is sold as the Omoda 9 in some markets, so reviews under either name can describe the same car. Check the powertrain as well as the name, because the badge has also been used on petrol versions in some countries.",
      },
      {
        q: "Does the Jaecoo J8 SHS have seven seats?",
        a: "Yes. Its maker lists seven seats and 738 litres of cargo space with the third row folded. With all three rows in use, its specification sheet leaves 200 litres measured to the roof, which is enough for a few bags. A large family should plan its luggage around that second figure.",
      },
      {
        q: "Which has the longer electric range?",
        a: "The Omoda C9 SHS, on the stricter test. It is rated at 149 km WLTP and the Jaecoo J8 SHS at 134 km. On the older NEDC test both are listed at 169 km. They carry the same 34 kWh battery, and the Jaecoo is the larger car with seven seats.",
      },
    ],
  }),
  post({
    slug: "chery-tiggo-4-hybrid-vs-jaecoo-j5-hybrid",
    published: WAVE_TWO,
    title: "Chery Tiggo 4 Hybrid vs Jaecoo J5 Hybrid",
    h1: "Chery Tiggo 4 Hybrid vs Jaecoo J5 Hybrid: Small Hybrids With No Plug",
    seoTitle: "Chery Tiggo 4 Hybrid vs Jaecoo J5 Hybrid Compared",
    description:
      "Chery Tiggo 4 Hybrid vs Jaecoo J5 Hybrid in right-hand drive: fuel use, power, size and boot space for two small Chinese hybrids that need no charger.",
    excerpt:
      "Near-identical fuel use and size. The Jaecoo publishes more power; the Chery offers two trim levels.",
    primaryKeyword: "chery tiggo 4 hybrid vs jaecoo j5",
    keywords: [
      "jaecoo j5 hybrid vs chery tiggo 4",
      "chery tiggo 4 hybrid fuel consumption",
      "jaecoo j5 hybrid rhd",
      "small chinese hybrid suv",
      "chinese hybrid no plug",
      "tiggo 4 hybrid boot space",
    ],
    readingTimeMins: 4,
    heroAlt: "A Chery Tiggo 4 Hybrid SUV, front three-quarter view",
    related: [
      "chinese-plug-in-hybrids-in-right-hand-drive",
      "chery-tiggo-7-super-hybrid-vs-jaecoo-j7-shs",
      "how-to-import-a-chinese-rhd-car",
      "chinese-car-brands-that-build-right-hand-drive",
    ],
    toc: [
      { id: "short-answer", label: "The verdict" },
      { id: "table", label: "Side by side" },
      {
        id: "power",
        label: "Why we do not print one power figure for the Chery",
      },
      { id: "who", label: "Which one suits you" },
    ],
    faqs: [
      {
        q: "Do these hybrids need to be plugged in?",
        a: "No. Both are full hybrids that charge their own small battery while you drive and brake. You fill them with petrol like any other car. They cannot cover long distances on electricity alone, which is what a plug-in hybrid with a much larger battery is for.",
      },
      {
        q: "Which uses less fuel?",
        a: "They are practically level: 5.3 L/100 km for the Jaecoo J5 Hybrid and 5.4 L/100 km for the Chery Tiggo 4 Hybrid, on the makers' combined figures. A tenth of a litre is well inside the difference that driving style, tyres and traffic make, so choose on something else.",
      },
      {
        q: "Is the Chery Tiggo 4 also sold as a petrol car?",
        a: "Yes. The petrol Tiggo 4 has a 1.5-litre turbo engine with 108 kW, a continuously variable gearbox and a combined figure of 7.4 L/100 km. That is two litres more than the hybrid, so make sure the word hybrid is on the paperwork if that is what you want.",
      },
    ],
  }),

  // ── January set, 31 December 2026: grade guides and comparisons that name no
  // source country (business decision 2026-12-22 for the landing page).
  post({
    slug: "byd-sealion-7-grades-explained",
    published: WAVE_TWO,
    title: "BYD Sealion 7 Grades Explained",
    h1: "BYD Sealion 7 Grades Explained: Premium or Performance?",
    seoTitle: "BYD Sealion 7 Grades: Premium vs Performance",
    description:
      "BYD Sealion 7 grades compared in right-hand drive: what the Performance adds over the Premium in power, range, weight and equipment, and which to import.",
    excerpt:
      "One battery, two characters. The Performance trades 26 km of range for all-wheel drive and 160 kW more.",
    primaryKeyword: "byd sealion 7 grades",
    keywords: [
      "byd sealion 7 premium vs performance",
      "byd sealion 7 performance",
      "byd sealion 7 premium",
      "byd sealion 7 awd",
      "byd sealion 7 range",
      "byd sealion 7 right hand drive",
    ],
    readingTimeMins: 4,
    heroAlt: "A BYD Sealion 7 electric SUV seen from the side",
    related: [
      "byd-sealion-6-vs-byd-sealion-7",
      "zeekr-7x-vs-byd-sealion-7",
      "byd-atto-3-evo-vs-byd-sealion-7",
      "importing-a-byd-in-right-hand-drive",
    ],
    toc: [
      { id: "short-answer", label: "Which grade to choose" },
      { id: "table", label: "The two grades side by side" },
      { id: "range", label: "Why the faster car goes less far" },
      { id: "equipment", label: "What the Performance adds inside" },
      { id: "british", label: "British grades add a bigger battery" },
      { id: "tyres", label: "Check the tyre sizes too" },
    ],
    faqs: [
      {
        q: "What is the difference between the Sealion 7 Premium and Performance?",
        a: "The motors. The Premium has one rear motor making 230 kW. The Performance adds a front motor for all-wheel drive and 390 kW. Both use the same 82.56 kWh battery, so the more powerful car covers less distance: 456 km WLTP against 482 km.",
      },
      {
        q: "Do both Sealion 7 grades charge at the same speed?",
        a: "Yes. BYD lists up to 150 kW on a DC charger and 11 kW on AC for both grades, and the battery is the same size. The charging stop is therefore the same length. The Performance simply uses the energy a little faster once you are driving.",
      },
      {
        q: "Is the Sealion 7 Performance worth choosing for the equipment?",
        a: "Rarely for equipment alone. The Premium already has the leather-wrapped seats, 12-speaker Dynaudio sound, panoramic glass roof and 360-degree camera. The Performance adds a heated steering wheel, heated rear seats, larger wheels and painted front brake calipers. The real difference is the second motor.",
      },
    ],
  }),
  post({
    slug: "byd-sealion-6-grades-explained",
    published: WAVE_TWO,
    title: "BYD Sealion 6 Grades Explained",
    h1: "BYD Sealion 6 Grades Explained: Essential, Dynamic or Premium?",
    seoTitle: "BYD Sealion 6 Grades: All Three Compared",
    description:
      "BYD Sealion 6 grades in right-hand drive: Essential, Dynamic Extended and Premium Extended compared on battery, electric range, power and equipment.",
    excerpt:
      "The middle grade has the longest electric range and the lowest fuel figure. The top one has the turbo and all-wheel drive.",
    primaryKeyword: "byd sealion 6 grades",
    keywords: [
      "byd sealion 6 essential vs premium",
      "byd sealion 6 dynamic extended",
      "byd sealion 6 premium extended",
      "byd sealion 6 electric range",
      "byd sealion 6 awd",
      "byd sealion 6 right hand drive",
    ],
    readingTimeMins: 4,
    heroAlt: "The front of a BYD Sealion 6 plug-in hybrid SUV",
    related: [
      "byd-sealion-6-vs-byd-sealion-7",
      "jaecoo-j7-shs-vs-byd-sealion-6",
      "chery-tiggo-7-super-hybrid-vs-byd-sealion-6",
      "chinese-plug-in-hybrids-in-right-hand-drive",
    ],
    toc: [
      { id: "short-answer", label: "Which grade to choose" },
      { id: "table", label: "The three grades side by side" },
      { id: "range", label: "The range figures are not measured the same way" },
      { id: "equipment", label: "What the middle grade adds" },
      { id: "british", label: "In Britain it has another name" },
      { id: "names", label: "Watch for the grade that is no longer listed" },
    ],
    faqs: [
      {
        q: "Which Sealion 6 has the longest electric range?",
        a: "The Dynamic Extended, at 140 km NEDC. The Premium Extended uses the same 26.6 kWh battery but drives all four wheels, so it covers 128 km. The Essential has an 18.3 kWh battery and a 92 km rating. All three figures come from the older NEDC laboratory test.",
      },
      {
        q: "Which Sealion 6 has all-wheel drive?",
        a: "Only the Premium Extended in the current line-up. It pairs a 1.5-litre turbo engine with front and rear motors for 253 kW, and has mud, sand and snow modes. The Essential and the Dynamic Extended are front-wheel drive with 160 kW and a snow mode only.",
      },
      {
        q: "What does Extended mean on a Sealion 6?",
        a: "It means the larger battery, 26.6 kWh against 18.3 kWh. It matters when you read older listings, because BYD has also shown a Premium without the word Extended. That car had the smaller battery, 238 kW and 81 km of electric range, so check the battery size as well as the name.",
      },
    ],
  }),
  post({
    slug: "byd-atto-3-evo-grades-explained",
    published: WAVE_TWO,
    title: "BYD Atto 3 EVO Grades Explained",
    h1: "BYD Atto 3 EVO Grades Explained: Dynamic or Premium?",
    seoTitle: "BYD Atto 3 EVO Grades: Dynamic vs Premium",
    description:
      "BYD Atto 3 EVO grades in right-hand drive: how the Dynamic and Premium differ in battery, range, driven wheels, charging and boot, and which to import.",
    excerpt:
      "Same body, different car underneath. The Premium drives the rear wheels, has a bigger battery and gains a front boot.",
    primaryKeyword: "byd atto 3 evo grades",
    keywords: [
      "byd atto 3 evo dynamic vs premium",
      "byd atto 3 evo premium",
      "byd atto 3 evo dynamic",
      "byd atto 3 evo range",
      "byd atto 3 evo rear wheel drive",
      "byd atto 3 vs atto 3 evo",
    ],
    readingTimeMins: 4,
    heroAlt: "A BYD Atto 3 EVO electric SUV, front three-quarter view",
    related: [
      "geely-ex5-vs-byd-atto-3-evo",
      "omoda-e5-vs-byd-atto-3-evo",
      "byd-atto-3-evo-vs-byd-sealion-7",
      "nedc-vs-wltp-range-chinese-cars",
    ],
    toc: [
      { id: "short-answer", label: "Which grade to choose" },
      { id: "table", label: "The two grades side by side" },
      { id: "charging", label: "The charging claim belongs to one grade" },
      { id: "same", label: "What stays the same" },
      { id: "british", label: "British grades include all-wheel drive" },
      { id: "pick", label: "Match the grade to your week" },
    ],
    faqs: [
      {
        q: "Is the Atto 3 EVO Premium faster than the Dynamic?",
        a: "Yes. The Premium makes 230 kW and reaches 100 km/h in 5.5 seconds. The Dynamic makes 150 kW and takes 7.3 seconds. They also pull differently, because the Premium drives the rear wheels and the Dynamic drives the front ones.",
      },
      {
        q: "Do both Atto 3 EVO grades have a front boot?",
        a: "No. BYD lists the 101-litre front boot on the Premium only. The Premium also has the larger rear boot, at 490 litres against 434 litres in the Dynamic. If you carry a charging cable every day, a separate front compartment is useful, so check this before choosing.",
      },
      {
        q: "How do I tell an Atto 3 EVO from the older Atto 3?",
        a: "Look at the battery and the screen behind the wheel. The EVO grades have 60.48 kWh or 74.88 kWh and an 8.8-inch driver display. The older Atto 3 Essential, still shown beside them on BYD's page, has 49.92 kWh and takes 7.9 seconds to 100 km/h.",
      },
    ],
  }),
  post({
    slug: "chery-tiggo-4-grades-explained",
    published: WAVE_TWO,
    title: "Chery Tiggo 4 Grades Explained",
    h1: "Chery Tiggo 4 Grades Explained: Petrol or Hybrid, Urban or Ultimate?",
    seoTitle: "Chery Tiggo 4 Grades: Petrol and Hybrid Compared",
    description:
      "Chery Tiggo 4 grades in right-hand drive: Urban and Ultimate, petrol and hybrid, compared on fuel use, equipment and boot, and which one to import.",
    excerpt:
      "Two decisions, not four grades: petrol or hybrid first, then whether you want the Ultimate's camera, sunroof and leather.",
    primaryKeyword: "chery tiggo 4 grades",
    keywords: [
      "chery tiggo 4 urban vs ultimate",
      "chery tiggo 4 hybrid",
      "chery tiggo 4 ultimate",
      "chery tiggo 4 fuel consumption",
      "chery tiggo 4 pro hybrid",
      "chery tiggo 4 right hand drive",
    ],
    readingTimeMins: 4,
    heroAlt: "The front of a Chery Tiggo 4 small SUV",
    related: [
      "chery-tiggo-4-vs-chery-tiggo-7",
      "chery-tiggo-4-hybrid-vs-jaecoo-j5-hybrid",
      "chery-tiggo-7-grades-explained",
      "chinese-car-brands-that-build-right-hand-drive",
    ],
    toc: [
      { id: "short-answer", label: "Which grade to choose" },
      { id: "table", label: "All four versions side by side" },
      { id: "town", label: "The hybrid saves most in town" },
      { id: "boot", label: "Check the boot figure you are quoted" },
      { id: "wheels", label: "One small trap in the hybrid Ultimate" },
      { id: "british", label: "In Britain the grades are Aspire and Summit" },
    ],
    faqs: [
      {
        q: "Is the Chery Tiggo 4 Hybrid less powerful than the petrol?",
        a: "No, although one figure suggests it. Chery lists the hybrid's petrol engine at 71 kW, against 108 kW for the turbo petrol car. The hybrid also has a 150 kW electric motor, which does much of the driving. Chery does not publish a combined output for the two together.",
      },
      {
        q: "What does the Tiggo 4 Ultimate add over the Urban?",
        a: "In both petrol and hybrid form, it adds synthetic leather, a power driver's seat, heated front seats, a 360-degree camera, a powered sunroof, six speakers instead of four and a 15 W wireless charger. The airbags and the driver-assistance list are the same on the two grades.",
      },
      {
        q: "Does the Tiggo 4 Hybrid need to be plugged in?",
        a: "No. It is a self-charging hybrid. The petrol engine and braking keep its small battery topped up, and you fill it with fuel like any other car. If you want to drive a useful distance on electricity alone, look at the larger Tiggo 7 Super Hybrid.",
      },
    ],
  }),
  post({
    slug: "chery-tiggo-7-grades-explained",
    published: WAVE_TWO,
    title: "Chery Tiggo 7 Grades Explained",
    h1: "Chery Tiggo 7 Grades Explained: Petrol or Super Hybrid?",
    seoTitle: "Chery Tiggo 7 Grades: Petrol vs Super Hybrid",
    description:
      "Chery Tiggo 7 grades in right-hand drive: Urban, Ultimate and the two Super Hybrids compared on fuel use, electric range, seats, airbags and weight.",
    excerpt:
      "The Super Hybrid Urban already has the leather and power seat that the petrol car saves for its top grade.",
    primaryKeyword: "chery tiggo 7 grades",
    keywords: [
      "chery tiggo 7 urban vs ultimate",
      "chery tiggo 7 super hybrid",
      "chery tiggo 7 ultimate",
      "chery tiggo 7 phev range",
      "chery tiggo 7 pro",
      "chery tiggo 7 right hand drive",
    ],
    readingTimeMins: 4,
    heroAlt: "A Chery Tiggo 7 SUV, front three-quarter view",
    related: [
      "chery-tiggo-7-super-hybrid-vs-jaecoo-j7-shs",
      "chery-tiggo-7-super-hybrid-vs-byd-sealion-6",
      "chery-tiggo-4-vs-chery-tiggo-7",
      "chinese-plug-in-hybrids-in-right-hand-drive",
    ],
    toc: [
      { id: "short-answer", label: "Which grade to choose" },
      { id: "table", label: "All four versions side by side" },
      {
        id: "ladder",
        label: "The entry hybrid is better equipped than the entry petrol",
      },
      { id: "weight", label: "What the battery adds in weight" },
      {
        id: "british",
        label: "British versions use a different petrol engine",
      },
    ],
    faqs: [
      {
        q: "Is the Chery Tiggo 7 available with all-wheel drive?",
        a: "Not in the versions we read. Chery's 2026 right-hand-drive specification sheets list front-wheel drive for both the petrol car and the Super Hybrid. If you need all four wheels driven in a similar plug-in hybrid, the Jaecoo J7 SHS, from the same group, is listed with it.",
      },
      {
        q: "How far does the Tiggo 7 Super Hybrid go on electricity?",
        a: "Chery rates it at 93 km on the NEDC laboratory test, from an 18.4 kWh battery. NEDC figures run higher than what most people see on the road, so plan for less. After that it continues as a normal hybrid on petrol, from a 60-litre tank.",
      },
      {
        q: "Which Tiggo 7 has more airbags?",
        a: "The Super Hybrid has eight and the petrol car seven, according to Chery's specification sheets. The extra one is a driver's knee airbag. The driver-assistance lists are otherwise the same length on both, including adaptive cruise control, emergency braking and blind-spot detection.",
      },
    ],
  }),
  post({
    slug: "geely-ex5-grades-explained",
    published: WAVE_TWO,
    title: "Geely EX5 Grades Explained",
    h1: "Geely EX5 Grades Explained: Complete or Inspire?",
    seoTitle: "Geely EX5 Grades: Complete vs Inspire",
    description:
      "Geely EX5 grades in right-hand drive: what the Inspire adds over the Complete, why it has 25 km less range, and which of the two to import.",
    excerpt:
      "The better-equipped Inspire has the shorter range. Decide whether massage seats and a head-up display are worth 25 km.",
    primaryKeyword: "geely ex5 grades",
    keywords: [
      "geely ex5 complete vs inspire",
      "geely ex5 inspire",
      "geely ex5 complete",
      "geely ex5 range",
      "geely ex5 features",
      "geely ex5 right hand drive",
    ],
    readingTimeMins: 4,
    heroAlt: "The rear seats of a Geely EX5 electric SUV",
    related: [
      "geely-ex5-vs-byd-atto-3-evo",
      "geely-ex5-vs-omoda-e5",
      "geely-ex5-vs-byd-sealion-7",
      "checks-before-importing-a-chinese-ev",
    ],
    toc: [
      { id: "short-answer", label: "Which grade to choose" },
      { id: "table", label: "The two grades side by side" },
      { id: "same", label: "What does not change" },
      { id: "british", label: "Britain has four grades, not two" },
      { id: "ask", label: "Two figures to ask for" },
    ],
    faqs: [
      {
        q: "Why does the Geely EX5 Inspire have less range?",
        a: "Geely does not explain it, but the visible differences point to the wheels and the equipment. The Inspire has 19-inch wheels instead of 18-inch and adds an opening glass roof and massage seats. Its WLTP rating is 450 km, against 475 km for the Complete.",
      },
      {
        q: "Does the Geely EX5 Complete have heated seats?",
        a: "Yes. Geely lists power front seats with heating on the Complete, along with the 15.4-inch screen, the surround-view camera and the full set of active safety features. The Inspire adds a six-mode massage function to the front seats. It is not needed to get a heated one.",
      },
      {
        q: "What battery does the Geely EX5 have?",
        a: "It depends on the version. Geely's UK site gives 68.4 kWh for the Ultra grade, and the smaller British grades use a smaller pack. The page for the Complete and the Inspire does not print a capacity at all. If your country taxes electric cars by battery size, ask for it in writing.",
      },
    ],
  }),
  post({
    slug: "jaecoo-j7-shs-grades-explained",
    published: WAVE_TWO,
    title: "Jaecoo J7 SHS Grades Explained",
    h1: "Jaecoo J7 SHS Grades Explained: 2WD or AWD?",
    seoTitle: "Jaecoo J7 SHS Grades: 2WD vs AWD",
    description:
      "Jaecoo J7 SHS grades in right-hand drive: what the AWD's second motor adds, and what it costs in electric range, weight and fuel compared with the 2WD.",
    excerpt:
      "Identical equipment, one extra motor. The AWD gives up a fifth of the electric range to drive its rear wheels.",
    primaryKeyword: "jaecoo j7 shs grades",
    keywords: [
      "jaecoo j7 shs 2wd vs awd",
      "jaecoo j7 shs awd",
      "jaecoo j7 phev electric range",
      "jaecoo 7 shs",
      "jaecoo j7 shs weight",
      "jaecoo j7 right hand drive",
    ],
    readingTimeMins: 4,
    heroAlt: "A Jaecoo J7 SHS plug-in hybrid SUV on a gravel road",
    related: [
      "jaecoo-j7-shs-vs-byd-sealion-6",
      "jaecoo-j7-shs-vs-jaecoo-j8-shs",
      "jaecoo-j5-hybrid-vs-jaecoo-j7-shs",
      "chery-tiggo-7-super-hybrid-vs-jaecoo-j7-shs",
    ],
    toc: [
      { id: "short-answer", label: "Which grade to choose" },
      { id: "table", label: "The two grades side by side" },
      { id: "awd", label: "How this all-wheel drive works" },
      { id: "numbers", label: "The range figures you will see online" },
      { id: "british", label: "British cars offer a bigger battery" },
      { id: "charging", label: "Charging is the same on both" },
    ],
    faqs: [
      {
        q: "What is the electric range of the Jaecoo J7 SHS AWD?",
        a: "Jaecoo's 2027 specification sheet gives 80 km on the NEDC test, against 100 km for the two-wheel-drive car. Both carry the same battery. The AWD uses more energy, 184 Wh for each kilometre instead of 159, because it is heavier and turns a second motor.",
      },
      {
        q: "Why do I see 90, 100 and 106 km for the same Jaecoo J7 SHS?",
        a: "They come from different documents and tests. Jaecoo's 2027 sheet says 100 km NEDC for the 2WD, its web page also lists 106 km NEDC, and the WLTP figure is 90 km. WLTP is the stricter test. Use 90 km when comparing with European figures.",
      },
      {
        q: "Can a Jaecoo J7 SHS tow a trailer?",
        a: "Lightly. The 2027 specification sheet lists 750 kg for an unbraked trailer on both the 2WD and the AWD, with 75 kg of weight on the towball. It gives no braked figure. If towing matters, compare the larger Jaecoo J8 SHS, which is listed at 1,600 kg braked.",
      },
    ],
  }),
  post({
    slug: "omoda-e5-grades-explained",
    published: WAVE_TWO,
    title: "Omoda E5 Grades Explained",
    h1: "Omoda E5 Grades Explained: BX or EX?",
    seoTitle: "Omoda E5 Grades: BX vs EX Compared",
    description:
      "Omoda E5 grades in right-hand drive: the EX adds a heat pump, Sony sound and power seats, and loses the front storage box. See which one to import.",
    excerpt:
      "The most useful difference is not on the brochure cover: only the EX has a heat pump.",
    primaryKeyword: "omoda e5 grades",
    keywords: [
      "omoda e5 bx vs ex",
      "omoda e5 ex",
      "omoda e5 bx",
      "omoda e5 heat pump",
      "omoda e5 range",
      "omoda e5 right hand drive",
    ],
    readingTimeMins: 4,
    heroAlt: "The twin screens on the dashboard of an Omoda E5",
    related: [
      "geely-ex5-vs-omoda-e5",
      "omoda-e5-vs-byd-atto-3-evo",
      "nedc-vs-wltp-range-chinese-cars",
      "checks-before-importing-a-chinese-ev",
    ],
    toc: [
      { id: "short-answer", label: "Which grade to choose" },
      { id: "table", label: "The two grades side by side" },
      { id: "heat-pump", label: "Why the heat pump matters" },
      { id: "ex", label: "What else the EX adds" },
      { id: "british", label: "In Britain both grades have the heat pump" },
      { id: "figures", label: "A mismatch to clear up before you commit" },
    ],
    faqs: [
      {
        q: "Do the Omoda E5 BX and EX have the same range?",
        a: "On paper, yes: both are rated at 430 km WLTP from the same 58.9 kWh battery. In cold weather they may drift apart, because only the EX has a heat pump. It warms the cabin using less battery energy than a simple electric heater does.",
      },
      {
        q: "Does the Omoda E5 have a front boot?",
        a: "The BX has a small storage compartment under the bonnet. The EX does not, because its heat pump takes up that space, according to Omoda's specification sheet. Behind the seats both offer 300 litres up to the cargo cover, or 1,079 litres with the rear seats folded.",
      },
      {
        q: "How long does an Omoda E5 take to charge?",
        a: "Omoda's page gives 28 minutes from 30% to 80% on a DC fast charger. On AC the car accepts 6.6 kW from a normal single-phase supply or 10.3 kW from a three-phase one. Most homes have single-phase power, so plan on an overnight charge from low.",
      },
    ],
  }),
  post({
    slug: "xpeng-g6-grades-explained",
    published: WAVE_TWO,
    title: "Xpeng G6 Grades Explained",
    h1: "Xpeng G6 Grades Explained: Standard Range, Long Range or AWD?",
    seoTitle: "Xpeng G6 Grades: All Three Compared",
    description:
      "Xpeng G6 grades in right-hand drive: Standard Range, Long Range and AWD Performance compared on range, charging, energy use and parking technology.",
    excerpt:
      "The Long Range adds 45 km and the parking technology. All three charge from 10 to 80% in the same 12 minutes.",
    primaryKeyword: "xpeng g6 grades",
    keywords: [
      "xpeng g6 standard range vs long range",
      "xpeng g6 awd performance",
      "xpeng g6 long range",
      "xpeng g6 charging time",
      "xpeng g6 range",
      "xpeng g6 right hand drive",
    ],
    readingTimeMins: 4,
    heroAlt: "An Xpeng G6 electric SUV on the road",
    related: [
      "zeekr-7x-vs-xpeng-g6",
      "xpeng-g6-vs-byd-sealion-7",
      "gbt-vs-ccs2-chinese-ev-charging",
      "best-chinese-electric-suvs-in-right-hand-drive",
    ],
    toc: [
      { id: "short-answer", label: "Which grade to choose" },
      { id: "table", label: "The three grades side by side" },
      { id: "gain", label: "A bigger battery, but not in proportion" },
      { id: "home", label: "Home charging takes longer than the headline" },
      { id: "shared", label: "What every G6 has" },
    ],
    faqs: [
      {
        q: "Which Xpeng G6 has the longest range?",
        a: "The RWD Long Range, at 525 km WLTP on its standard 20-inch wheels. The AWD Performance manages 510 km from the same 80.8 kWh battery. The Standard Range has 68.5 kWh and is rated at 480 km on 18-inch wheels, or 470 km if you choose the 20-inch ones.",
      },
      {
        q: "Do all Xpeng G6 grades charge at the same speed?",
        a: "They take the same time, though not at the same power. Xpeng quotes 10% to 80% in 12 minutes for all three. The larger battery peaks at 451 kW and the smaller at 382 kW. Few public chargers reach either figure, so real stops will usually be longer.",
      },
      {
        q: "Does the Xpeng G6 Standard Range have automatic parking?",
        a: "It is not on Xpeng's list for that grade. The surround video, automatic parking and automatic exit from a space are listed for the Long Range and the AWD Performance. The Standard Range keeps adaptive cruise, lane centring, automatic emergency braking and blind-spot detection.",
      },
    ],
  }),
  post({
    slug: "zeekr-7x-grades-explained",
    published: WAVE_TWO,
    title: "Zeekr 7X Grades Explained",
    h1: "Zeekr 7X Grades Explained: RWD, Long Range or Performance?",
    seoTitle: "Zeekr 7X Grades: All Three Compared",
    description:
      "Zeekr 7X grades in right-hand drive: RWD, Long Range RWD and Performance AWD compared on battery type, range, charging, seats and air suspension.",
    excerpt:
      "The entry car has a different battery chemistry and charges fastest. The Long Range adds 135 km and the better cabin.",
    primaryKeyword: "zeekr 7x grades",
    keywords: [
      "zeekr 7x long range vs performance",
      "zeekr 7x rwd",
      "zeekr 7x performance awd",
      "zeekr 7x long range rwd",
      "zeekr 7x battery",
      "zeekr 7x right hand drive",
    ],
    readingTimeMins: 4,
    heroAlt: "The right-hand-drive dashboard of a Zeekr 7X",
    related: [
      "zeekr-7x-vs-byd-sealion-7",
      "zeekr-7x-vs-xpeng-g6",
      "best-chinese-electric-suvs-in-right-hand-drive",
      "nedc-vs-wltp-range-chinese-cars",
    ],
    toc: [
      { id: "short-answer", label: "Which grade to choose" },
      { id: "table", label: "The three grades side by side" },
      { id: "chemistry", label: "LFP or NCM: what it means for you" },
      { id: "comfort", label: "Where the comfort steps are" },
      { id: "british", label: "The European names for the same three cars" },
      { id: "dates", label: "Check the model year" },
    ],
    faqs: [
      {
        q: "Which Zeekr 7X has air suspension?",
        a: "The Performance AWD only. It also has continuously controlled damping, 21-inch forged wheels, automatic doors and Nappa leather. The RWD and the Long Range RWD do without air suspension and ride on 19-inch wheels, with double wishbones in front and a multi-link rear.",
      },
      {
        q: "Why does the entry Zeekr 7X use a different battery?",
        a: "It has a 75 kWh LFP battery, while the other two have 100 kWh NCM ones. LFP holds less energy for its weight, but here it accepts the highest charging rate, 450 kW against 420 kW. NCM stores more in a similar space, which is where the Long Range finds its distance.",
      },
      {
        q: "Why do Zeekr 7X range figures differ between sources?",
        a: "Zeekr has published two sets. Its brochure, dated August 2025, gives 480, 615 and 543 km as WLTP targets. Its website now also shows 482, 627 and 544 km, with slightly quicker acceleration. Ask which model year a car belongs to, and use the figures for that one.",
      },
    ],
  }),
  post({
    slug: "geely-ex5-vs-omoda-e5",
    published: WAVE_TWO,
    title: "Geely EX5 vs Omoda E5",
    h1: "Geely EX5 vs Omoda E5: Two Compact Electric SUVs Compared",
    seoTitle: "Geely EX5 vs Omoda E5 (RHD Compared)",
    description:
      "Geely EX5 vs Omoda E5 in right-hand drive: range, charging, acceleration and equipment compared, including which one publishes its battery size.",
    excerpt:
      "The Geely goes a little further. The Omoda tells you what is inside it.",
    primaryKeyword: "geely ex5 vs omoda e5",
    keywords: [
      "omoda e5 vs geely ex5",
      "geely ex5 range",
      "omoda e5 range",
      "compact chinese electric suv",
      "omoda e5 rhd",
      "geely ex5 rhd",
    ],
    readingTimeMins: 4,
    heroAlt: "A Geely EX5 electric SUV, side view on a plain background",
    related: [
      "geely-ex5-grades-explained",
      "omoda-e5-grades-explained",
      "omoda-e5-vs-byd-atto-3-evo",
      "geely-ex5-vs-byd-atto-3-evo",
    ],
    toc: [
      { id: "short-answer", label: "The verdict" },
      { id: "table", label: "Side by side" },
      { id: "missing", label: "Why the missing figures matter" },
      { id: "who", label: "Which one suits you" },
    ],
    faqs: [
      {
        q: "Which goes further, the Geely EX5 or the Omoda E5?",
        a: "The Geely EX5, on either grade. The Complete is rated at 475 km WLTP and the Inspire at 450 km, against 430 km for both versions of the Omoda E5. The largest gap is 45 km, which is noticeable on a long trip but not in daily town use.",
      },
      {
        q: "Which charges faster, the Geely EX5 or the Omoda E5?",
        a: "The Geely, by the makers' own claims. It lists 30% to 80% in about 20 minutes on DC, while Omoda gives 28 minutes for the same part of the battery. Both need a suitable public charger to manage it. At home, charging overnight fills either one.",
      },
      {
        q: "Which has a heat pump?",
        a: "The Omoda E5 EX has one and the BX does not, while in Britain Omoda fits it to both grades of E5. The Geely pages we read do not mention a heat pump on any EX5. If you live somewhere cold, have it confirmed in writing before you choose.",
      },
    ],
  }),
  post({
    slug: "omoda-e5-vs-byd-atto-3-evo",
    published: WAVE_TWO,
    title: "Omoda E5 vs BYD Atto 3 EVO",
    h1: "Omoda E5 vs BYD Atto 3 EVO: Which Small Electric SUV?",
    seoTitle: "Omoda E5 vs BYD Atto 3 EVO (RHD Compared)",
    description:
      "Omoda E5 vs BYD Atto 3 EVO in right-hand drive: battery, WLTP range, power, boot space and charging compared for both versions of each car.",
    excerpt:
      "Against the entry BYD, the Omoda is a near match. Against the Premium, it is outgunned on everything but simplicity.",
    primaryKeyword: "omoda e5 vs byd atto 3 evo",
    keywords: [
      "omoda e5 vs byd atto 3",
      "byd atto 3 evo vs omoda e5",
      "omoda e5 range",
      "byd atto 3 evo premium",
      "small chinese electric suv",
      "omoda e5 rhd",
    ],
    readingTimeMins: 4,
    heroAlt: "An Omoda E5 electric SUV, rear three-quarter view",
    related: [
      "omoda-e5-grades-explained",
      "byd-atto-3-evo-grades-explained",
      "geely-ex5-vs-omoda-e5",
      "geely-ex5-vs-byd-atto-3-evo",
    ],
    toc: [
      { id: "short-answer", label: "The verdict" },
      { id: "table", label: "Side by side" },
      { id: "boot", label: "Boot space is the clearest difference" },
      { id: "equipment", label: "Where the Omoda answers back" },
      { id: "who", label: "Which one suits you" },
    ],
    faqs: [
      {
        q: "Is the Omoda E5 smaller than the BYD Atto 3 EVO?",
        a: "Slightly. The Omoda is 4,424 mm long on a 2,610 mm wheelbase and the BYD is 4,455 mm on 2,720 mm. The outside difference is small. The BYD's longer wheelbase usually helps rear legroom, and its boot is clearly bigger at 434 litres or more.",
      },
      {
        q: "Which has more range, the Omoda E5 or the Atto 3 EVO?",
        a: "It depends on the BYD version. The Omoda E5 is rated at 430 km WLTP, just ahead of the Atto 3 EVO Dynamic at 420 km. The Atto 3 EVO Premium, with a larger 74.88 kWh battery, goes up to 510 km and beats both comfortably.",
      },
      {
        q: "Are both cars front-wheel drive?",
        a: "Not all of them. The Omoda E5 is front-wheel drive in both grades, and so is the Atto 3 EVO Dynamic. The Atto 3 EVO Premium drives the rear wheels instead. For all-wheel drive you need the British Atto 3 EVO Excellence, which adds a second motor.",
      },
    ],
  }),
  post({
    slug: "geely-ex5-vs-byd-sealion-7",
    published: WAVE_TWO,
    title: "Geely EX5 vs BYD Sealion 7",
    h1: "Geely EX5 vs BYD Sealion 7: Is the Bigger Car Better?",
    seoTitle: "Geely EX5 vs BYD Sealion 7 (RHD Compared)",
    description:
      "Geely EX5 vs BYD Sealion 7 in right-hand drive: near-equal range, very different performance and size. See what the larger BYD really adds.",
    excerpt:
      "The BYD is larger, stronger and has the higher charging rate, yet it goes only 7 km further.",
    primaryKeyword: "geely ex5 vs byd sealion 7",
    keywords: [
      "byd sealion 7 vs geely ex5",
      "geely ex5 range",
      "byd sealion 7 range",
      "chinese electric suv comparison",
      "geely ex5 rhd",
      "byd sealion 7 rhd",
    ],
    readingTimeMins: 4,
    heroAlt: "A Geely EX5 electric SUV being driven",
    related: [
      "geely-ex5-grades-explained",
      "byd-sealion-7-grades-explained",
      "geely-ex5-vs-byd-atto-3-evo",
      "best-chinese-electric-suvs-in-right-hand-drive",
    ],
    toc: [
      { id: "short-answer", label: "The verdict" },
      { id: "table", label: "Side by side" },
      { id: "efficiency", label: "Two routes to the same range" },
      { id: "who", label: "Which one suits you" },
    ],
    faqs: [
      {
        q: "Does the BYD Sealion 7 go further than the Geely EX5?",
        a: "Barely, in the grades compared here. The Sealion 7 Premium is rated at 482 km WLTP and the EX5 Complete at 475 km. The Sealion 7 Performance manages 456 km. Only the British Sealion 7 Excellence, with a larger battery, goes clearly further, at about 502 km.",
      },
      {
        q: "Is the Geely EX5 available with all-wheel drive?",
        a: "Not that we can find. None of the grades on the Geely pages we read is listed with a second motor. The BYD Sealion 7 offers it on the Performance grade, with a second motor in front and 390 kW in total.",
      },
      {
        q: "Which has the better charging speed?",
        a: "The BYD has the higher peak, 150 kW against 100 kW on DC. The Geely's claim is still respectable: 30% to 80% in about 20 minutes. Both take 11 kW on AC. On a 50 kW public charger the two would charge at a similar pace, because the charger is the limit.",
      },
    ],
  }),
  post({
    slug: "chery-tiggo-7-super-hybrid-vs-byd-sealion-6",
    published: WAVE_TWO,
    title: "Chery Tiggo 7 Super Hybrid vs BYD Sealion 6",
    h1: "Chery Tiggo 7 Super Hybrid vs BYD Sealion 6: Which Plug-in Hybrid?",
    seoTitle: "Chery Tiggo 7 Super Hybrid vs BYD Sealion 6",
    description:
      "Chery Tiggo 7 Super Hybrid vs BYD Sealion 6 in right-hand drive: electric range, battery, drivetrain and size compared, grade by grade.",
    excerpt:
      "The Chery matches BYD's entry grade. BYD then offers a bigger battery and all-wheel drive that Chery does not.",
    primaryKeyword: "chery tiggo 7 super hybrid vs byd sealion 6",
    keywords: [
      "byd sealion 6 vs chery tiggo 7",
      "chery tiggo 7 phev",
      "byd sealion 6 phev",
      "chinese phev suv comparison",
      "chery super hybrid vs byd dm-i",
      "plug-in hybrid suv rhd",
    ],
    readingTimeMins: 4,
    heroAlt: "A Chery Tiggo 7 Super Hybrid in turquoise blue",
    related: [
      "chery-tiggo-7-grades-explained",
      "byd-sealion-6-grades-explained",
      "jaecoo-j7-shs-vs-byd-sealion-6",
      "chinese-plug-in-hybrids-in-right-hand-drive",
    ],
    toc: [
      { id: "short-answer", label: "The verdict" },
      { id: "table", label: "Side by side" },
      {
        id: "entry",
        label: "The entry grades are closer than the badges suggest",
      },
      { id: "extended", label: "What BYD's bigger battery is for" },
    ],
    faqs: [
      {
        q: "Which has the longer electric range?",
        a: "The BYD, in its Extended grades. The Sealion 6 Dynamic Extended is rated at 140 km NEDC and the Premium Extended at 128 km, against 93 km for the Tiggo 7 Super Hybrid. The entry Sealion 6 Essential is level with the Chery, at 92 km.",
      },
      {
        q: "Does either car have all-wheel drive?",
        a: "The BYD Sealion 6 Premium Extended does, with a motor on each axle. The other two Sealion 6 grades are front-wheel drive. Chery's specification sheet lists front-wheel drive for every Tiggo 7 Super Hybrid, so the BYD is the only choice here for loose or slippery roads.",
      },
      {
        q: "Which is larger, the Tiggo 7 or the Sealion 6?",
        a: "The BYD. It is 4,775 mm long on a 2,765 mm wheelbase, while the Tiggo 7 Super Hybrid is 4,535 mm on 2,653 mm. That is 240 mm more length to park, and a longer cabin. Both have five seats and a 60-litre fuel tank.",
      },
    ],
  }),
  post({
    slug: "jaecoo-j5-hybrid-vs-jaecoo-j7-shs",
    published: WAVE_TWO,
    title: "Jaecoo J5 Hybrid vs Jaecoo J7 SHS",
    h1: "Jaecoo J5 Hybrid vs Jaecoo J7 SHS: Do You Need the Plug?",
    seoTitle: "Jaecoo J5 Hybrid vs Jaecoo J7 SHS Compared",
    description:
      "Jaecoo J5 Hybrid vs Jaecoo J7 SHS in right-hand drive: one never needs charging, the other can commute on electricity. Which one fits your driving?",
    excerpt:
      "The J7 has ten times the battery. That is only an advantage if you have somewhere to charge it.",
    primaryKeyword: "jaecoo j5 hybrid vs jaecoo j7 shs",
    keywords: [
      "jaecoo j5 vs j7",
      "jaecoo j5 hybrid",
      "jaecoo j7 shs",
      "hybrid or plug-in hybrid",
      "jaecoo hybrid comparison",
      "jaecoo rhd",
    ],
    readingTimeMins: 4,
    heroAlt: "A Jaecoo J5 Hybrid SUV parked on a driveway",
    related: [
      "jaecoo-j7-shs-grades-explained",
      "jaecoo-j7-shs-vs-jaecoo-j8-shs",
      "chery-tiggo-4-hybrid-vs-jaecoo-j5-hybrid",
      "chinese-plug-in-hybrids-in-right-hand-drive",
    ],
    toc: [
      { id: "short-answer", label: "The verdict" },
      { id: "table", label: "Side by side" },
      { id: "fuel", label: "Why the fuel figures cannot be compared" },
      { id: "same-engine", label: "Same engine size, different job" },
    ],
    faqs: [
      {
        q: "Does the Jaecoo J5 Hybrid need charging?",
        a: "No. It is a self-charging hybrid with a 1.83 kWh battery that fills from the engine and from braking. There is no socket. The Jaecoo J7 SHS is a plug-in hybrid with a battery about ten times larger, and it needs regular charging to give you the benefit.",
      },
      {
        q: "Is the Jaecoo J5 quicker than the J7 SHS?",
        a: "Slightly, by the published figures. The J5 Hybrid reaches 100 km/h in 7.9 seconds and the two-wheel-drive J7 SHS in 8.5 seconds. The J7 carries a much heavier battery. We found no acceleration figure for the all-wheel-drive J7, which has a second motor.",
      },
      {
        q: "Which Jaecoo has more boot space?",
        a: "They are close. The specification sheets give 480 litres for the J5 Hybrid and 500 litres for the J7 SHS, the latter measured to the roof. Another right-hand-drive J5 sheet quotes 410 litres to the roof, so ask how the figure was measured if luggage space is critical.",
      },
    ],
  }),
  post({
    slug: "jaecoo-j7-shs-vs-jaecoo-j8-shs",
    published: WAVE_TWO,
    title: "Jaecoo J7 SHS vs Jaecoo J8 SHS",
    h1: "Jaecoo J7 SHS vs Jaecoo J8 SHS: Five Seats or Seven?",
    seoTitle: "Jaecoo J7 SHS vs J8 SHS: Five Seats or Seven?",
    description:
      "Jaecoo J7 SHS vs Jaecoo J8 SHS in right-hand drive: seats, battery, electric range, towing and charging compared for the two plug-in hybrids.",
    excerpt:
      "The J8 adds two seats, nearly twice the battery and a proper towing rating. The J7 is easier to live with.",
    primaryKeyword: "jaecoo j7 shs vs jaecoo j8 shs",
    keywords: [
      "jaecoo j7 vs j8",
      "jaecoo j8 shs 7 seater",
      "jaecoo j8 electric range",
      "jaecoo j8 towing capacity",
      "jaecoo j7 shs",
      "jaecoo plug-in hybrid",
    ],
    readingTimeMins: 4,
    heroAlt: "A blue Jaecoo J8 SHS seven-seat SUV being driven",
    related: [
      "jaecoo-j7-shs-grades-explained",
      "omoda-c9-shs-vs-jaecoo-j8-shs",
      "jaecoo-j5-hybrid-vs-jaecoo-j7-shs",
      "chinese-plug-in-hybrids-in-right-hand-drive",
    ],
    toc: [
      { id: "short-answer", label: "The verdict" },
      { id: "table", label: "Side by side" },
      { id: "third-row", label: "What the third row leaves behind it" },
      { id: "petrol", label: "Check the petrol at your local station" },
      { id: "british", label: "A longer-range J7 is on the way in Britain" },
    ],
    faqs: [
      {
        q: "Is the Jaecoo J8 SHS a real seven-seater?",
        a: "It has seven seats in three rows. With the third row in use, Jaecoo's 2027 specification sheet leaves 200 litres of luggage space measured to the roof. Fold that row and it becomes 738 litres. For seven people with suitcases, plan on a roof box or a trailer.",
      },
      {
        q: "Which has the longer electric range, the J7 or the J8?",
        a: "The J8 SHS. It is rated at 134 km WLTP from a 34 kWh battery, against 90 km WLTP for the two-wheel-drive J7 SHS from 18.4 kWh. On the older NEDC test the figures are 169 km and 100 km. Compare within one test, never across the two.",
      },
      {
        q: "Can the Jaecoo J8 SHS tow a caravan?",
        a: "Its 2027 specification sheet lists 1,600 kg for a braked trailer and 750 kg unbraked, with 75 kg on the towball. That covers a small caravan or a boat. The J7 SHS is listed at 750 kg unbraked only, so towing is one of the clearest reasons to choose the J8.",
      },
    ],
  }),
  post({
    slug: "omoda-c9-shs-vs-byd-sealion-6",
    published: WAVE_TWO,
    title: "Omoda C9 SHS vs BYD Sealion 6",
    h1: "Omoda C9 SHS vs BYD Sealion 6: Two Plug-in Hybrids, Two Priorities",
    seoTitle: "Omoda C9 SHS vs BYD Sealion 6 (RHD Compared)",
    description:
      "Omoda C9 SHS vs BYD Sealion 6 in right-hand drive: identical length, very different battery, charging and drivetrain. See which plug-in suits you.",
    excerpt:
      "Exactly the same length. One is built around performance and fast charging, the other around simple electric commuting.",
    primaryKeyword: "omoda c9 shs vs byd sealion 6",
    keywords: [
      "omoda 9 vs byd sealion 6",
      "omoda c9 phev",
      "byd sealion 6 phev",
      "chinese phev suv",
      "omoda c9 electric range",
      "awd plug-in hybrid suv",
    ],
    readingTimeMins: 4,
    heroAlt: "An Omoda C9 SHS plug-in hybrid SUV seen from the side",
    related: [
      "byd-sealion-6-grades-explained",
      "omoda-c9-shs-vs-jaecoo-j8-shs",
      "chery-tiggo-7-super-hybrid-vs-byd-sealion-6",
      "chinese-plug-in-hybrids-in-right-hand-drive",
    ],
    toc: [
      { id: "short-answer", label: "The verdict" },
      { id: "table", label: "Side by side" },
      {
        id: "charging",
        label: "Fast charging changes how you use a plug-in hybrid",
      },
      { id: "fuel", label: "Petrol grade and tank size" },
    ],
    faqs: [
      {
        q: "Is the Omoda C9 the same size as the BYD Sealion 6?",
        a: "They are the same length, 4,775 mm. The Omoda has a wheelbase of 2,800 mm against 2,765 mm, so its wheels are pushed a little further apart. Its boot figure is larger too, 660 litres measured to the roof against BYD's 425 litres, though the two are probably measured differently.",
      },
      {
        q: "Which one charges faster?",
        a: "The Omoda C9 SHS, clearly. It accepts up to 70 kW on DC and goes from 30% to 80% in about 25 minutes. The BYD Sealion 6 is limited to 18 kW on DC. Both take 6.6 kW on AC, so at home the BYD's smaller battery fills sooner.",
      },
      {
        q: "Is every Omoda C9 SHS all-wheel drive?",
        a: "Yes, in the version we read: it has three electric motors, two in front and one behind. The BYD Sealion 6 offers all-wheel drive only on its Premium Extended grade. The Essential and Dynamic Extended drive the front wheels, which also makes them the simpler cars.",
      },
    ],
  }),
  post({
    slug: "chery-tiggo-4-vs-chery-tiggo-7",
    published: WAVE_TWO,
    title: "Chery Tiggo 4 vs Chery Tiggo 7",
    h1: "Chery Tiggo 4 vs Chery Tiggo 7: What Does the Bigger SUV Add?",
    seoTitle: "Chery Tiggo 4 vs Tiggo 7: Which Size to Import?",
    description:
      "Chery Tiggo 4 vs Chery Tiggo 7 in right-hand drive: same petrol engine, different size, gearbox and hybrid system. See which Chery SUV fits you.",
    excerpt:
      "In petrol form they share an engine, and the bigger car uses less fuel.",
    primaryKeyword: "chery tiggo 4 vs chery tiggo 7",
    keywords: [
      "tiggo 4 vs tiggo 7",
      "chery tiggo 4 or 7",
      "chery tiggo 4 size",
      "chery tiggo 7 size",
      "chery hybrid suv",
      "chery rhd",
    ],
    readingTimeMins: 4,
    heroAlt: "A red Chery Tiggo 4 small SUV on a plain background",
    related: [
      "chery-tiggo-4-grades-explained",
      "chery-tiggo-7-grades-explained",
      "chery-tiggo-4-hybrid-vs-jaecoo-j5-hybrid",
      "chery-tiggo-7-super-hybrid-vs-jaecoo-j7-shs",
    ],
    toc: [
      { id: "short-answer", label: "The verdict" },
      { id: "table", label: "Side by side" },
      { id: "gearbox", label: "Why the bigger petrol car uses less" },
      { id: "hybrid", label: "Two hybrids that suit different homes" },
    ],
    faqs: [
      {
        q: "Do the Tiggo 4 and Tiggo 7 have the same engine?",
        a: "The petrol versions do on paper: a 1.5-litre turbo with 108 kW and 210 Nm in both. The gearboxes differ. The Tiggo 4 uses a CVT and the Tiggo 7 a six-speed dual-clutch. The hybrid versions are different again, and only the Tiggo 7 can be plugged in.",
      },
      {
        q: "Which Chery uses less fuel?",
        a: "Among cars you never plug in, the Tiggo 4 Hybrid, at 5.4 L/100 km combined. The petrol Tiggo 7 is rated at 6.9 and the petrol Tiggo 4 at 7.4. The Tiggo 7 Super Hybrid is listed at 1.4, but that figure counts electric driving and needs regular charging.",
      },
      {
        q: "How much bigger is the Tiggo 7?",
        a: "It is 189 mm longer than the petrol Tiggo 4, at 4,540 mm against 4,351 mm, with a wheelbase 51 mm longer. Both have five seats. It is also 85 kg heavier in petrol form. The Tiggo 4 sheet gives a boot size, but we found none for the Tiggo 7.",
      },
    ],
  }),
  post({
    slug: "byd-sealion-6-vs-byd-sealion-7",
    published: WAVE_TWO,
    title: "BYD Sealion 6 vs BYD Sealion 7",
    h1: "BYD Sealion 6 vs BYD Sealion 7: Plug-in Hybrid or Fully Electric?",
    seoTitle: "BYD Sealion 6 vs Sealion 7: Hybrid or Electric?",
    description:
      "BYD Sealion 6 vs BYD Sealion 7 in right-hand drive: one has a petrol engine, the other does not. Compare range, charging and size before you import.",
    excerpt:
      "The numbers suggest two sizes of one car. They are two different answers to where you will charge.",
    primaryKeyword: "byd sealion 6 vs byd sealion 7",
    keywords: [
      "byd sealion 6 vs 7",
      "difference between byd sealion 6 and 7",
      "byd sealion 6 hybrid",
      "byd sealion 7 electric",
      "byd suv comparison",
      "byd rhd",
    ],
    readingTimeMins: 4,
    heroAlt: "A BYD Sealion 6 plug-in hybrid SUV, front three-quarter view",
    related: [
      "byd-sealion-6-grades-explained",
      "byd-sealion-7-grades-explained",
      "importing-a-byd-in-right-hand-drive",
      "byd-atto-3-evo-vs-byd-sealion-7",
    ],
    toc: [
      { id: "short-answer", label: "The verdict" },
      { id: "table", label: "Side by side" },
      { id: "tax", label: "They may be taxed as different kinds of car" },
      { id: "who", label: "Which one suits you" },
    ],
    faqs: [
      {
        q: "Is the BYD Sealion 7 a newer version of the Sealion 6?",
        a: "No. They are different models sold side by side. The Sealion 6 is a plug-in hybrid with a 1.5-litre petrol engine and a battery of 18.3 or 26.6 kWh. The Sealion 7 is fully electric, with an 82.56 kWh battery and no engine at all.",
      },
      {
        q: "Which is bigger, the Sealion 6 or the Sealion 7?",
        a: "The Sealion 7, by a little. It is 4,830 mm long on a 2,930 mm wheelbase, against 4,775 mm and 2,765 mm. The boots are 500 litres and 425 litres, and the Sealion 7 has a further 58 litres under the bonnet, where the Sealion 6 has its engine.",
      },
      {
        q: "Which BYD is better for long trips?",
        a: "The Sealion 6 if chargers are scarce, because it can refuel at any petrol station. BYD has quoted 1,092 km of combined range for the Essential. The Sealion 7 if your route has fast chargers, since it takes up to 150 kW and needs no petrol.",
      },
    ],
  }),
  post({
    slug: "byd-atto-3-evo-vs-byd-sealion-7",
    published: WAVE_TWO,
    title: "BYD Atto 3 EVO vs BYD Sealion 7",
    h1: "BYD Atto 3 EVO vs BYD Sealion 7: The Smaller One Goes Further",
    seoTitle: "BYD Atto 3 EVO vs BYD Sealion 7 (RHD)",
    description:
      "BYD Atto 3 EVO vs BYD Sealion 7 in right-hand drive: the smaller Atto 3 Premium has more range and faster charging. See what the Sealion 7 adds.",
    excerpt:
      "The compact Atto 3 EVO Premium beats the flagship on range and charging. The Sealion 7 answers with space, comfort and all-wheel drive.",
    primaryKeyword: "byd atto 3 evo vs byd sealion 7",
    keywords: [
      "byd atto 3 vs sealion 7",
      "byd atto 3 evo premium vs sealion 7 premium",
      "byd atto 3 evo range",
      "byd sealion 7 range",
      "byd electric suv",
      "byd rhd",
    ],
    readingTimeMins: 4,
    heroAlt: "A BYD Atto 3 EVO electric SUV seen from the side",
    related: [
      "byd-atto-3-evo-grades-explained",
      "byd-sealion-7-grades-explained",
      "byd-sealion-6-vs-byd-sealion-7",
      "importing-a-byd-in-right-hand-drive",
    ],
    toc: [
      { id: "short-answer", label: "The verdict" },
      { id: "table", label: "Side by side" },
      { id: "weight", label: "Weight explains most of it" },
      { id: "space", label: "What the extra length gives you" },
      { id: "british", label: "British versions narrow the gap" },
    ],
    faqs: [
      {
        q: "Does the Atto 3 EVO really go further than the Sealion 7?",
        a: "The Premium version does. BYD rates it at up to 510 km WLTP from 74.88 kWh. The longest-range Sealion 7, also called Premium, is rated at 482 km from a larger 82.56 kWh battery. The Atto 3 EVO is 345 kg lighter, which goes a long way to explaining it.",
      },
      {
        q: "Which charges faster, the Atto 3 EVO or the Sealion 7?",
        a: "The Atto 3 EVO Premium, which BYD quotes at up to 220 kW on DC thanks to its 800-volt system. The Sealion 7 is quoted at up to 150 kW. On chargers of 150 kW or less the two are closer. We found no DC figure for the Atto 3 EVO Dynamic.",
      },
      {
        q: "Why choose the Sealion 7 at all, then?",
        a: "For space, comfort and traction. It has a wheelbase 210 mm longer, leather-wrapped seats with ventilation, a 12-speaker Dynaudio system and an all-wheel-drive version with 390 kW. If you carry adults in the back or drive on loose surfaces, those count for more than 28 km of range.",
      },
    ],
  }),
  post({
    slug: "best-chinese-electric-suvs-in-right-hand-drive",
    published: WAVE_TWO,
    title: "Best Chinese Electric SUVs in Right-Hand Drive",
    h1: "Best Chinese Electric SUVs in Right-Hand Drive, Ranked by Use",
    seoTitle: "Best Chinese Electric SUVs in Right-Hand Drive",
    description:
      "The best Chinese electric SUV in right-hand drive depends on use. Six models ranked on range, charging, speed and size, with every figure sourced.",
    excerpt:
      "Six cars, five questions, a different winner almost every time. Here is how we ranked them.",
    primaryKeyword: "best chinese electric suv",
    keywords: [
      "best chinese ev rhd",
      "chinese electric suv right hand drive",
      "longest range chinese electric suv",
      "fastest charging chinese ev",
      "chinese electric suv comparison",
      "best chinese electric car to import",
    ],
    readingTimeMins: 4,
    heroAlt: "An Xpeng G6 electric SUV, rear three-quarter view",
    related: [
      "zeekr-7x-grades-explained",
      "xpeng-g6-grades-explained",
      "nedc-vs-wltp-range-chinese-cars",
      "checks-before-importing-a-chinese-ev",
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "method", label: "How we ranked them" },
      { id: "table", label: "Six electric SUVs, longest range first" },
      { id: "distance", label: "Best for distance: Zeekr 7X Long Range" },
      { id: "charging", label: "Best for charging: Zeekr 7X RWD and Xpeng G6" },
      { id: "small", label: "Best smaller car: BYD Atto 3 EVO Premium" },
      { id: "awd", label: "Best with all-wheel drive: Zeekr 7X Performance" },
      {
        id: "simple",
        label: "Best for simple town use: Omoda E5 or Geely EX5",
      },
    ],
    faqs: [
      {
        q: "Which Chinese electric SUV has the longest range in right-hand drive?",
        a: "Of the six we compared, the Zeekr 7X Long Range RWD, with a 615 km WLTP target. The Xpeng G6 Long Range follows at 525 km and the BYD Atto 3 EVO Premium at up to 510 km. These are laboratory figures, so expect less on a motorway or in winter.",
      },
      {
        q: "Which Chinese electric SUV is best for a small parking space?",
        a: "The Omoda E5 is the shortest of those that publish a length, at 4,424 mm, just ahead of the BYD Atto 3 EVO at 4,455 mm. The BYD Sealion 7 is the longest at 4,830 mm. The Geely EX5 sits between them at about 4,615 mm, a figure from the British press.",
      },
      {
        q: "Are Chinese electric SUVs available new in right-hand drive?",
        a: "Yes. Zeekr, Xpeng, BYD, Geely and Omoda all publish right-hand-drive versions of the models compared here. Some are sold officially in the UK and other countries that drive on the left. Check the exact grade, since the best-equipped version is not offered everywhere.",
      },
    ],
  }),
  post({
    slug: "chinese-rhd-car-glossary",
    published: WAVE_TWO,
    title: "Chinese RHD Car Glossary",
    h1: "Chinese RHD Car Glossary: The Terms Explained in Plain English",
    seoTitle: "Chinese RHD Car Glossary: Terms Explained",
    description:
      "Chinese car terms explained: DM-i, SHS, DHT, LFP, NCM, NEDC, CLTC, GB/T, V2L, CNF and more, each in a sentence or two, for right-hand-drive buyers.",
    excerpt:
      "DM-i, SHS, LFP, CLTC, CNF: what the abbreviations on a Chinese car listing mean, and which ones affect your import.",
    primaryKeyword: "chinese car terms",
    keywords: [
      "what does dm-i mean",
      "what does shs mean jaecoo",
      "lfp vs ncm battery",
      "cltc vs wltp",
      "gb/t charging",
      "chinese ev glossary",
    ],
    readingTimeMins: 4,
    heroAlt: "The right-hand-drive dashboard of a Jaecoo J8 SHS",
    related: [
      "nedc-vs-wltp-range-chinese-cars",
      "gbt-vs-ccs2-chinese-ev-charging",
      "is-an-imported-car-new-or-used",
      "chinese-car-brands-that-build-right-hand-drive",
    ],
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "powertrain", label: "Powertrain terms" },
      { id: "battery", label: "Battery and charging terms" },
      { id: "range", label: "Range and fuel tests" },
      { id: "paperwork", label: "Import and paperwork terms" },
    ],
    faqs: [
      {
        q: "What does DM-i mean on a BYD?",
        a: "DM stands for Dual Mode: the car can drive on electricity or with its petrol engine. BYD uses DM-i for versions tuned for low fuel use, such as the Sealion 6, and DMO for off-road models such as the Shark 6. All of them are plug-in hybrids with a charging socket.",
      },
      {
        q: "What does SHS mean on a Jaecoo or Omoda?",
        a: "Super Hybrid System. It is the name both brands use for their plug-in hybrids, which pair a 1.5-litre turbo petrol engine with one or more electric motors. Jaecoo's 2027 sheets also write SHS-P, where the P marks the plug-in version. Chery calls its own system Super Hybrid.",
      },
      {
        q: "Which range figure should I trust, CLTC, NEDC or WLTP?",
        a: "WLTP is the strictest of the three and the closest to daily driving, though still a laboratory figure. NEDC is older and more generous. CLTC is the Chinese domestic test and usually gives the highest number. Compare cars only when their figures come from the same test.",
      },
    ],
  }),
];
