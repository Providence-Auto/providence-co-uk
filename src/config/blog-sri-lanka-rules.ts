// ─────────────────────────────────────────────────────────────────────────────
// Sri Lanka vehicle import rules, as they stand from 1 January 2027: the
// pillar guide, the guide for private buyers and the guide for dealers.
//
// Every rate and date traces to src/config/sri-lanka-sources.ts. The sums on
// the pages come from src/lib/sri-lanka-import-tax.ts, never from the copy.
// ─────────────────────────────────────────────────────────────────────────────

import { ARTICLE_CTAS, blogCtaFields } from "@/config/article-ctas";
import type { BlogPost } from "@/config/blog";

const AUTHOR = "Providence Auto";

export const SRI_LANKA_RULES_POSTS: BlogPost[] = [
  {
    slug: "sri-lanka-vehicle-import-rules",
    title: "Sri Lanka Vehicle Import Rules: The Full Guide",
    h1: "Sri Lanka Vehicle Import Rules: The Full 2027 Guide for Buyers and Importers",
    seoTitle: "Sri Lanka Vehicle Import Rules 2027: The Full Guide",
    description:
      "Sri Lanka vehicle import rules from 1 January 2027 in one place: tax, age limit, inspection, payment, loans, registration and the penalties for each.",
    excerpt:
      "Every rule that applies to a vehicle entering Sri Lanka in 2027, with the tax worked out, the deadlines, and the gazette behind each one.",
    cluster: "Sri Lanka",
    primaryKeyword: "Sri Lanka vehicle import rules",
    keywords: [
      "Sri Lanka vehicle import rules",
      "Sri Lanka vehicle import rules 2027",
      "vehicle import Sri Lanka 2027",
      "new vehicle import rules Sri Lanka",
      "Sri Lanka car import regulations",
      "vehicle import gazette Sri Lanka",
      "car import requirements Sri Lanka",
    ],
    author: AUTHOR,
    publishDate: "2027-01-01",
    updatedDate: "2027-01-01",
    readingTimeMins: 13,
    heroImage: "/blog/sri-lanka/vehicle-import-rules.jpg",
    ogImage: "/blog/sri-lanka/vehicle-import-rules.jpg",
    heroAlt:
      "A figure card reading 2027 rules, every rule for importing a vehicle to Sri Lanka",
    related: [
      "import-a-vehicle-to-sri-lanka-for-personal-use",
      "sri-lanka-vehicle-import-rules-for-dealers",
      "sri-lanka-vehicle-import-taxes-explained",
      "sri-lanka-car-import-documents-explained",
    ],
    toc: [
      { id: "which-guide", label: "Which guide to read" },
      { id: "at-a-glance", label: "The rules at a glance" },
      { id: "january-2027", label: "What changed in January 2027" },
      { id: "tax", label: "The import tax" },
      { id: "valuation", label: "How a used car is valued" },
      { id: "who-can-import", label: "Who can import" },
      { id: "age", label: "The age limit" },
      { id: "inspection", label: "Pre-shipment inspection" },
      { id: "paying", label: "Paying for the vehicle" },
      { id: "steps", label: "The steps, in order" },
      { id: "documents", label: "The documents" },
      { id: "registration", label: "Registration and the late fee" },
      { id: "finance", label: "Loans and leasing" },
      { id: "source-country", label: "Choosing a source country" },
      { id: "timeline", label: "How long it takes" },
      { id: "mistakes", label: "Common mistakes" },
      { id: "open-questions", label: "What is not settled" },
      { id: "tools", label: "The calculators" },
      { id: "news", label: "All the stories" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "Is vehicle import open in Sri Lanka in 2027?",
        a: "Yes. The suspension was lifted by regulations that took effect in February 2025, and cars, vans, lorries and motorcycles can be imported subject to age limits, inspection and registration rules. Some lines remain suspended or need a licence, including cars over three years old. The government has changed the tax several times since the reopening, so check the gazette list before you commit.",
      },
      {
        q: "What is the total tax on a car imported to Sri Lanka?",
        a: "It depends on the fuel type, the engine or motor size, the age and the CIF value. On a 1,496cc petrol hybrid with a CIF value of Rs 4.8 million, the import tax from 1 January 2027 comes to Rs 9,875,526, or 206% of the CIF value. An 80kW electric car under a year old at the same value pays far less.",
      },
      {
        q: "How old can a car be when imported to Sri Lanka?",
        a: "Three years, counted from the date of manufacture to the date on the bill of lading. The date of arrival does not matter. If the certificate shows only a year, the car counts as made on 15 January of that year. Older cars need an import control licence, and the Customs tariff guide marks those licences as suspended.",
      },
      {
        q: "How many vehicles can one person import?",
        a: "An importer registered with the Department of Motor Traffic as a vehicle importer can bring in as many as they need. Anyone else can import one vehicle in a twelve-month period, counted from the date of the Customs declaration. A vehicle imported for personal use has to be registered in the importer's own name.",
      },
      {
        q: "Did vehicle tax go up or down in January 2027?",
        a: "For cars it went down by a very small amount. The 50% surcharge on customs duty ended on 31 December 2026, and an extra 10% was added to the excise duty on 1 January 2027. On our calculation the two leave a car's total tax about 0.6% of its CIF value lower than in December.",
      },
      {
        q: "What happens if I register the vehicle late?",
        a: "The Department of Motor Traffic charges 3% of the CIF value for each month after the 90-day deadline, and a part-month counts as a whole one. The fee stops at 45%. The regulation says no waiver will be given under any circumstances, and the vehicle cannot be registered until the fee is paid.",
      },
    ],
    ...blogCtaFields(ARTICLE_CTAS.dealer),
  },
  {
    slug: "import-a-vehicle-to-sri-lanka-for-personal-use",
    title: "How to Import a Vehicle to Sri Lanka for Personal Use",
    h1: "How to Import a Vehicle to Sri Lanka for Personal Use in 2027",
    seoTitle: "Import a Vehicle to Sri Lanka for Personal Use: 2027",
    description:
      "Import a vehicle to Sri Lanka for personal use in 2027: the one-vehicle limit, the full tax, the cash you need at each stage and the 90-day deadline.",
    excerpt:
      "One vehicle in twelve months, registered in your own name within 90 days. Here is the cash, the paperwork and the order to do it in.",
    cluster: "Sri Lanka",
    primaryKeyword: "import a vehicle to Sri Lanka for personal use",
    keywords: [
      "import a vehicle to Sri Lanka for personal use",
      "import your own car to Sri Lanka",
      "personal vehicle import Sri Lanka",
      "one vehicle per year import Sri Lanka",
      "cost to import a car to Sri Lanka 2027",
      "import car from Japan to Sri Lanka personal",
    ],
    author: AUTHOR,
    publishDate: "2027-01-01",
    updatedDate: "2027-01-01",
    readingTimeMins: 6,
    heroImage: "/blog/sri-lanka/personal-import.jpg",
    ogImage: "/blog/sri-lanka/personal-import.jpg",
    heroAlt:
      "A figure card reading 1 vehicle, the twelve-month limit for a private importer in Sri Lanka",
    related: [
      "sri-lanka-vehicle-import-rules",
      "sri-lanka-vehicle-import-taxes-explained",
      "sri-lanka-car-import-documents-explained",
      "best-cars-to-import-to-sri-lanka",
    ],
    toc: [
      { id: "before-you-start", label: "Before you choose a car" },
      { id: "budget", label: "What it costs" },
      { id: "which-car", label: "Choosing a car by its tax" },
      { id: "age", label: "Checking the age" },
      { id: "paying", label: "Paying and borrowing" },
      { id: "inspection", label: "Inspection" },
      { id: "register", label: "Registering the car" },
      {
        id: "self-or-dealer",
        label: "Import it yourself, or through an importer",
      },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "Can I import a car to Sri Lanka without being a dealer?",
        a: "Yes. The regulations allow an importer who is not registered with the Department of Motor Traffic to bring in one vehicle within twelve months, counted from the date of the Customs declaration. The vehicle must meet the same age, inspection and tax rules as one imported for sale, and it has to be registered in your own name.",
      },
      {
        q: "Can I sell the car after I import it?",
        a: "The regulation says a vehicle imported for personal use is registered in the importer's name. It does not set a minimum time before you can sell it, in the text we read. Importing in order to resell is what registration as a vehicle importer is for. Ask the Department of Motor Traffic before you plan around a quick sale.",
      },
      {
        q: "How much cash do I need to import a car myself?",
        a: "Plan for the CIF value first and the import tax second, because they fall due at different times. On a Rs 4.8 million hybrid the tax is about Rs 9.9 million, due when the car is cleared. A lender may advance up to 40% of the value of an unregistered car, so most of the total has to be your own money.",
      },
      {
        q: "Is it cheaper to import a car myself than to buy from a dealer?",
        a: "Sometimes, but not because of tax, which is the same for both. You save the dealer's margin and take on the dealer's work and risk: finding the car, the credit, the inspection, clearance and the deadline. Compare your full landed cost, including bank and clearing charges, with the price of the same car already registered.",
      },
      {
        q: "Can I use a duty-free permit?",
        a: "No. The regulations say a vehicle cannot be imported or cleared under a permit that gives a duty or tax concession. The International Monetary Fund's December 2026 report says the plan to cancel those permits has been postponed without a date and that their use remains suspended. Plan on paying the full tax.",
      },
    ],
    ...blogCtaFields(ARTICLE_CTAS.dealer),
  },
  {
    slug: "sri-lanka-vehicle-import-rules-for-dealers",
    title: "Sri Lanka Vehicle Import Rules for Dealers",
    h1: "Sri Lanka Vehicle Import Rules for Dealers: Cost, Clocks and Capital in 2027",
    seoTitle: "Sri Lanka Vehicle Import Rules for Dealers: 2027 Guide",
    description:
      "Sri Lanka vehicle import rules for dealers in 2027: tax per unit, the 90-day registration clock, age limits, letters of credit and loan caps on buyers.",
    excerpt:
      "The tax barely moved in January 2027. The registration clock, the loan caps and the valuation dispute are what decide a dealer's margin.",
    cluster: "Sri Lanka",
    primaryKeyword: "sri lanka vehicle import rules for dealers",
    keywords: [
      "sri lanka vehicle import rules for dealers",
      "sri lanka 90 day vehicle registration rule",
      "sri lanka motor vehicle importer registration",
      "importing cars to sri lanka for resale",
      "sri lanka vehicle importer 2027",
      "sri lanka vehicle re-export penalty",
      "vehicle stock registration late fee",
    ],
    author: AUTHOR,
    publishDate: "2026-08-18",
    updatedDate: "2027-01-01",
    readingTimeMins: 7,
    heroImage:
      "/source-cars/blog/sri-lanka-vehicle-import-rules-for-dealers.webp",
    ogImage:
      "/source-cars/blog/og/sri-lanka-vehicle-import-rules-for-dealers.jpg",
    heroAlt: "A Toyota Fortuner",
    related: [
      "sri-lanka-vehicle-import-rules",
      "sri-lanka-vehicle-import-taxes-explained",
      "sri-lanka-car-import-documents-explained",
      "best-cars-to-import-to-sri-lanka",
    ],
    toc: [
      { id: "unit-cost", label: "The tax on each unit" },
      { id: "registration-clock", label: "The 90-day clock" },
      { id: "capital", label: "The capital in each unit" },
      { id: "importer-status", label: "Importer status" },
      { id: "age-rule", label: "The age rule" },
      { id: "buying-in", label: "Inspection and payment" },
      { id: "valuation-risk", label: "The valuation risk" },
      { id: "demand", label: "What demand looks like" },
      { id: "checklist", label: "The pre-order checklist" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "How long does a dealer have to register an imported vehicle?",
        a: "Ninety days from the date of the Customs declaration. A vehicle imported for sale is registered in the buyer's name, so it needs a buyer inside that time. After the deadline the fee is 3% of the CIF value a month, in a straight line, up to 45%. The regulations say no waiver will be granted under any circumstances.",
      },
      {
        q: "How many vehicles can a dealer import to Sri Lanka?",
        a: "An importer registered with the Department of Motor Traffic as a motor vehicle importer may bring in the number of vehicles required, subject to the other rules. Any other importer is limited to one vehicle in twelve months, counted from the date of the Customs declaration. A company name does not lift that limit by itself.",
      },
      {
        q: "How is a vehicle's age measured for import?",
        a: "From the date of manufacture to the date of the bill of lading or airway bill. Arrival, clearance and registration dates do not count. A certificate that gives a month counts from the 15th of that month. One that gives only a year counts from 15 January, which can take most of a year off the time you have.",
      },
      {
        q: "What happens to a vehicle that breaks the import rules?",
        a: "It must be re-exported within 90 days of the Customs declaration, and the importer pays every cost. The regulation does not offer a fine in place of sending it back. The usual causes are the age, the tariff code and the vehicle type, and all three can be checked before you bid.",
      },
      {
        q: "Should dealers reprice stock after the January 2027 change?",
        a: "Not on tax alone. On our calculation a car's total tax fell by about 0.6% of its CIF value, which is Rs 28,920 on a Rs 4.8 million hybrid. The yen, freight and how long a car takes to sell move the margin by more. Work out each unit again on its own assessment.",
      },
    ],
    ...blogCtaFields(ARTICLE_CTAS.dealer),
  },
  {
    slug: "sri-lanka-vehicle-import-taxes-explained",
    title: "Sri Lanka Vehicle Import Taxes Explained",
    h1: "Sri Lanka Vehicle Import Taxes Explained: Every Charge on the 2027 Bill",
    seoTitle: "Sri Lanka Vehicle Import Tax Explained: 2027 Rates",
    description:
      "Sri Lanka vehicle import tax in 2027, charge by charge: customs duty, excise by cc or kW, luxury tax, VAT and SSCL, with a full worked example.",
    excerpt:
      "Six charges, added in a fixed order, each one on top of the last. Here is how the bill is built, with the rates in force from 1 January 2027.",
    cluster: "Sri Lanka",
    primaryKeyword: "sri lanka vehicle import tax",
    keywords: [
      "sri lanka vehicle import tax",
      "sri lanka car import duty",
      "excise duty vehicle sri lanka",
      "sri lanka car tax calculation",
      "cif valuation sri lanka",
      "sri lanka vehicle tax 2027",
    ],
    author: AUTHOR,
    publishDate: "2026-08-10",
    updatedDate: "2027-01-01",
    readingTimeMins: 4,
    heroImage:
      "/source-cars/blog/sri-lanka-vehicle-import-taxes-explained.webp",
    ogImage:
      "/source-cars/blog/og/sri-lanka-vehicle-import-taxes-explained.jpg",
    heroAlt: "A Toyota Raize",
    related: [
      "sri-lanka-vehicle-import-rules",
      "importing-a-car-to-sri-lanka",
      "importing-hybrids-and-evs-to-sri-lanka",
      "best-cars-to-import-to-sri-lanka",
    ],
    toc: [
      { id: "the-order", label: "The bill, line by line" },
      { id: "cif", label: "The CIF value" },
      { id: "customs-duty", label: "Customs duty" },
      { id: "excise", label: "Excise duty" },
      { id: "luxury-tax", label: "Luxury tax" },
      { id: "vat-sscl", label: "VAT and SSCL" },
      { id: "age", label: "Age" },
      { id: "compare", label: "Compare before you choose" },
      { id: "faqs", label: "FAQs" },
    ],
    faqs: [
      {
        q: "Is Sri Lankan import duty based on what I paid for the car?",
        a: "Not always. Tax is charged on the CIF value that Customs accepts, which is the price with insurance and freight. For a used car that value is at least 85% of the price of the same model new in the exporting country. If you paid less than that, the higher figure is the one that is taxed.",
      },
      {
        q: "Why does engine capacity matter so much?",
        a: "Because most of the excise duty is a rupee amount for each cc, and the amount steps up in bands. The rate for a band applies to the whole engine. A 1,501cc petrol hybrid therefore pays over Rs 2 million more fixed excise than a 1,500cc one, before VAT is added on top.",
      },
      {
        q: "What is the total tax on a hybrid in Sri Lanka?",
        a: "On a 1,496cc petrol hybrid, more than one year old, with a CIF value of Rs 4.8 million, the import tax comes to Rs 9,875,526 under the rates in force from 1 January 2027. That is 206% of the CIF value and brings the landed cost to Rs 14,675,526, before port, agent and registration costs.",
      },
      {
        q: "How often do vehicle tax rates change in Sri Lanka?",
        a: "Often enough to check every time. In 2026 a surcharge on customs duty was introduced in May and extended in August, and excise duty rose on 1 January 2027. Each change was made by gazette, sometimes with a day's notice. Look at the gazette list before you open a letter of credit.",
      },
    ],
    ...blogCtaFields(ARTICLE_CTAS.dealer),
  },
];
