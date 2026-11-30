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
//   • UK Trade Tariff, commodity 8703 80 10 90 (read through the API).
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
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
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
      "Why Chinese cars cost less in Australia: duty-free entry under ChAFTA, GST-free exports and no luxury car tax on an exported car, checked at the ABF and ATO.",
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
      { id: "brands", label: "The brands and their RHD models" },
      { id: "coming", label: "Brands not yet on sale in RHD there" },
      { id: "check", label: "How to check a model is RHD" },
    ],
    faqs: [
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
      "Import a BYD in right-hand drive: the Shark 6, Sealion 7, Sealion 6 and Atto 3 EVO as sold in Australia, their specifications, and how one reaches your port.",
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
    heroAlt: "An Omoda E5 electric SUV in a pale green launch paint, studio shot",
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
      "Chinese plug-in hybrids in right-hand drive: Shark 6, Sealion 6, Jaecoo J7 and J8 SHS and Tiggo 7 Super Hybrid, with each maker's electric range and output.",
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
];
