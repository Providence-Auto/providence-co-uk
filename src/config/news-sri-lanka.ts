// ─────────────────────────────────────────────────────────────────────────────
// Sri Lanka vehicle import rules: the news desk's stories from January 2027.
//
// One event and one sourced fact each, all linked from the pillar guide
// (/blog/sri-lanka-vehicle-import-rules). Sources come from sri-lanka-sources.ts.
// The hero is a figure card drawn by scripts/make-fact-cards.mjs.
// ─────────────────────────────────────────────────────────────────────────────

import { ARTICLE_CTAS } from "@/config/article-ctas";
import type { NewsArticle } from "@/config/news";
import { SL } from "@/config/sri-lanka-sources";

const AUTHOR = "Providence Auto";
const PUBLISHED = "2027-01-01";
const CAPTION = "Graphic: Providence Auto.";

export const SRI_LANKA_NEWS: NewsArticle[] = [
  {
    slug: "sri-lanka-vehicle-excise-duty-january-2027",
    cta: ARTICLE_CTAS.dealer,
    title: "Sri Lanka Adds 10% to Vehicle Excise Duty From 1 January 2027",
    h1: "Sri Lanka adds 10% to vehicle excise duty as the import surcharge ends",
    seoTitle: "Sri Lanka Vehicle Excise Duty Up 10% From January 2027",
    description:
      "Sri Lanka vehicle excise duty rose by 10% on 1 January 2027, the day after the import surcharge ended. What each change is worth, with the tax worked out.",
    excerpt:
      "The surcharge was worth 15% of a car's CIF value. The excise that replaced it is worth about 14.5%.",
    category: "Policy & Tax",
    dateline: "Colombo",
    keywords: [
      "Sri Lanka vehicle excise duty",
      "excise duty on vehicles Sri Lanka 2027",
      "gazette 2521/43",
      "vehicle tax change Sri Lanka January 2027",
      "vehicle import surcharge removed Sri Lanka",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/excise-2027.jpg",
    heroAlt:
      "A figure card reading plus 10%, added to Sri Lanka's excise duty on vehicles",
    heroCaption: CAPTION,
    toc: [
      { id: "what-changed", label: "What changed" },
      { id: "who-pays", label: "Who pays it" },
      { id: "to-check", label: "What to check" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "When did the new excise duty start?",
        a: "On 1 January 2027. The order is Gazette Extraordinary 2521/43, dated 31 December 2026, and it was made under the Excise (Special Provisions) Act No. 13 of 1989. It amends the schedule of vehicle rates that was already in force, so the older rupee rates remain and the 10% is added beside them.",
      },
      {
        q: "Is the 50% surcharge on vehicle imports gone?",
        a: "Yes. The surcharge order, Gazette 2501/88, covered 15 August to 31 December 2026. We found no order extending it, and the Ministry of Finance said it would lapse. It was charged on customs duty and not on the whole price, so it came to 15% of a car's CIF value.",
      },
      {
        q: "Will imported cars be cheaper in 2027?",
        a: "The tax on a car is slightly lower than in December, by about 0.6% of its CIF value on our calculation. That is Rs 28,920 on a Rs 4.8 million hybrid. Showroom prices also depend on the exchange rate, demand and the importer's margin, and importers do not agree on which way they will go.",
      },
      {
        q: "Does the 10% apply to electric cars?",
        a: "Yes. Electric cars pay a rupee rate for each kilowatt of motor power, and the new order adds 10% to those lines as well. An 80kW electric car under one year old still has far less fixed excise than a 1,500cc hybrid, because its rate per unit is much lower.",
      },
    ],
    sources: [
      SL.excise2027,
      SL.surchargeAugust,
      SL.tariff,
      SL.pixampTax,
      SL.onlankaExcise,
    ],
    relatedGuides: [
      "sri-lanka-vehicle-import-rules",
      "sri-lanka-vehicle-import-taxes-explained",
      "sri-lanka-vehicle-import-rules-for-dealers",
    ],
  },
  {
    slug: "sri-lanka-vehicle-customs-duty-30-percent",
    cta: ARTICLE_CTAS.dealer,
    title: "Customs Duty on Vehicles in Sri Lanka Is Still 30%, Not 40%",
    h1: "Customs duty on vehicles in Sri Lanka is still 30%, not 40%",
    seoTitle: "Customs Duty on Vehicles in Sri Lanka Is Still 30%",
    description:
      "Customs duty on vehicles in Sri Lanka did not rise to 40% in January 2027. It is excise duty that went up. How to tell the two apart on your bill.",
    excerpt:
      "Some reports said customs duty had gone to 40%. The gazette changes a different tax.",
    category: "Policy & Tax",
    dateline: "Colombo",
    keywords: [
      "customs duty on vehicles in Sri Lanka",
      "car customs duty Sri Lanka 2027",
      "Sri Lanka import duty 30 percent",
      "vehicle customs duty 40 percent",
      "difference between customs duty and excise duty",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/customs-duty.jpg",
    heroAlt:
      "A figure card reading 30%, not 40%, for customs duty on cars in Sri Lanka",
    heroCaption: CAPTION,
    toc: [
      { id: "the-order", label: "What the order says" },
      { id: "on-the-bill", label: "What you pay" },
      { id: "checking", label: "Check your bill" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "What is the customs duty on a car in Sri Lanka?",
        a: "The general rate is 30% of the CIF value, which is the price of the car plus insurance and freight to the port. It was 20% in 2025 and rose to 30% in 2026. The January 2027 gazette changes excise duty only, so the customs duty rate carries on as before.",
      },
      {
        q: "Why did some reports say 40%?",
        a: "The likeliest reason is that the gazette adds 10% and the customs duty rate is 30%, and the two were added together. They are separate taxes with different bases. The order was made under the Excise (Special Provisions) Act, and that Act does not set the rate of customs duty.",
      },
      {
        q: "What is the difference between customs duty and excise duty?",
        a: "Customs duty is a percentage of the CIF value and is the same for cars of any engine size. Excise duty is mainly a rupee amount for each cc or kilowatt, so it depends on the engine or motor. From January 2027 excise also includes an extra 10% of a set value.",
      },
      {
        q: "Is there still a surcharge on customs duty?",
        a: "No. The 50% surcharge ended on 31 December 2026. While it ran, a car paid its 30% customs duty plus half as much again, which made 45% of the CIF value. A car assessed under the January 2027 rates pays the 30% alone.",
      },
    ],
    sources: [SL.excise2027, SL.tariff, SL.surchargeAugust, SL.adaPrices],
    relatedGuides: [
      "sri-lanka-vehicle-import-taxes-explained",
      "sri-lanka-vehicle-import-rules",
      "importing-a-car-to-sri-lanka",
    ],
  },
  {
    slug: "sri-lanka-vehicle-prices-january-2027",
    cta: ARTICLE_CTAS.dealer,
    title: "Sri Lanka Vehicle Prices in January 2027: Why Importers Disagree",
    h1: "Sri Lanka vehicle prices in January 2027: importers disagree on which way they go",
    seoTitle: "Sri Lanka Vehicle Prices January 2027: Up or Down?",
    description:
      "Sri Lanka vehicle prices in January 2027: one importer sees a Vezel Rs 400,000 cheaper, another expects rises. What the tax arithmetic supports.",
    excerpt:
      "One importer says a Vezel gets cheaper by Rs 400,000. Another says it gets dearer. The tax change is worth about Rs 29,000.",
    category: "Market",
    dateline: "Colombo",
    keywords: [
      "Sri Lanka vehicle prices January 2027",
      "vehicle prices Sri Lanka 2027",
      "Honda Vezel price Sri Lanka 2027",
      "will car prices drop in Sri Lanka",
      "vehicle price increase Sri Lanka",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/prices.jpg",
    heroAlt:
      "A figure card reading Rs 28,920, the tax cut on a Rs 4.8 million hybrid",
    heroCaption: CAPTION,
    toc: [
      { id: "the-claims", label: "What was said" },
      { id: "the-tax", label: "What the tax does" },
      { id: "what-else", label: "What else moves prices" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "Will car prices fall in Sri Lanka in 2027?",
        a: "Tax alone gives little reason for a fall. On our calculation the January change cuts a car's import tax by about 0.6% of its CIF value. Importers quoted this week disagree about prices. The exchange rate, demand and the number of cars in stock are likely to matter more than the tax change.",
      },
      {
        q: "Why do importers say prices will rise if tax went down?",
        a: "They are talking about more than tax. The president of the Vehicle Importers' Association of Lanka said the tax burden was largely unchanged, and linked possible rises to demand recovering. A weaker rupee also makes a replacement car cost more than the one already in the showroom.",
      },
      {
        q: "How much did tax change on a small car?",
        a: "By less than on a large one, because the change follows the CIF value. On a car with a CIF value of Rs 2.5 million the total tax is about Rs 15,000 lower than in December. At Rs 4.8 million the difference is Rs 28,920, on our calculation.",
      },
      {
        q: "Are lorries getting more expensive?",
        a: "The importers' association said lorry prices could rise by Rs 700,000 to Rs 800,000. Goods vehicles of up to five tonnes did get the added 10% excise. Lorries over five tonnes are not in the order we read, so the claim does not follow from the gazette for those vehicles.",
      },
    ],
    sources: [
      SL.newswirePrices,
      SL.asianMirrorPrices,
      SL.adaPrices,
      SL.excise2027,
      SL.economynextRupee,
    ],
    relatedGuides: [
      "sri-lanka-vehicle-import-rules",
      "sri-lanka-vehicle-import-taxes-explained",
      "best-cars-to-import-to-sri-lanka",
    ],
  },
  {
    slug: "sri-lanka-hybrid-excise-duty-1500cc",
    cta: ARTICLE_CTAS.dealer,
    title: "Hybrid Excise Duty in Sri Lanka Jumps Rs 2 Million After 1,500cc",
    h1: "Hybrid excise duty in Sri Lanka jumps by over Rs 2 million after 1,500cc",
    seoTitle: "Hybrid Excise Duty in Sri Lanka: The 1,500cc Line",
    description:
      "Hybrid excise duty in Sri Lanka is Rs 3,450 a cc up to 1,500cc and Rs 4,800 above it. What one extra cc costs on the full import bill in 2027.",
    excerpt:
      "At the same value, a 1,501cc hybrid pays Rs 2.4 million more import tax than a 1,500cc one.",
    category: "Policy & Tax",
    dateline: "Colombo",
    keywords: [
      "hybrid excise duty Sri Lanka",
      "hybrid car tax Sri Lanka 2027",
      "1500cc hybrid import tax Sri Lanka",
      "hybrid vehicle excise rates Sri Lanka",
      "Toyota Aqua tax Sri Lanka",
      "engine capacity tax Sri Lanka",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/hybrid-1500.jpg",
    heroAlt:
      "A figure card reading 1,500 cc, where a hybrid's excise duty steps up",
    heroCaption: CAPTION,
    toc: [
      { id: "the-step", label: "Why it jumps" },
      { id: "what-it-means", label: "What it means" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "What is the excise duty on a 1,500cc hybrid in Sri Lanka?",
        a: "Rs 3,450 for each cc, which is Rs 5,175,000 on a full 1,500cc, plus the 10% added on 1 January 2027. Customs duty, VAT and the social security levy are charged as well. On a CIF value of Rs 5 million the total import tax comes to about Rs 10 million.",
      },
      {
        q: "Is a hybrid taxed less than a petrol car?",
        a: "At the same engine size, usually yes. A 1,500cc petrol car pays Rs 4,450 a cc against Rs 3,450 for a petrol hybrid. The gap narrows or reverses if the hybrid has the larger engine, because a bigger engine moves it into a higher band.",
      },
      {
        q: "Do all the cc get the higher rate?",
        a: "Yes. The rate for the band applies to the whole engine, not only to the part above the line. That is why one extra cc costs so much. A 1,501cc hybrid pays Rs 4,800 on every cc, which comes to Rs 7,204,800 before the added 10%.",
      },
      {
        q: "Which engine size does Customs use?",
        a: "The capacity in the vehicle's documents, not the rounded figure in an advertisement. Most cars sold as 1.5 litre are just under 1,500cc, such as 1,496cc. Check the export certificate for the exact capacity before you agree a price, because the band depends on it.",
      },
    ],
    sources: [SL.excise2027, SL.tariff, SL.pixampTax, SL.mirrorRegistrations],
    relatedGuides: [
      "importing-hybrids-and-evs-to-sri-lanka",
      "sri-lanka-vehicle-import-taxes-explained",
      "best-cars-to-import-to-sri-lanka",
    ],
  },
  {
    slug: "sri-lanka-electric-car-excise-duty-age",
    cta: ARTICLE_CTAS.dealer,
    title: "Electric Car Tax in Sri Lanka Jumps When the Car Turns One",
    h1: "Electric car tax in Sri Lanka jumps when the car turns one",
    seoTitle: "Electric Car Tax in Sri Lanka Jumps After One Year",
    description:
      "Electric car tax in Sri Lanka depends on motor power and age. An 80kW car over one year old pays Rs 1.17 million more than a newer one in 2027.",
    excerpt:
      "The first birthday adds Rs 1.17 million to the import tax on an 80kW electric car.",
    category: "Policy & Tax",
    dateline: "Colombo",
    keywords: [
      "electric car tax Sri Lanka",
      "EV import tax Sri Lanka 2027",
      "electric vehicle excise duty Sri Lanka",
      "kW tax electric car Sri Lanka",
      "used electric car import Sri Lanka",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/ev-first-year.jpg",
    heroAlt:
      "A figure card reading 1 year old, the age at which an electric car's excise rate rises",
    heroCaption: CAPTION,
    toc: [
      { id: "the-bands", label: "The rates" },
      { id: "the-cost", label: "What it costs" },
      { id: "before-you-choose", label: "Before you choose" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "How is an electric car taxed in Sri Lanka?",
        a: "By motor power and age. Excise duty is a rupee amount for each kilowatt, and the rate rises with power and again when the car is more than a year old. From 1 January 2027 another 10% is added. Customs duty at 30%, VAT and the social security levy apply as they do to other cars.",
      },
      {
        q: "Does an electric car pay luxury tax?",
        a: "Only above a CIF value of Rs 6.0 million. The tax is 60% of the amount over that figure, which is a lower rate and a higher threshold than for petrol cars. An electric car valued at Rs 7 million pays Rs 600,000 of luxury tax before VAT.",
      },
      {
        q: "Can I import an electric car over three years old?",
        a: "The schedule has rates for electric cars over three years old, but a car of that age needs an import licence. The Customs tariff guide marks those licences as suspended. In practice a used electric car has to be three years old or less on the date of its bill of lading.",
      },
      {
        q: "Which kW figure should I use?",
        a: "Use the motor power stated in the vehicle's official documents, because that decides the band. It is not the battery size, which is measured in kilowatt-hours. Some cars have a peak and a continuous figure, so ask your clearing agent which one Customs will accept before you agree to a purchase.",
      },
    ],
    sources: [SL.excise2027, SL.tariff, SL.pixampTax, SL.importRegs],
    relatedGuides: [
      "importing-hybrids-and-evs-to-sri-lanka",
      "sri-lanka-vehicle-import-taxes-explained",
      "importing-a-used-ev-from-new-zealand",
    ],
  },
  {
    slug: "sri-lanka-lorry-excise-duty-2027",
    cta: ARTICLE_CTAS.dealer,
    title: "Lorry Import Tax in Sri Lanka: The 10% Stops at Five Tonnes",
    h1: "Lorry import tax in Sri Lanka: the new 10% stops at five tonnes",
    seoTitle: "Lorry Import Tax in Sri Lanka: 10% Up to 5 Tonnes",
    description:
      "Lorry import tax in Sri Lanka rose on 1 January 2027 for vehicles up to five tonnes. Heavier lorries are not in the order. The rates and who pays.",
    excerpt:
      "Small trucks and electric goods vehicles got the added 10%. Lorries over five tonnes are not in the gazette.",
    category: "Policy & Tax",
    dateline: "Colombo",
    keywords: [
      "lorry import tax Sri Lanka",
      "truck excise duty Sri Lanka 2027",
      "commercial vehicle tax Sri Lanka",
      "small truck import Sri Lanka",
      "lorry price Sri Lanka 2027",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/commercial.jpg",
    heroAlt:
      "A figure card reading Lorries too, for goods vehicles of up to five tonnes",
    heroCaption: CAPTION,
    toc: [
      { id: "the-rates", label: "The rates" },
      { id: "the-claim", label: "The price claim" },
      { id: "what-to-do", label: "What to do" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "Did tax go up on lorries in Sri Lanka in 2027?",
        a: "For goods vehicles of up to five tonnes gross weight, excise duty rose by the added 10% on 1 January 2027. Diesel and petrol goods vehicles over five tonnes are not listed in the order. Electric goods vehicles have their own line with no weight limit, and it also got the 10%.",
      },
      {
        q: "How much excise does a small lorry pay?",
        a: "It depends on the body, the load and the age. A small truck with a separate cabin and a load of under 2,000kg pays Rs 724,350 if it is no more than four years old, plus the 10%. With a load of 2,000kg or more the figure is Rs 1,207,250, plus the 10%.",
      },
      {
        q: "How old can an imported lorry be?",
        a: "Goods vehicles of up to five tonnes have a limit of four years, counted from manufacture to the date of the bill of lading. That is a year more than a car gets. The excise schedule also has higher rates for goods vehicles over four years old, but those need an import licence.",
      },
      {
        q: "Did lorries pay the 2026 surcharge?",
        a: "Only if they paid customs duty, because the surcharge was half of that duty. Goods vehicles over five tonnes are free of customs duty in the 2026 tariff, so half of nothing was nothing. They gained nothing when the surcharge ended, and the excise order does not list them either.",
      },
    ],
    sources: [SL.excise2027, SL.tariff, SL.asianMirrorPrices, SL.adaPrices],
    relatedGuides: [
      "sri-lanka-vehicle-import-rules-for-dealers",
      "sri-lanka-vehicle-import-rules",
      "sri-lanka-vehicle-import-taxes-explained",
    ],
  },
  {
    slug: "sri-lanka-vehicle-luxury-tax-threshold",
    cta: ARTICLE_CTAS.dealer,
    title: "Sri Lanka Vehicle Luxury Tax: Same Threshold, Weaker Rupee",
    h1: "Sri Lanka's vehicle luxury tax starts at the same value, and the rupee has fallen",
    seoTitle: "Sri Lanka Vehicle Luxury Tax: The 2027 Thresholds",
    description:
      "Sri Lanka vehicle luxury tax still starts at Rs 5.0 million for petrol cars in 2027. The rupee fell in 2026, so more ordinary cars now cross the line.",
    excerpt:
      "The threshold is in rupees and the car is priced in yen. When the rupee falls, the same car can become a luxury car.",
    category: "Policy & Tax",
    dateline: "Colombo",
    keywords: [
      "Sri Lanka vehicle luxury tax",
      "luxury tax threshold cars Sri Lanka",
      "luxury tax on motor vehicles Sri Lanka 2027",
      "5 million luxury tax car Sri Lanka",
      "hybrid luxury tax Sri Lanka",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/luxury-tax.jpg",
    heroAlt:
      "A figure card reading Rs 5.0 million, the petrol car luxury tax threshold",
    heroCaption: CAPTION,
    toc: [
      { id: "the-lines", label: "The thresholds" },
      { id: "the-drift", label: "How the rupee does it" },
      { id: "what-to-do", label: "What to do" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "What is the luxury tax threshold in Sri Lanka?",
        a: "It depends on the fuel. Petrol and diesel cars cross it at a CIF value of Rs 5.0 million, hybrids at Rs 5.5 million, and electric cars at Rs 6.0 million. The tax is charged only on the part of the value above the threshold, at 60% to 120%.",
      },
      {
        q: "How much is luxury tax on a hybrid?",
        a: "For a petrol hybrid it is 80% of the CIF value above Rs 5.5 million. A hybrid valued at Rs 5.8 million pays 80% of Rs 300,000, which is Rs 240,000. VAT is then charged on top of it. A diesel hybrid pays 90% above the same threshold.",
      },
      {
        q: "Did the January 2027 gazette change luxury tax?",
        a: "No. The order of 31 December 2026 changes excise duty rates. The luxury tax thresholds and percentages we use are those in the Customs tariff guide for 2026, and we found no order that changes them. The November 2026 Budget did not announce a change to vehicle taxes either.",
      },
      {
        q: "Is luxury tax based on the price I paid?",
        a: "It is based on the CIF value that Customs accepts, which includes freight and insurance. For a used car that value is at least 85% of the price of the same model new in the exporting country. A cheap purchase can therefore still cross the threshold.",
      },
    ],
    sources: [SL.tariff, SL.economynextRupee, SL.newswireRupee, SL.excise2027],
    relatedGuides: [
      "sri-lanka-vehicle-import-taxes-explained",
      "sri-lanka-vehicle-import-rules",
      "best-cars-to-import-to-sri-lanka",
    ],
  },
  {
    slug: "sri-lanka-imf-vehicle-surcharge-ends",
    cta: ARTICLE_CTAS.dealer,
    title:
      "Sri Lanka Ends Vehicle Import Surcharge on the Date It Gave the IMF",
    h1: "Sri Lanka ended its vehicle import surcharge on the date it gave the IMF",
    seoTitle: "Sri Lanka Vehicle Import Surcharge Ends, as IMF Told",
    description:
      "The Sri Lanka vehicle import surcharge ended on 31 December 2026, the date promised to the IMF. Excise duty rose the next day and kept most of the money.",
    excerpt:
      "The promise was to end the surcharge by the end of December. It ended, and a tax worth nearly as much began the next day.",
    category: "Policy & Tax",
    dateline: "Colombo",
    keywords: [
      "Sri Lanka vehicle import surcharge",
      "50% surcharge vehicles Sri Lanka ends",
      "IMF Sri Lanka vehicle tax",
      "vehicle import surcharge December 2026",
      "Sri Lanka IMF programme vehicle imports",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/imf.jpg",
    heroAlt:
      "A figure card reading 31 December, the date given to the IMF for ending the surcharge",
    heroCaption: CAPTION,
    toc: [
      { id: "the-promise", label: "The commitment" },
      { id: "the-swap", label: "What replaced it" },
      { id: "what-it-means", label: "What it means" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "Why did Sri Lanka end the vehicle surcharge?",
        a: "The order had an end date of 31 December 2026, and the government had told the International Monetary Fund in writing that it would end by then. Both point the same way. The increase in excise duty on 1 January 2027 then replaced nearly all of what the surcharge took from each car.",
      },
      {
        q: "How long did the surcharge last?",
        a: "An order in May 2026 introduced the 50% surcharge, and a second order ran it from 15 August to 31 December 2026. An earlier surcharge had applied from February 2025. The start dates and exemptions differed between orders, so a car's treatment depended on its letter of credit and shipping dates.",
      },
      {
        q: "Can the surcharge come back?",
        a: "It can, in the sense that the law still allows it. The surcharge was made by gazette under section 10A of the Customs Ordinance, and a new order could be made the same way. We have seen no sign of one. Nobody should plan a purchase on a guess in either direction.",
      },
      {
        q: "Does the IMF set Sri Lanka's vehicle taxes?",
        a: "No. The government sets them by gazette and by Act. The programme with the IMF includes commitments on revenue and on removing measures that restrict payments and trade. Those commitments influence the timing and shape of tax changes, and the letter of intent is where they are written down.",
      },
    ],
    sources: [
      SL.economynextImf,
      SL.surchargeAugust,
      SL.excise2027,
      SL.surchargeMay,
    ],
    relatedGuides: [
      "sri-lanka-vehicle-import-rules",
      "sri-lanka-vehicle-import-taxes-explained",
      "sri-lanka-vehicle-import-rules-for-dealers",
    ],
  },
  {
    slug: "sri-lanka-budget-2027-vehicles",
    cta: ARTICLE_CTAS.dealer,
    title:
      "Sri Lanka Budget 2027 and Vehicles: No Tax Change, More for the DMT",
    h1: "Sri Lanka's Budget 2027 left vehicle tax alone and funded registration instead",
    seoTitle: "Sri Lanka Budget 2027 Vehicles: What It Changed",
    description:
      "Sri Lanka Budget 2027 and vehicles: no import tax change in the speech, but Rs 700 million to put registration online. What it means for importers.",
    excerpt:
      "The speech of 12 November had no vehicle tax change. The change came by gazette seven weeks later.",
    category: "Policy & Tax",
    dateline: "Colombo",
    keywords: [
      "Sri Lanka budget 2027 vehicles",
      "budget 2027 vehicle tax Sri Lanka",
      "digital vehicle registration Sri Lanka",
      "DMT budget 2027",
      "EV allowance government officers Sri Lanka",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/budget.jpg",
    heroAlt:
      "A figure card reading No change, for vehicle import tax in Budget 2027",
    heroCaption: CAPTION,
    toc: [
      { id: "the-money", label: "What was announced" },
      { id: "the-lesson", label: "What it tells importers" },
      { id: "registration", label: "Registration" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "Did Budget 2027 change vehicle import tax?",
        a: "No change to vehicle import tax was announced in the speech on 12 November 2026, going by the live coverage and two tax firms' summaries. The excise increase that took effect on 1 January 2027 came by gazette on 31 December. Vehicle taxes in Sri Lanka are often changed between budgets.",
      },
      {
        q: "What did the Budget give the motor traffic department?",
        a: "Rs 700 million for digital registration and transfer of vehicles, Rs 600 million for the department's Werahera office, and Rs 1,500 million for a driver demerit and enforcement system. These are allocations. We have not seen a date for when registration will move online.",
      },
      {
        q: "Will I be able to register a vehicle online in 2027?",
        a: "The Budget set aside money for it, but that is not a launch date. For now the Department of Motor Traffic registers cars at its head office in Narahenpita, in person and with original documents. Plan the 90-day registration deadline around the present process.",
      },
      {
        q: "Is there an EV incentive in the Budget?",
        a: "There is one for government officers who use their own vehicles. Their allowance rises from Rs 50,000 to Rs 100,000 a month, and by 150% for electric vehicles from July 2027, according to the tax firms' summaries. It is not a discount on import tax for the general public.",
      },
    ],
    sources: [SL.adaBudget, SL.waltexBudget, SL.teplBudget, SL.excise2027],
    relatedGuides: [
      "sri-lanka-vehicle-import-rules",
      "sri-lanka-car-import-documents-explained",
      "importing-hybrids-and-evs-to-sri-lanka",
    ],
  },
  {
    slug: "sri-lanka-vehicle-excise-revenue-2026",
    cta: ARTICLE_CTAS.dealer,
    title: "Vehicle Tax Revenue in Sri Lanka Hit Rs 411 Billion in Ten Months",
    h1: "Vehicle tax revenue in Sri Lanka reached Rs 411 billion in ten months of 2026",
    seoTitle: "Vehicle Tax Revenue in Sri Lanka: Rs 411bn in 2026",
    description:
      "Vehicle tax revenue in Sri Lanka: excise duty on vehicles raised Rs 411.1 billion from January to October 2026, up 18%. Why that matters to buyers.",
    excerpt:
      "Vehicles brought in 60% of the excise duty Customs collected. A tax that size is hard to cut.",
    category: "Market",
    dateline: "Colombo",
    keywords: [
      "vehicle tax revenue Sri Lanka",
      "vehicle excise duty revenue 2026",
      "Sri Lanka Customs revenue vehicles",
      "Rs 411 billion vehicle excise",
      "government income from vehicle imports Sri Lanka",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/revenue.jpg",
    heroAlt:
      "A figure card reading Rs 411.1 billion, excise duty collected on vehicles",
    heroCaption: CAPTION,
    toc: [
      { id: "the-numbers", label: "The figures" },
      { id: "the-slowdown", label: "The slowdown" },
      { id: "why-it-matters", label: "Why it matters to buyers" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "How much did Sri Lanka earn from vehicle tax in 2026?",
        a: "Excise duty on vehicles came to Rs 411.1 billion in the ten months to October 2026, according to the Ministry of Finance. That was Rs 61.6 billion more than in the same months of 2025. It does not include customs duty, luxury tax, VAT or the social security levy on the same vehicles.",
      },
      {
        q: "What share of excise duty comes from vehicles?",
        a: "About 60% of the excise duty collected by Sri Lanka Customs in the ten months came from vehicles, on the ministry's figures. Customs also collects excise on other goods, such as fuel. Domestic excise on alcohol is collected by a different department and is outside that share.",
      },
      {
        q: "Will Sri Lanka cut vehicle taxes?",
        a: "We do not forecast tax changes. The figures show how much the government would give up. On 1 January 2027 it let a surcharge end and added to excise duty on the same day, and the two are worth nearly the same on each car. That kept the income from each vehicle almost level.",
      },
      {
        q: "Does more revenue mean more cars were imported?",
        a: "Partly. Spending on vehicle imports was up 24.3% in the first eleven months of 2026, by the Central Bank's count, while excise duty was up 18% in ten months. Excise depends on engine size, motor power and age as well as on the number of cars, so the two do not move together.",
      },
    ],
    sources: [
      SL.adaRevenue,
      SL.ftRevenue,
      SL.mirrorRevenue,
      SL.externalSector,
      SL.excise2027,
    ],
    relatedGuides: [
      "sri-lanka-vehicle-import-rules",
      "sri-lanka-vehicle-import-taxes-explained",
      "sri-lanka-vehicle-import-rules-for-dealers",
    ],
  },
  {
    slug: "sri-lanka-vehicle-inspection-agencies-2027",
    cta: ARTICLE_CTAS.dealer,
    title: "Sri Lanka Approves Five More Vehicle Inspection Agencies",
    h1: "Sri Lanka approves five more agencies to inspect used vehicles before shipping",
    seoTitle: "Sri Lanka Vehicle Inspection Agencies: 5 More Approved",
    description:
      "Sri Lanka vehicle inspection agencies: five more were approved for six months from 1 January 2027. Who they are, and the countries each one covers.",
    excerpt:
      "The new list makes it easier to ship a used car from outside Japan. Each agency is approved only for named countries.",
    category: "Policy & Tax",
    dateline: "Colombo",
    keywords: [
      "Sri Lanka vehicle inspection agencies",
      "pre-shipment inspection Sri Lanka used vehicles",
      "JEVIC Sri Lanka",
      "Intertek vehicle inspection Sri Lanka",
      "inspection certificate used car Sri Lanka",
      "EAA inspection Sri Lanka",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/inspection.jpg",
    heroAlt:
      "A figure card reading 5 agencies, newly approved to inspect used vehicles",
    heroCaption: CAPTION,
    toc: [
      { id: "the-list", label: "The five agencies" },
      { id: "why-it-helps", label: "Who it helps" },
      { id: "the-risk", label: "If it goes wrong" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "Which agencies can inspect vehicles for Sri Lanka?",
        a: "Five were added from 1 January 2027: Intertek International, Quality Inspection Services Inc. Japan, EAA Company, JEVIC and Automotive Technical Service Europe. They join those approved earlier. Each is approved for a list of countries, so check the notice for the country your car is leaving.",
      },
      {
        q: "Does a brand-new car need an inspection?",
        a: "The notice is about used vehicles. A brand-new car has other papers, such as the manufacturer's certificate. If a car has been registered abroad, even for a few days, treat it as used and ask your clearing agent what it needs before it ships.",
      },
      {
        q: "How long does the approval last?",
        a: "Six months from 1 January 2027 in the first instance. The notice also says an approval can be revoked. If your car will ship after June 2027, check that the agency is still on the list before you book the inspection.",
      },
      {
        q: "Is the inspection certificate a guarantee?",
        a: "No. It shows that the vehicle met the import requirements when it was inspected. The department says importers can take legal action against an agency over a misleading certificate. It is sensible to have the car's general condition checked separately, before you pay for it.",
      },
    ],
    sources: [
      SL.inspectionNotice,
      SL.newswireInspection,
      SL.ftInspection,
      SL.importRegs,
    ],
    relatedGuides: [
      "pre-shipment-inspection-for-used-cars",
      "sri-lanka-vehicle-import-rules",
      "sri-lanka-car-import-documents-explained",
    ],
  },
  {
    slug: "sri-lanka-used-vehicle-valuation-85-percent",
    cta: ARTICLE_CTAS.dealer,
    title: "Used Car Valuation in Sri Lanka: The 85% Rule Under Dispute",
    h1: "Used car valuation in Sri Lanka: why the 85% rule is being fought over",
    seoTitle: "Used Car Valuation in Sri Lanka: The 85% Rule",
    description:
      "Used car valuation in Sri Lanka starts at 85% of the new price abroad. New-car dealers and, by one report, the US want it changed. What it would cost.",
    excerpt:
      "New-car agents say the 15% allowance costs the state billions. Ending it would add about Rs 763,000 to one hybrid.",
    category: "Policy & Tax",
    dateline: "Colombo",
    keywords: [
      "used car valuation Sri Lanka",
      "85% rule vehicle valuation Sri Lanka",
      "Customs value of used vehicles Sri Lanka",
      "gazette 1971/10",
      "CMTA reconditioned vehicle valuation",
      "WTO Sri Lanka vehicle valuation",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/valuation-85.jpg",
    heroAlt:
      "A figure card reading 85%, the floor Customs uses to value a used car",
    heroCaption: CAPTION,
    toc: [
      { id: "the-rule", label: "How it works" },
      { id: "the-sides", label: "The dispute" },
      { id: "the-cost", label: "What it would cost" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "How does Sri Lanka value a used imported car?",
        a: "By a 2016 rule, at no less than 85% of the price of the same model new in the country it comes from, leaving out that country's local taxes. If the price you paid is higher, the higher figure is used. Import tax is then worked out on that value with freight and insurance added.",
      },
      {
        q: "Who wants the 85% rule changed?",
        a: "The Ceylon Motor Traders' Association, whose members are agents for new vehicles, says the 15% allowance costs the state revenue. The Sunday Times also reported in July 2026 that the United States had complained at the World Trade Organisation. We found no second source for that complaint.",
      },
      {
        q: "Has the rule been changed for 2027?",
        a: "No. We found no gazette changing it as of 1 January 2027, and the excise order of 31 December 2026 does not deal with it. Importers should use the 85% figure for now, and check again before opening a letter of credit for a car that will arrive later in the year.",
      },
      {
        q: "Can I use the auction price as the value?",
        a: "Only if it is higher than the 85% figure. Used cars often sell at auction for less than that, and then Customs works from the floor. Before bidding, find the price of the same grade new, take off local tax, and multiply by 0.85 to see what will be taxed.",
      },
    ],
    sources: [SL.lnwCmta, SL.sundayTimesWto, SL.pixampValue, SL.tariff],
    relatedGuides: [
      "sri-lanka-vehicle-import-taxes-explained",
      "sri-lanka-vehicle-import-rules-for-dealers",
      "sri-lanka-vehicle-import-rules",
    ],
  },
  {
    slug: "sri-lanka-tyre-import-standards-2027",
    cta: ARTICLE_CTAS.dealer,
    title: "Imported Car Tyres in Sri Lanka Must Now Meet SLS 1212",
    h1: "Imported car tyres in Sri Lanka must now meet the SLS 1212 standard",
    seoTitle: "Imported Car Tyres in Sri Lanka Now Need SLS 1212",
    description:
      "Imported car tyres in Sri Lanka must meet SLS 1212 if they land on or after 1 January 2027. What the gazette covers, and the row over local supply.",
    excerpt:
      "The rule counts from the day the tyres land, not the day they were ordered.",
    category: "Policy & Tax",
    dateline: "Colombo",
    keywords: [
      "imported car tyres Sri Lanka",
      "SLS 1212",
      "tyre import standard Sri Lanka 2027",
      "three-wheeler tyre standard SLS 1347",
      "gazette 2508/27",
      "tyre prices Sri Lanka",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/tyres.jpg",
    heroAlt:
      "A figure card reading SLS 1212, the standard for imported car tyres",
    heroCaption: CAPTION,
    toc: [
      { id: "what-it-covers", label: "What it covers" },
      { id: "the-row", label: "The row over supply" },
      { id: "for-importers", label: "For vehicle importers" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "Does the tyre rule apply to tyres fitted to an imported car?",
        a: "The gazette lists tyres by their own tariff code, which is used when tyres are imported as goods. A car is declared under its own code. We found nothing in the reports that extends the rule to tyres already fitted to a car. Ask your clearing agent about loose spares packed inside one.",
      },
      {
        q: "Which tyres need SLS 1212?",
        a: "Passenger car tyres under tariff code 4011.10.90. Pneumatic tyres for three-wheelers, under 4011.90.10, need a different standard, SLS 1347. Both were added to a list of goods that already had to meet Sri Lankan standards. Lorry and motorcycle tyres are not among the two lines added by this gazette.",
      },
      {
        q: "When did the tyre standard start?",
        a: "It applies to goods arriving at any port or airport in Sri Lanka on or after 1 January 2027. The gazette is dated 1 October 2026, so importers had three months of notice. Tyres ordered before October still have to meet the standard if they landed after the start date.",
      },
      {
        q: "Will tyres become more expensive?",
        a: "No official estimate has been published that we could find. Testing and certification add a cost, and fewer suppliers may qualify at first. Members of a parliamentary committee raised the same worry in November 2026. Ask tyre shops for a quote before assuming a rise, as older stock is not affected.",
      },
    ],
    sources: [SL.newswireTyres, SL.economynextTyres, SL.inspectionNotice],
    relatedGuides: [
      "sri-lanka-vehicle-import-rules",
      "sri-lanka-vehicle-import-rules-for-dealers",
      "sri-lanka-car-import-documents-explained",
    ],
  },
  {
    slug: "sri-lanka-battery-import-levy-2027",
    cta: ARTICLE_CTAS.dealer,
    title: "Sri Lanka Battery Import Levy Cut Does Not Cover Every Car Battery",
    h1: "Sri Lanka's battery import levy cut does not cover every car battery",
    seoTitle: "Sri Lanka Battery Import Levy: What Was Exempted",
    description:
      "The Sri Lanka battery import levy was lifted on two battery types from 1 January 2027. It is the ports levy, not customs duty, and is aimed at solar.",
    excerpt:
      "Early reports said customs duty was gone on all vehicle batteries. The gazette is narrower than that.",
    category: "Policy & Tax",
    dateline: "Colombo",
    keywords: [
      "Sri Lanka battery import levy",
      "PAL exemption batteries Sri Lanka",
      "lithium ion battery import Sri Lanka 2027",
      "gazette 2520/27",
      "hybrid battery import tax Sri Lanka",
      "vehicle battery duty Sri Lanka",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/battery.jpg",
    heroAlt:
      "A figure card reading HS 8507.60.90, a lithium-ion battery tariff code",
    heroCaption: CAPTION,
    toc: [
      { id: "what-was-cut", label: "What was cut" },
      { id: "the-mix-up", label: "The mix-up" },
      { id: "for-owners", label: "For car owners" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "Is there still tax on car batteries in Sri Lanka?",
        a: "Yes. The change removes one charge, the ports and airports levy, from two battery lines. Customs duty and other import taxes were not part of the order. Ordinary starter batteries have a separate tariff heading, 8507.10, which is not one of the two lines exempted.",
      },
      {
        q: "Will a hybrid battery be cheaper to replace?",
        a: "It may be, if Customs classifies it under one of the exempted lines. The lithium-ion line, 8507.60.90, is for other lithium-ion batteries. Many older hybrids use nickel-metal hydride packs, which fall elsewhere. Ask the parts importer which code was used, because the answer decides whether the levy applied.",
      },
      {
        q: "What is the ports and airports levy?",
        a: "A charge on imported goods under Act No. 18 of 2011, known as PAL. It was 10% on these batteries, going by coverage of the Budget. It is separate from customs duty. Imported cars are exempt from it already, so this change does not alter the tax on a complete vehicle.",
      },
      {
        q: "Why were these batteries exempted?",
        a: "For solar power. The 2027 Budget proposed removing the levy on batteries used to store solar energy, and the gazette of 24 December carried it out along with newsprint. Reports that tied the move to vehicles came first, and at least one publisher corrected its story on 28 December.",
      },
    ],
    sources: [
      SL.ftBattery,
      SL.onlankaBattery,
      SL.newspapersBattery,
      SL.adaBudget,
    ],
    relatedGuides: [
      "importing-hybrids-and-evs-to-sri-lanka",
      "sri-lanka-vehicle-import-rules",
      "sri-lanka-vehicle-import-taxes-explained",
    ],
  },
  {
    slug: "sri-lanka-customs-exchange-rate-vehicles",
    cta: ARTICLE_CTAS.dealer,
    title: "Sri Lanka Customs Exchange Rate: What a 5% Yen Move Costs",
    h1: "The Sri Lanka Customs exchange rate, and what a 5% move in the yen costs you",
    seoTitle: "Sri Lanka Customs Exchange Rate and Your Car Tax",
    description:
      "The Sri Lanka Customs exchange rate was Rs 2.0893 to the yen for the week of 28 December. What it does to import tax, and why your bank rate differs.",
    excerpt:
      "Customs sets its own rate each week. A 5% rise in the yen adds Rs 442,000 to one hybrid, and part of that is tax.",
    category: "Market",
    dateline: "Colombo",
    keywords: [
      "Sri Lanka Customs exchange rate",
      "Customs exchange rate yen Sri Lanka",
      "yen to rupee car import",
      "Customs rate of exchange vehicles",
      "rupee depreciation car prices Sri Lanka",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/exchange-rate.jpg",
    heroAlt:
      "A figure card reading 2.0893, rupees to the yen in the Customs rate",
    heroCaption: CAPTION,
    toc: [
      { id: "the-rates", label: "This week's rates" },
      { id: "five-percent", label: "What 5% does" },
      { id: "what-it-means", label: "What it means for a buyer" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "What exchange rate does Sri Lanka Customs use?",
        a: "Its own weekly rate, published on the Customs website. For 28 December 2026 to 3 January 2027 it was Rs 2.0893 to the Japanese yen and Rs 337.9623 to the US dollar. It is used to turn the foreign value of a car into rupees before the tax is worked out.",
      },
      {
        q: "Why is the Customs rate different from my bank's?",
        a: "They do different jobs. Your bank's rate decides what you pay the seller, and it changes through the day. The Customs rate decides the value that is taxed, and it stays fixed for the week. You will normally meet both on the same car, on different dates.",
      },
      {
        q: "Does a weaker rupee raise the excise duty?",
        a: "Only part of it. The fixed excise is a rupee amount for each cc or kilowatt, so it does not move with the exchange rate. Customs duty, the added 10% excise and VAT are linked to the value, so they rise. Luxury tax can also start if the value crosses its threshold.",
      },
      {
        q: "Can I fix the Customs exchange rate in advance?",
        a: "Not by any route we found in the Customs schedule. The rate that applies is the one in force for your declaration. You can fix what you pay the seller, by asking your bank about a forward contract. That protects the price of the car but not the value Customs puts on it.",
      },
    ],
    sources: [
      SL.exchangeRates,
      SL.economynextRupee,
      SL.newswireRupee,
      SL.excise2027,
    ],
    relatedGuides: [
      "sri-lanka-vehicle-import-taxes-explained",
      "sri-lanka-vehicle-import-rules",
      "import-a-vehicle-to-sri-lanka-for-personal-use",
    ],
  },
  {
    slug: "sri-lanka-import-advance-payment-rules",
    cta: ARTICLE_CTAS.dealer,
    title: "Advance Payment for Imports in Sri Lanka: Register First",
    h1: "Advance payment for imports in Sri Lanka now needs Customs registration first",
    seoTitle: "Advance Payment for Imports in Sri Lanka: The Rules",
    description:
      "Advance payment for imports in Sri Lanka needs the importer to be registered with Customs first. The June 2026 gazette, and what the bank will ask for.",
    excerpt:
      "A bank cannot send your money ahead of the car unless you are on the Customs register.",
    category: "Policy & Tax",
    dateline: "Colombo",
    keywords: [
      "advance payment for imports Sri Lanka",
      "advance payment import regulations Sri Lanka 2026",
      "gazette 2493/39",
      "TT payment car import Sri Lanka",
      "Customs importer registration Sri Lanka",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/advance-payments.jpg",
    heroAlt:
      "A figure card reading 180 days, the shortest arrival limit after an advance payment",
    heroCaption: CAPTION,
    toc: [
      { id: "the-rule", label: "What the rule says" },
      { id: "why", label: "Why it came in" },
      { id: "what-to-do", label: "What to do" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "Can I pay for an imported car in advance from Sri Lanka?",
        a: "Yes, through a commercial bank, if you are registered with Sri Lanka Customs as an importer. Since 19 June 2026 a bank must not make the payment without that registration. Ask your bank whether it accepts advance payment for a vehicle and what limits it applies, because banks can be stricter than the gazette.",
      },
      {
        q: "How long do I have to bring the goods in?",
        a: "The Cabinet office describes limits of 180, 365 or 730 days from the date the money is sent, depending on what the regulations specify. The June gazette does not print those periods. Ask the bank in writing which one applies to a vehicle before you send the payment.",
      },
      {
        q: "Does this apply to a letter of credit?",
        a: "The Customs registration rule is about advance payments. The reporting rule is wider: banks must give every import payment a unique number and send its details to Customs. Under separate vehicle rules, banks also report letters of credit opened for vehicles to the import controller each day.",
      },
      {
        q: "What details does the bank send to Customs?",
        a: "Your taxpayer number and address, the seller's address and account number, the bank and branch codes, the currency and amount, the payment and delivery terms, the date, the proforma invoice number and a description of the goods. Make sure the invoice and your registration carry the same name.",
      },
    ],
    sources: [
      SL.advanceGazette,
      SL.conventusPayments,
      SL.cabinetPayments,
      SL.importRegs,
    ],
    relatedGuides: [
      "import-a-vehicle-to-sri-lanka-for-personal-use",
      "sri-lanka-vehicle-import-rules-for-dealers",
      "sri-lanka-car-import-documents-explained",
    ],
  },
  {
    slug: "sri-lanka-vehicle-loan-valuation-rules",
    cta: ARTICLE_CTAS.dealer,
    title: "Vehicle Loan Rules in Sri Lanka: How Lenders Must Value a Car",
    h1: "Vehicle loan rules in Sri Lanka now say how a lender must value the car",
    seoTitle: "Vehicle Loan Rules in Sri Lanka: The Valuation Change",
    description:
      "Vehicle loan rules in Sri Lanka changed on 10 November 2026. Lenders must value a car from set documents, which can lower the amount you can borrow.",
    excerpt:
      "A 40% loan depends on 40% of what. The Central Bank has now answered that.",
    category: "Policy & Tax",
    dateline: "Colombo",
    keywords: [
      "vehicle loan rules Sri Lanka",
      "vehicle valuation for loans Sri Lanka",
      "Central Bank directions vehicle leasing 2026",
      "loan to value ratio vehicles Sri Lanka",
      "leasing rules Sri Lanka 2027",
      "reconditioned car loan Sri Lanka",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/valuation-loans.jpg",
    heroAlt:
      "A figure card reading 3 valuations, for a new, reconditioned or registered vehicle",
    heroCaption: CAPTION,
    toc: [
      { id: "the-documents", label: "Which value counts" },
      { id: "why-it-matters", label: "Why it matters" },
      { id: "why-now", label: "Why now" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "How much can I borrow on a car in Sri Lanka?",
        a: "Up to 40% of the value for a car, SUV, van or three-wheeler that is unregistered or was registered less than a year ago. Up to 60% for a commercial vehicle, and for any vehicle registered and used in Sri Lanka for more than a year. A lender can offer less than the limit.",
      },
      {
        q: "What value does the lender use for a reconditioned car?",
        a: "The dealer's tax invoice or the Customs clearance value. Those are the two documents the November 2026 directions name for a reconditioned vehicle. An advertised price or a verbal quote is not one of them. Ask for the document before you work out your deposit.",
      },
      {
        q: "Do the rules apply to leasing?",
        a: "Yes. The directions cover credit facilities for buying or using vehicles, and that includes leases as well as loans. They apply to licensed banks and to other lenders the Central Bank regulates. Private arrangements with a seller are outside them, and give you less protection if something goes wrong.",
      },
      {
        q: "Can a lender use a higher valuation from a valuer?",
        a: "For a vehicle already registered in Sri Lanka, a professional valuer's figure is the method the directions name. It must not be materially higher than earlier valuations of the vehicle. For a brand-new or reconditioned vehicle the value comes from the invoice or Customs documents instead.",
      },
    ],
    sources: [
      SL.valuationDirections,
      SL.ltvDirections,
      SL.mirrorValuation,
      SL.economynextCredit,
    ],
    relatedGuides: [
      "import-a-vehicle-to-sri-lanka-for-personal-use",
      "sri-lanka-vehicle-import-rules",
      "sri-lanka-vehicle-import-rules-for-dealers",
    ],
  },
  {
    slug: "sri-lanka-policy-rate-vehicle-loans",
    cta: ARTICLE_CTAS.dealer,
    title: "Vehicle Loan Rates in Sri Lanka After the Rise to 9%",
    h1: "Vehicle loan rates in Sri Lanka after the policy rate rose to 9%",
    seoTitle: "Vehicle Loan Rates in Sri Lanka After the 9% Move",
    description:
      "Vehicle loan rates in Sri Lanka face a 9.00% policy rate since November 2026. What a quarter point adds to a repayment, and why the cap matters more.",
    excerpt:
      "A quarter point adds about Rs 777 a month to a Rs 6 million loan. The 40% cap costs a buyer far more.",
    category: "Market",
    dateline: "Colombo",
    keywords: [
      "vehicle loan rates Sri Lanka",
      "vehicle loan interest rate Sri Lanka 2027",
      "Central Bank policy rate 9 percent",
      "leasing rates Sri Lanka",
      "car loan repayment Sri Lanka",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/policy-rate.jpg",
    heroAlt:
      "A figure card reading 9.00%, Sri Lanka's policy rate since November 2026",
    heroCaption: CAPTION,
    toc: [
      { id: "the-sum", label: "What it adds" },
      { id: "the-reason", label: "Why the rate went up" },
      { id: "the-cap", label: "The cap matters more" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "What is Sri Lanka's policy rate now?",
        a: "The Overnight Policy Rate is 9.00%. The Central Bank raised it by 25 basis points, which is a quarter of a percentage point, in a decision announced on 20 November 2026. It also raised the share of deposits that banks must hold in reserve, from 2% to 3%, from 9 December.",
      },
      {
        q: "Will my vehicle loan get more expensive?",
        a: "It depends on the contract. A fixed-rate lease or loan does not change. A variable one can, when the lender next reviews it. New loans are priced by each lender, and the policy rate is one input. Ask for the rate, the fees and the total repayable in writing.",
      },
      {
        q: "What interest rate do lenders charge on vehicles?",
        a: "It varies by lender, vehicle and borrower, and we do not publish an average because we have not found a current official one. The rates in our example are there to show the arithmetic. Get at least two written quotes and compare the total you will repay.",
      },
      {
        q: "Did the rate rise reduce vehicle imports?",
        a: "The timing does not show that. Spending on vehicle imports had been falling every month since August 2026, and the rate rose only in late November. The loan cap in May, the surcharge, and the demand already met in 2025 came first. No source we read separates their effects.",
      },
    ],
    sources: [
      SL.policyRate,
      SL.economynextRate,
      SL.economynextCredit,
      SL.ltvDirections,
    ],
    relatedGuides: [
      "import-a-vehicle-to-sri-lanka-for-personal-use",
      "sri-lanka-vehicle-import-rules",
      "sri-lanka-vehicle-import-rules-for-dealers",
    ],
  },
  {
    slug: "sri-lanka-tin-certificate-vehicle-registration",
    cta: ARTICLE_CTAS.dealer,
    title: "TIN Certificate for Vehicle Registration Delayed to April 2027",
    h1: "TIN certificate for vehicle registration in Sri Lanka is delayed to 1 April 2027",
    seoTitle: "TIN Certificate for Vehicle Registration: April 2027",
    description:
      "A TIN certificate for vehicle registration in Sri Lanka becomes mandatory on 1 April 2027, not November 2026. Importers still need a TIN before then.",
    excerpt:
      "The certificate rule was put back five months. The taxpayer number itself is still needed to register an import.",
    category: "Policy & Tax",
    dateline: "Colombo",
    keywords: [
      "TIN certificate vehicle registration Sri Lanka",
      "TIN certificate April 2027",
      "TIN number vehicle Sri Lanka",
      "Inland Revenue TIN certificate postponed",
      "register a vehicle Sri Lanka documents",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/tin.jpg",
    heroAlt:
      "A figure card reading 1 April 2027, the new date for the TIN certificate rule",
    heroCaption: CAPTION,
    toc: [
      { id: "two-rules", label: "Two separate rules" },
      { id: "why-early", label: "Why to apply early" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "Do I need a TIN to register a vehicle in Sri Lanka?",
        a: "For an imported vehicle, yes. The import regulations ask for an affidavit that includes your Taxpayer Identification Number when the vehicle is registered. That has applied since 2025 and was not postponed. What moved to 1 April 2027 is a wider rule, requiring the TIN certificate for eight kinds of transaction.",
      },
      {
        q: "Which transactions need a TIN certificate from April 2027?",
        a: "The eight announced were opening a bank account, getting a building plan approved, registering a vehicle, renewing a vehicle licence, registering land, registering a business, transferring company shares and getting a credit card. For share transfers, both sides must provide one. Check the list again nearer the date.",
      },
      {
        q: "How do I get a TIN certificate?",
        a: "Register through the Inland Revenue Department's online e-Services. The department also said that a printout of the online check, showing your identity card number and TIN, may be accepted in place of the certificate. Both paper and electronic copies are valid, and no stamp or signature is needed.",
      },
      {
        q: "Does having a TIN mean I must pay income tax?",
        a: "No. The Ministry of Finance has said a TIN does not by itself make a person liable for income tax. Residents aged 18 and over are required to have one. Tax is due only when yearly income is above the threshold, which the ministry gave as Rs 1.8 million.",
      },
    ],
    sources: [
      SL.adaTin,
      SL.newswireTin,
      SL.newswireTinExempt,
      SL.importRegs,
      SL.dmt,
    ],
    relatedGuides: [
      "sri-lanka-car-import-documents-explained",
      "import-a-vehicle-to-sri-lanka-for-personal-use",
      "sri-lanka-vehicle-import-rules",
    ],
  },
  {
    slug: "sri-lanka-number-plate-backlog",
    cta: ARTICLE_CTAS.dealer,
    title: "Number Plate Delay in Sri Lanka: 958,651 Still Waiting",
    h1: "Number plate delay in Sri Lanka: 958,651 plates were still waiting in October",
    seoTitle: "Number Plate Delay in Sri Lanka: Who Is Waiting",
    description:
      "The number plate delay in Sri Lanka covers applications up to 9 March 2026. Newer vehicles get plates in 14 days, officials say. What importers can do.",
    excerpt:
      "The date you applied decides which queue you are in. Most new imports are in the short one.",
    category: "Industry",
    dateline: "Colombo",
    keywords: [
      "number plate delay Sri Lanka",
      "vehicle number plate backlog DMT",
      "new number plate Sri Lanka 2027",
      "driving licence card delay Sri Lanka",
      "Department of Motor Traffic number plates",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/plates.jpg",
    heroAlt: "A figure card reading 958,651 number plates waiting to be issued",
    heroCaption: CAPTION,
    toc: [
      { id: "two-queues", label: "Which queue you are in" },
      { id: "the-probe", label: "What Parliament did" },
      { id: "for-importers", label: "What to do" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "How long does a number plate take in Sri Lanka?",
        a: "Officials told a parliamentary committee in October 2026 that plates were being issued within 14 days for vehicles registered after 10 March 2026. Applications made between 1 January 2025 and 9 March 2026 are in a backlog, which the department hoped to clear by the middle of 2027.",
      },
      {
        q: "Can I drive without the new plates?",
        a: "Ask the Department of Motor Traffic what it accepts while plates are pending, and carry the registration papers it gives you. We have not found a published rule that answers this for every case. The insurer should also be told, because a policy can depend on the vehicle being properly registered.",
      },
      {
        q: "Does the plate delay affect the 90-day rule?",
        a: "No. The 90 days run from the Customs declaration to registration. Plates are issued after that. If the vehicle is registered on time, a slow plate does not lead to the 3% monthly late fee. Keep the receipt that shows the date of registration.",
      },
      {
        q: "Are driving licences delayed as well?",
        a: "Yes. About 673,000 to 678,000 licence cards were waiting in October 2026, by two official counts. New printing machines were planned, and the next large supply of blank cards was expected by the end of March 2027. The department aimed to clear that backlog by the middle of 2027.",
      },
    ],
    sources: [SL.newswirePlates, SL.islandPlates, SL.lnwPlates, SL.dmt],
    relatedGuides: [
      "sri-lanka-car-import-documents-explained",
      "sri-lanka-vehicle-import-rules",
      "import-a-vehicle-to-sri-lanka-for-personal-use",
    ],
  },
  {
    slug: "sri-lanka-duty-free-vehicle-permits",
    cta: ARTICLE_CTAS.dealer,
    title: "Duty-Free Vehicle Permits in Sri Lanka: Not Cancelled, Not Usable",
    h1: "Duty-free vehicle permits in Sri Lanka will not be cancelled yet, or usable",
    seoTitle: "Duty-Free Vehicle Permits in Sri Lanka: The Position",
    description:
      "Duty-free vehicle permits in Sri Lanka stay suspended in 2027. The plan to cancel them was postponed without a date, an IMF report says. What it means.",
    excerpt:
      "The permits are neither dead nor alive. Nobody can import a car on one today.",
    category: "Policy & Tax",
    dateline: "Colombo",
    keywords: [
      "duty-free vehicle permits Sri Lanka",
      "vehicle permit Sri Lanka 2027",
      "permit vehicles government officers Sri Lanka",
      "duty free car permit cancelled",
      "concessionary vehicle permit Sri Lanka",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/permits.jpg",
    heroAlt:
      "A figure card reading Postponed, on the plan to cancel duty-free vehicle permits",
    heroCaption: CAPTION,
    toc: [
      { id: "the-position", label: "Where things stand" },
      { id: "the-cost", label: "What it costs" },
      { id: "for-buyers", label: "What it means for buyers" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "Can I use a duty-free vehicle permit in 2027?",
        a: "No. The import regulations of January 2025 say a vehicle cannot be imported or cleared under a permit that gives a duty or tax concession. An IMF report in December 2026 said the suspension remains in force. We found no later order that lifts it.",
      },
      {
        q: "Have vehicle permits been cancelled?",
        a: "Not yet. The government had planned to cancel them in 2027 under its programme with the International Monetary Fund. That step has been postponed without a date, according to EconomyNext's account of the IMF report. The permits still exist on paper, but they cannot be used to import a vehicle.",
      },
      {
        q: "Who holds these permits?",
        a: "Public officials, in the main. The scheme gave certain government employees the right to import a vehicle at a reduced rate of tax. Terms differed by grade and by circular over the years. Holders should ask the authority that issued the permit for its position in writing.",
      },
      {
        q: "Can I buy a permit from someone else?",
        a: "Do not pay for one. A permit cannot be used for an import at present, whoever holds it, and the government has said it means to end the scheme. A seller who offers a low-tax car on a permit should be asked to show the Customs declaration and the tax that was paid.",
      },
    ],
    sources: [SL.economynextImf, SL.importRegs, SL.tariff],
    relatedGuides: [
      "sri-lanka-vehicle-import-rules",
      "import-a-vehicle-to-sri-lanka-for-personal-use",
      "sri-lanka-vehicle-import-taxes-explained",
    ],
  },
  {
    slug: "sri-lanka-vehicle-registrations-november-2026",
    cta: ARTICLE_CTAS.dealer,
    title: "Sri Lanka Vehicle Registrations Fall to a 15-Month Low",
    h1: "Sri Lanka vehicle registrations fell to a 15-month low in November 2026",
    seoTitle: "Sri Lanka Vehicle Registrations: 15-Month Low",
    description:
      "Sri Lanka vehicle registrations fell to 41,768 in November 2026, the lowest since August 2025. Which types dropped, and why two counts do not match.",
    excerpt: "Down 31% from the peak in May. Brand-new cars fell furthest.",
    category: "Market",
    dateline: "Colombo",
    keywords: [
      "Sri Lanka vehicle registrations",
      "vehicle registrations November 2026",
      "car sales Sri Lanka 2026",
      "new car registrations Sri Lanka",
      "vehicle market Sri Lanka 2027",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/registrations.jpg",
    heroAlt:
      "A figure card reading 41,768 vehicles registered in November 2026",
    heroCaption: CAPTION,
    toc: [
      { id: "the-types", label: "What fell" },
      { id: "the-brands", label: "What people registered" },
      { id: "reading-it", label: "How to read it" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "How many vehicles were registered in Sri Lanka in November 2026?",
        a: "HNB Stockbrokers counted 41,768, as reported by Daily FT. JB Securities counted 42,697, as reported by Daily Mirror. Both work from Department of Motor Traffic data and group it differently. Each shows a fall of between 10% and 12% from October, so the direction is not in doubt.",
      },
      {
        q: "Which vehicles are registered most in Sri Lanka?",
        a: "Motorcycles and scooters, by a wide margin. JB Securities counted 30,686 two-wheelers in November 2026, out of 42,697 vehicles. There were also 4,172 three-wheelers, 3,188 SUVs and 2,375 cars. Headlines about vehicle registrations are therefore mostly about motorcycles.",
      },
      {
        q: "Why did registrations fall?",
        a: "The reports do not give one cause. The surcharge had raised the price of four sample vehicles by between Rs 495,000 and Rs 980,100, by HNB Stockbrokers' estimate. Loan limits were tightened in May. Much of the demand held back during the import ban had also been met in 2025 and early 2026.",
      },
      {
        q: "Will a weak market make cars cheaper?",
        a: "It can give buyers more room to negotiate, and it does not change the tax or the exchange rate. Dealers pay a monthly fee on imported vehicles that are not registered within 90 days, so older stock is where a discount is most likely. Ask when the car cleared Customs.",
      },
    ],
    sources: [SL.ftRegistrations, SL.mirrorRegistrations, SL.externalSector],
    relatedGuides: [
      "sri-lanka-vehicle-import-rules",
      "sri-lanka-vehicle-import-rules-for-dealers",
      "best-cars-to-import-to-sri-lanka",
    ],
  },
  {
    slug: "sri-lanka-vehicle-import-spending-november-2026",
    cta: ARTICLE_CTAS.dealer,
    title: "Sri Lanka Vehicle Imports Fell by Half in November 2026",
    h1: "Sri Lanka vehicle imports fell by almost half in November 2026",
    seoTitle: "Sri Lanka Vehicle Imports Fell by Half in November",
    description:
      "Sri Lanka vehicle imports cost US$143 million in November 2026, down 49.3% on a year earlier. The Central Bank figures, and what they mean for buyers.",
    excerpt:
      "Spending has dropped every month since August. The year to date is still 24% higher.",
    category: "Market",
    dateline: "Colombo",
    keywords: [
      "Sri Lanka vehicle imports",
      "vehicle import expenditure Sri Lanka 2026",
      "Central Bank vehicle imports November 2026",
      "vehicle import bill Sri Lanka",
      "car imports Sri Lanka 2026",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/import-spend.jpg",
    heroAlt:
      "A figure card reading minus 49.3%, vehicle import spending against a year earlier",
    heroCaption: CAPTION,
    toc: [
      { id: "the-figures", label: "The figures" },
      { id: "the-rupee", label: "Why it matters" },
      { id: "for-buyers", label: "What it means" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "How much did Sri Lanka spend on vehicle imports in 2026?",
        a: "US$2,171 million in the eleven months to November, according to the Central Bank of Sri Lanka. That was 24.3% more than in the same months of 2025. The figure covers both personal and commercial vehicles. The December figure had not been published when we checked.",
      },
      {
        q: "Why did vehicle imports fall in late 2026?",
        a: "The Central Bank's release gives the numbers and not a cause. Several things had changed since May: a surcharge on customs duty, a cap on vehicle loans and a weaker rupee. The same months of 2025 were also unusually busy, because imports had only recently reopened.",
      },
      {
        q: "Does lower import spending mean fewer cars for sale?",
        a: "Later on, it can. A car imported in November may reach a showroom in December or January. If spending stays low, the choice of newly landed cars narrows. For now there is also stock that arrived earlier in the year, which dealers are trying to register.",
      },
      {
        q: "Is the government limiting vehicle imports?",
        a: "Not by quota. There is no monthly limit on the number of vehicles. The limits are the tax, the age rule, the loan cap, and one vehicle in twelve months for a person who is not a registered importer. Some tariff lines are also suspended or need a licence.",
      },
    ],
    sources: [SL.externalSector, SL.ceylonWireImports, SL.ftRegistrations],
    relatedGuides: [
      "sri-lanka-vehicle-import-rules",
      "sri-lanka-vehicle-import-rules-for-dealers",
      "sri-lanka-vehicle-import-taxes-explained",
    ],
  },
  {
    slug: "sri-lanka-electric-car-registrations-share",
    cta: ARTICLE_CTAS.dealer,
    title: "Electric Cars in Sri Lanka Take 76% of a Shrinking New-Car Market",
    h1: "Electric cars in Sri Lanka took 76% of brand-new registrations in November",
    seoTitle: "Electric Cars in Sri Lanka: 76% of New Registrations",
    description:
      "Electric cars in Sri Lanka made up 76% of brand-new car registrations in November 2026. The share rose because petrol cars fell faster, not EV growth.",
    excerpt:
      "Fewer electric cars were registered than in October. Petrol simply fell by much more.",
    category: "Market",
    dateline: "Colombo",
    keywords: [
      "electric cars Sri Lanka",
      "electric car registrations Sri Lanka 2026",
      "EV market share Sri Lanka",
      "BYD Atto 1 Sri Lanka",
      "brand new electric cars Sri Lanka",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/ev-share.jpg",
    heroAlt:
      "A figure card reading 76% of brand-new cars registered were electric",
    heroCaption: CAPTION,
    toc: [
      { id: "the-share", label: "Why the share rose" },
      { id: "the-tax", label: "What the tax does" },
      { id: "before-you-buy", label: "Before you choose" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "What share of new cars in Sri Lanka are electric?",
        a: "76% of brand-new cars registered in November 2026, up from 66% in October, according to HNB Stockbrokers. That counts brand-new cars only, of which there were 411. Used imports are a much larger group, and most of those are petrol or hybrid cars from Japan.",
      },
      {
        q: "Which electric car sells most in Sri Lanka?",
        a: "Among brand-new cars in November 2026, BYD led with 114 registrations and BAW followed with 98. The BYD Atto 1 accounted for 102 and was priced at about Rs 9 million to Rs 11 million, by HNB Stockbrokers' report. These are figures for one month and can change quickly.",
      },
      {
        q: "Why are electric cars popular in Sri Lanka?",
        a: "Tax is a large part of it. An electric car of up to 50kW pays Rs 18,100 of excise for each kilowatt in its first year. A 1,500cc petrol car pays Rs 4,450 for each cc, which is several times more in total. Fuel prices add to the case.",
      },
      {
        q: "Will the January 2027 tax change hurt electric cars?",
        a: "Not on its own. The added 10% excise applies to them, and the end of the surcharge offsets it, as for other cars. On an 80kW electric car valued at Rs 5 million, total tax fell by about Rs 30,000 compared with December, on our calculation.",
      },
    ],
    sources: [SL.ftRegistrations, SL.mirrorRegistrations, SL.excise2027],
    relatedGuides: [
      "importing-hybrids-and-evs-to-sri-lanka",
      "sri-lanka-vehicle-import-taxes-explained",
      "sri-lanka-vehicle-import-rules",
    ],
  },
  {
    slug: "sri-lanka-used-cars-from-japan-share",
    cta: ARTICLE_CTAS.dealer,
    title: "Japanese Used Cars in Sri Lanka: 98% of All Used Imports",
    h1: "Japanese used cars in Sri Lanka make up about 98% of used imports",
    seoTitle: "Japanese Used Cars in Sri Lanka: 98% of Imports",
    description:
      "Japanese used cars in Sri Lanka were about 98% of used cars registered in November 2026. Which brands lead, and when another country is worth a look.",
    excerpt:
      "Suzuki, Toyota and Daihatsu lead. New inspection approvals could make other countries easier to use.",
    category: "Market",
    dateline: "Colombo",
    keywords: [
      "Japanese used cars Sri Lanka",
      "reconditioned cars Sri Lanka Japan",
      "used car imports Sri Lanka 2026",
      "Suzuki Wagon R Sri Lanka",
      "popular used cars Sri Lanka",
    ],
    author: AUTHOR,
    publishDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingTimeMins: 2,
    heroImage: "/news/sri-lanka/japan-used.jpg",
    heroAlt:
      "A figure card reading About 98%, the share of used cars that came from Japan",
    heroCaption: CAPTION,
    toc: [
      { id: "the-brands", label: "Which cars" },
      { id: "the-age", label: "The age limit" },
      { id: "the-alternatives", label: "Other countries" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "Why are most used cars in Sri Lanka from Japan?",
        a: "Japan drives on the same side, sells large numbers of cars while they are still under three years old, and grades them at auction. Small hybrids made for its home market also suit Sri Lanka's tax bands. Years of imports mean parts and repair skills are easy to find.",
      },
      {
        q: "Which used car brands are most popular in Sri Lanka?",
        a: "Suzuki led used car registrations in November 2026 with 818, followed by Toyota with 514, Daihatsu with 350 and Nissan with 219, on JB Securities' count. Those figures are for cars. SUVs are counted separately, and Toyota led that group across new and used vehicles.",
      },
      {
        q: "Can I import a used car from a country other than Japan?",
        a: "Yes, if it is right-hand drive, no more than three years old on its bill of lading date, and inspected by an agency approved for that country. The United Kingdom, Thailand, India, Australia and the UAE are all on the approved lists. Tax is charged by the same method.",
      },
      {
        q: "Is a car from Japan always the cheapest?",
        a: "Not always. The tax is the same for the same value, so the comparison is between the price, the freight and the new price Customs uses as a floor. Japan has the widest choice of small hybrids. A particular premium car may cost less, with a better history, from the United Kingdom.",
      },
    ],
    sources: [
      SL.mirrorRegistrations,
      SL.inspectionNotice,
      SL.importRegs,
      SL.exchangeRates,
    ],
    relatedGuides: [
      "best-cars-to-import-to-sri-lanka",
      "pre-shipment-inspection-for-used-cars",
      "sri-lanka-vehicle-import-rules",
    ],
  },
];
