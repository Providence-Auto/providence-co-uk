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
      "NEDC vs WLTP range compared on four Chinese cars using the makers' own figures. WLTP came out 12% to 16% lower, so check the test name before the number.",
    excerpt:
      "The same car can be sold with two range figures. On four versions with both published, WLTP was 12% to 16% lower than NEDC.",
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
      { id: "table", label: "The gap on four versions" },
      { id: "why", label: "Why the two tests disagree" },
      { id: "phev", label: "The extra trap on plug-in hybrids" },
      { id: "compare", label: "How to compare two cars fairly" },
    ],
    faqs: [
      {
        q: "Is WLTP range closer to real driving than NEDC?",
        a: "WLTP is the more demanding test. Kia's comparison gives it an average speed of 46.6 km/h against 34 km/h for NEDC, and a higher top speed. Both are laboratory figures, so motorway speeds, cold weather, heating and a full load can still bring real range below the WLTP number.",
      },
      {
        q: "Can I convert NEDC range to WLTP?",
        a: "Only roughly. On the four car versions compared here, WLTP was between 11.8% and 15.9% lower than NEDC. That is a spread, not a rule. If a maker publishes only an NEDC figure, treat it as optimistic and ask whether a WLTP figure exists for the same grade.",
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
        a: "The Jaecoo J7 SHS in two-wheel drive, at 106 km NEDC against 93 km NEDC for the Tiggo 7 Super Hybrid. On the stricter WLTP test the Jaecoo is rated at 90 km. We found no WLTP figure for the Chery, so compare the two on NEDC only.",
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
        a: "Yes. Its maker lists seven seats and 738 litres of cargo space with the third row folded. Ask to see the space behind the third row when it is in use, because the page we read does not publish that figure and it is the one a large family needs.",
      },
      {
        q: "Which has the longer electric range?",
        a: "They are level on the figures available. The Jaecoo J8 SHS is listed at up to 169 km NEDC and the Omoda C9 SHS at 169 km NEDC. The Omoda also has a WLTP figure of 149 km. We found no WLTP figure for the Jaecoo.",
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
];
