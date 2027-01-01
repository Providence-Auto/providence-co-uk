// ─────────────────────────────────────────────────────────────────────────────
// The Sri Lanka calculators and comparison tools: one page each, at the root,
// and the same widget embedded in the guides and news stories it belongs to.
//
// Server-rendered copy only. The sums live in src/lib/sri-lanka-import-tax.ts
// and the interactive parts in src/components/sri-lanka-tools/.
// ─────────────────────────────────────────────────────────────────────────────

import type { NewsSource } from "@/config/news";
import { SL } from "@/config/sri-lanka-sources";

export type SriLankaToolId =
  | "tax"
  | "compare"
  | "regime"
  | "age"
  | "late-fee"
  | "loan";

export type SriLankaTool = {
  id: SriLankaToolId;
  path: string;
  /** Link text and breadcrumb. */
  name: string;
  h1: string;
  /** Absolute <title>, 60 characters or fewer. */
  seoTitle: string;
  /** 120–155 characters. */
  description: string;
  keyword: string;
  keywords: string[];
  /** The 40–60 word direct answer under the H1. */
  answer: string;
  /** One line for the tool list on the pillar guide. */
  summary: string;
  /** How the sum is done, in order. */
  steps: string[];
  faqs: { q: string; a: string }[];
  sources: NewsSource[];
  /** The guide that explains the rule behind the sum. */
  guide: { slug: string; label: string };
};

export const SRI_LANKA_PILLAR_SLUG = "sri-lanka-vehicle-import-rules";

export const SRI_LANKA_TOOLS: readonly SriLankaTool[] = [
  {
    id: "tax",
    path: "/sri-lanka-vehicle-import-tax-calculator",
    name: "Sri Lanka vehicle import tax calculator",
    h1: "Sri Lanka vehicle import tax calculator",
    seoTitle: "Sri Lanka Vehicle Import Tax Calculator: 2027 Rates",
    description:
      "Work out Sri Lanka vehicle import tax on the rates in force from 1 January 2027: customs duty, excise, luxury tax, VAT and SSCL, line by line.",
    keyword: "Sri Lanka vehicle import tax calculator",
    keywords: [
      "Sri Lanka vehicle import tax calculator",
      "Sri Lanka car tax calculator",
      "vehicle import duty Sri Lanka 2027",
      "excise duty on vehicles Sri Lanka",
      "luxury tax on vehicles Sri Lanka",
      "car import cost Sri Lanka",
    ],
    answer:
      "This calculator gives the import tax on a car entering Sri Lanka from 1 January 2027. Enter the CIF value, the fuel type, the engine or motor size and the age. It applies customs duty, both parts of the new excise duty, luxury tax, VAT and the social security levy in the order Sri Lanka Customs uses.",
    summary: "Every levy on one car, on the 2027 rates.",
    steps: [
      "Customs duty is 30% of the CIF value. CIF is the price of the car plus insurance and freight to the port.",
      "The fixed part of the excise duty is a rupee rate per cc of engine, per kW of motor, or per car, read from the gazette's bands.",
      "The added 10% of excise, new from 1 January 2027, is charged on the CIF value plus 15%, plus the customs duty.",
      "Luxury tax applies only to the part of the CIF value above the tax-free threshold for that fuel type.",
      "VAT at 18% and the social security contribution levy at 2.5% are both charged on the CIF value plus 10%, plus the customs duty and both parts of the excise.",
    ],
    faqs: [
      {
        q: "What does the total leave out?",
        a: "It leaves out the charges that are not a tax on the car's value: the vehicle entitlement levy and Customs declaration fees, which an independent Sri Lankan calculator puts at Rs 19,000 together, plus bank charges, the clearing agent, port handling and registration. Ask your clearing agent for those before you open a letter of credit, because they depend on the port and the bank.",
      },
      {
        q: "Which value should I enter for a used car?",
        a: "Enter the value Customs will assess, which may be higher than the price paid. For a used vehicle, Customs works from at least 85% of the price of the same model new in the exporting country, without local taxes. If your invoice is lower than that, the 85% figure is the one the tax is worked out on.",
      },
      {
        q: "Why is the excise duty shown as two lines?",
        a: 'The gazette of 31 December 2026 kept the old rupee rates and added "and 10%" to each one. The first line is the old rate per cc, per kW or per car. The second is the new 10%. They are one duty in law, and your assessment notice may show them as a single figure.',
      },
      {
        q: "How is a petrol car of 1,000cc or less charged?",
        a: "The gazette gives two figures for it: Rs 1,992,000 per car or Rs 2,450 per cc. It does not say on the page which one wins, so this calculator uses the higher of the two. For a 660cc car that is the flat amount. For a 996cc car it is the per-cc amount.",
      },
      {
        q: "Does it work for vans, lorries and motorcycles?",
        a: "No. It covers motor cars, SUVs and station wagons under tariff heading 87.03. Vans, buses, lorries and motorcycles sit under other headings with their own excise rates and, for some, different customs duty. Using a car rate for them would give a wrong answer, so the calculator does not offer them.",
      },
    ],
    sources: [SL.excise2027, SL.tariff, SL.pixampTax],
    guide: {
      slug: "sri-lanka-vehicle-import-taxes-explained",
      label: "Sri Lanka vehicle import taxes explained",
    },
  },
  {
    id: "compare",
    path: "/sri-lanka-vehicle-tax-comparison",
    name: "Sri Lanka vehicle tax comparison",
    h1: "Sri Lanka vehicle tax comparison: two or three cars side by side",
    seoTitle: "Sri Lanka Vehicle Tax Comparison: Cars Side by Side",
    description:
      "Compare the import tax on two or three cars in Sri Lanka side by side: petrol, hybrid, plug-in, e-SMART and electric, on the January 2027 rates.",
    keyword: "Sri Lanka vehicle tax comparison",
    keywords: [
      "Sri Lanka vehicle tax comparison",
      "petrol vs hybrid tax Sri Lanka",
      "electric car import tax Sri Lanka",
      "compare car import duty Sri Lanka",
      "1500cc hybrid tax Sri Lanka",
    ],
    answer:
      "This tool compares the Sri Lankan import tax on two or three cars at once. Set the CIF value, fuel type, engine or motor size and age for each, and read every levy side by side. It answers the question a price list cannot: whether the cheaper car abroad is still the cheaper car once it has been taxed.",
    summary: "Two or three cars, every levy side by side.",
    steps: [
      "Each car is taxed separately, on the same rates and in the same order as the import tax calculator.",
      "The fixed excise duty is where most cars separate, because it depends on the engine or motor and not on the price.",
      "Luxury tax starts at a CIF value of Rs 5 million for petrol and diesel, Rs 5.5 million for hybrids, and Rs 6 million for electric and e-SMART cars.",
      "VAT and the social security levy are charged on top of the excise, so a difference in excise grows by another 20.5%.",
      "The car that lands lowest is the one with the smallest CIF value plus tax.",
    ],
    faqs: [
      {
        q: "Which fuel type pays the least import tax?",
        a: "It depends on the size and the price. In the worked example on this page, at the same CIF value, the 80kW electric car under a year old pays the least and the 1,798cc hybrid the most. Change the sizes and the order can change too, because the excise bands step up sharply at set limits.",
      },
      {
        q: "Why does a 1,500cc car beat a 1,501cc car?",
        a: 'The excise bands are worded "exceeding" one figure "but not exceeding" the next, and the rate of the band applies to every cc of the engine. A petrol car of exactly 1,500cc pays Rs 4,450 per cc on all of it. One cc more moves the whole engine to Rs 5,150 per cc.',
      },
      {
        q: "Should I compare cars at the same CIF value?",
        a: "Compare them at the CIF value each one will really carry. Using one figure for both shows the effect of the tax bands alone, which is useful for understanding the rules. Using each car's own value shows which one costs less to land, which is the decision most people are making.",
      },
      {
        q: "Does a lower tax bill mean a lower cost to own?",
        a: "Not by itself. The comparison stops at the port. It does not include fuel or charging, insurance, servicing, battery condition or what the car will be worth later. Two cars that land within a few hundred thousand rupees of each other are better separated on those points than on the tax.",
      },
    ],
    sources: [SL.excise2027, SL.tariff, SL.pixampTax],
    guide: {
      slug: "importing-hybrids-and-evs-to-sri-lanka",
      label: "Importing hybrids and EVs to Sri Lanka",
    },
  },
  {
    id: "regime",
    path: "/sri-lanka-vehicle-tax-2026-vs-2027",
    name: "Sri Lanka vehicle tax 2026 vs 2027",
    h1: "Sri Lanka vehicle tax 2026 vs 2027: the surcharge against the new excise",
    seoTitle: "Sri Lanka Vehicle Tax 2026 vs 2027: Compare Any Car",
    description:
      "See what the January 2027 change does to one car: the 50% customs surcharge ended, 10% was added to excise duty, and the totals barely moved.",
    keyword: "Sri Lanka vehicle tax 2026 vs 2027",
    keywords: [
      "Sri Lanka vehicle tax 2026 vs 2027",
      "vehicle tax change January 2027 Sri Lanka",
      "vehicle import surcharge removed",
      "10% excise duty vehicles Sri Lanka",
      "new vehicle tax Sri Lanka 2027",
    ],
    answer:
      "This tool taxes the same car twice: once on the rules of December 2026, with the 50% surcharge on customs duty, and once on the rules from 1 January 2027, with 10% added to the excise duty. For cars the two almost cancel out. The total falls by about 0.6% of the CIF value.",
    summary: "The same car taxed in December and in January.",
    steps: [
      "In December 2026 customs duty was 30% of CIF, and the surcharge was half of that duty again, which is 15% of CIF.",
      "From 1 January 2027 the surcharge is gone. The excise duty has the same rupee rates as before, plus 10%.",
      "That 10% is charged on the CIF value plus 15%, plus the 30% customs duty. It comes to 14.5% of CIF.",
      "The 0.5% of CIF between them also drops out of the base for VAT and the social security levy, which brings the saving to about 0.6% of CIF.",
      "The luxury tax thresholds and rates are the same on both sides.",
    ],
    faqs: [
      {
        q: "Did vehicle tax go down in January 2027?",
        a: "Slightly, for cars that paid the surcharge. On a car with a CIF value of Rs 4.8 million, the total tax is Rs 28,920 lower than in December 2026. That is small beside the movement of the yen, freight or the price of the car, so it will rarely be visible in an asking price.",
      },
      {
        q: "Is customs duty now 40%?",
        a: "No. Customs duty on cars stays at 30%. The added 10% is part of the excise duty, which is a separate tax under a separate Act. Some headlines on 1 January 2027 described it as a rise in customs duty from 30% to 40%, and that is not what the gazette says.",
      },
      {
        q: "Who still pays the old rates?",
        a: "The excise order came into force on 1 January 2027. The surcharge order covered the period to 31 December 2026. Which set applies to a car that arrived in December and was cleared in January is a question for Sri Lanka Customs or your clearing agent, because neither gazette sets out that case.",
      },
      {
        q: "Can the rates change again?",
        a: "Yes. Excise and surcharge orders are made by gazette and can take effect at once. In 2026 the surcharge was imposed in May, extended in August and ended in December. Check the Ministry of Finance gazette list on the day you commit to a car, and again before you open the letter of credit.",
      },
    ],
    sources: [SL.excise2027, SL.surchargeAugust, SL.tariff, SL.pixampTax],
    guide: {
      slug: SRI_LANKA_PILLAR_SLUG,
      label: "Sri Lanka vehicle import rules: the full guide",
    },
  },
  {
    id: "age",
    path: "/sri-lanka-vehicle-age-limit-calculator",
    name: "Sri Lanka vehicle age limit calculator",
    h1: "Sri Lanka vehicle age limit calculator",
    seoTitle: "Sri Lanka Vehicle Age Limit Calculator for Imports",
    description:
      "Check whether a car is young enough to import to Sri Lanka, and the last date its bill of lading can carry, from the month it was manufactured.",
    keyword: "Sri Lanka vehicle age limit calculator",
    keywords: [
      "Sri Lanka vehicle age limit calculator",
      "3 year age limit car import Sri Lanka",
      "vehicle age limit Sri Lanka import",
      "bill of lading date vehicle import",
      "used car import age Sri Lanka",
    ],
    answer:
      "This calculator checks a vehicle against Sri Lanka's import age limit: three years for a car. Age runs from the date of manufacture to the date on the bill of lading, so the clock stops when the vehicle is shipped, not when it arrives. Enter both to see the last shipping date that qualifies.",
    summary: "The last bill of lading date for any build month.",
    steps: [
      "The date of manufacture comes from the manufacturer's certificate or the export inspection certificate.",
      "If the certificate gives a month, the vehicle counts as made on the 15th of that month.",
      "If it gives only a year, the vehicle counts as made on 15 January of that year, which makes it as old as it could be.",
      "Age is the time from that date to the date of the bill of lading, or the airway bill for air freight.",
      "A car over three years old needs an import control licence. The tariff guide marks those licences as suspended.",
    ],
    faqs: [
      {
        q: "Does the registration year abroad matter?",
        a: "No. The regulations count from the date of manufacture, not the date of first registration. A Japanese car first registered in March may have been built the previous November, and it is the November date that counts. Ask for the production month before you commit, because auction sheets usually show the registration year.",
      },
      {
        q: "What if the ship is delayed?",
        a: "A delay after loading does not matter, because the age is fixed by the bill of lading date. A delay before loading does. If a car has only a few weeks to spare and misses its sailing, the next bill of lading may carry a date past the limit. Leave room for at least one missed vessel.",
      },
      {
        q: "What happens if a car is over the limit?",
        a: "It cannot be cleared without an import control licence. A vehicle brought in against the regulations has to be re-exported within 90 days of the Customs declaration, and the importer pays every cost of sending it back. That makes the production month one of the first things to confirm, not the last.",
      },
      {
        q: "Is the age limit the same for every vehicle?",
        a: "No. Motor cars and motorcycles have a three-year limit, and goods vehicles of up to five tonnes gross weight have four years. Buses, heavier lorries and special-purpose vehicles have their own lines in the tariff. Check the exact tariff code with your clearing agent for anything that is not a car.",
      },
    ],
    sources: [SL.importRegs, SL.tariff, SL.pixampAge],
    guide: {
      slug: "vehicle-import-age-limits-by-country",
      label: "Vehicle import age limits by country",
    },
  },
  {
    id: "late-fee",
    path: "/sri-lanka-vehicle-registration-late-fee-calculator",
    name: "Sri Lanka vehicle registration late fee calculator",
    h1: "Sri Lanka vehicle registration late fee calculator",
    seoTitle: "Sri Lanka Vehicle Registration Late Fee Calculator",
    description:
      "Find your 90-day registration deadline for an imported vehicle in Sri Lanka and the late fee after it: 3% of CIF a month, up to 45%, no waiver.",
    keyword: "Sri Lanka vehicle registration late fee",
    keywords: [
      "Sri Lanka vehicle registration late fee",
      "90 day vehicle registration rule Sri Lanka",
      "DMT late fee imported vehicle",
      "3% late fee CIF vehicle",
      "vehicle registration deadline Sri Lanka",
    ],
    answer:
      "An imported vehicle must be registered with the Department of Motor Traffic within 90 days of its Customs declaration. After that the fee is 3% of the CIF value for each month, up to 45%, with no waiver. Enter the two dates and the CIF value to see the deadline and the fee.",
    summary: "The 90-day deadline and the cost of missing it.",
    steps: [
      "The 90 days run from the date of the Customs declaration, the CUSDEC, not from the day the car leaves the port.",
      "Each month past the deadline costs 3% of the CIF value.",
      "Any part of a month counts as a whole one. This calculator counts months as 30-day blocks.",
      "The fee adds up in a straight line. It does not compound.",
      "It stops at 45% of the CIF value, which is reached in the fifteenth month.",
    ],
    faqs: [
      {
        q: "Whose name must the vehicle be registered in?",
        a: "For a vehicle imported for sale by an importer registered with the Department of Motor Traffic, it is the buyer's name. For a vehicle imported for personal use, it is the importer's own name. That is why unsold trade stock is exposed: until there is a buyer to register it to, the 90 days keep running.",
      },
      {
        q: "Can the late fee be waived?",
        a: "No. The regulation says no waiver of the monthly late fee will be granted under any circumstances, and that the vehicle will not be registered until the fee is paid. Delays at the port or in collecting documents do not stop the clock, so the time has to be planned for before the car arrives.",
      },
      {
        q: "Is the fee charged on the CIF value or the landed cost?",
        a: "On the CIF value, which is the figure in box 46 of the Customs declaration. Import tax is not part of the sum. On a car with a CIF value of Rs 5 million, one day late costs Rs 150,000, the same as a full month late, because part-months count as whole ones.",
      },
      {
        q: "What does the Department of Motor Traffic ask for?",
        a: "Its first-registration page lists the MTA-2 application form, identification, photographs, the Customs registration and duty assessment notice, the cancelled foreign registration or export certificate with an English copy, and a taxpayer identification number with an affidavit. A mortgaged vehicle also needs the finance documents. Confirm the current list with the department before you go.",
      },
    ],
    sources: [SL.importRegs, SL.dmt, SL.pixampRegister],
    guide: {
      slug: "sri-lanka-car-import-documents-explained",
      label: "Sri Lanka car import documents explained",
    },
  },
  {
    id: "loan",
    path: "/sri-lanka-vehicle-loan-calculator",
    name: "Sri Lanka vehicle loan calculator",
    h1: "Sri Lanka vehicle loan calculator: the deposit, the cap and the repayment",
    seoTitle: "Sri Lanka Vehicle Loan Calculator: Deposit and LTV",
    description:
      "See the largest loan a Sri Lankan lender can give on a vehicle, the deposit you need and the monthly repayment, under the Central Bank's 2026 caps.",
    keyword: "Sri Lanka vehicle loan calculator",
    keywords: [
      "Sri Lanka vehicle loan calculator",
      "vehicle leasing calculator Sri Lanka",
      "loan to value ratio vehicle Sri Lanka",
      "40% LTV car loan Sri Lanka",
      "vehicle lease down payment Sri Lanka",
    ],
    answer:
      "This calculator shows how much a Sri Lankan lender may advance on a vehicle and how much cash you have to find. Under the Central Bank's directions of May 2026, the cap is 40% of the value for a car not yet registered, and 60% for a commercial vehicle or one registered here for over a year.",
    summary: "The loan cap, the deposit and the repayment.",
    steps: [
      "A car, SUV, van or three-wheeler that is unregistered, or registered for less than a year, can be financed up to 40% of its value.",
      "A commercial vehicle in the same position can be financed up to 60%.",
      "Any vehicle registered and used in Sri Lanka for more than one year can be financed up to 60%.",
      "The deposit is the rest of the value. Registration, insurance and the lender's fees come on top.",
      "The repayment is a level monthly amount on a reducing balance, at the interest rate you enter.",
    ],
    faqs: [
      {
        q: "How is the vehicle valued for a loan?",
        a: "The Central Bank's directions of November 2026 set it out. A brand-new vehicle uses the authorised agent's tax invoice. A reconditioned import uses the dealer's tax invoice or the Customs clearance value. A registered vehicle uses a professional valuer. A lender may not value one materially above earlier valuations.",
      },
      {
        q: "Can a lender offer more than the cap?",
        a: "No. The cap is the maximum for licensed banks, licensed finance companies and registered leasing companies. A lender can offer less, and many will, depending on your income, the vehicle and its age. Treat the figure here as the ceiling, not as an offer.",
      },
      {
        q: "Why is the interest rate left to me?",
        a: "Because lenders set their own rates and change them often. The 14% shown is only an example to start the sum. The Central Bank raised its policy rate to 9.00% in November 2026, and lending rates sit above that. Ask each lender for the annual effective rate and enter that figure.",
      },
      {
        q: "Does the cap apply to a car I am importing myself?",
        a: "Yes, if you borrow against it from a licensed lender. An imported car that has not been registered in Sri Lanka falls in the 40% group. Your lender also has to value it by the rules above, so ask which document it will use before you rely on a figure.",
      },
    ],
    sources: [SL.ltvDirections, SL.valuationDirections, SL.policyRate],
    guide: {
      slug: SRI_LANKA_PILLAR_SLUG,
      label: "Sri Lanka vehicle import rules: the full guide",
    },
  },
];

export function getSriLankaTool(id: SriLankaToolId): SriLankaTool {
  const tool = SRI_LANKA_TOOLS.find((t) => t.id === id);
  if (!tool) throw new Error(`Unknown Sri Lanka tool: ${id}`);
  return tool;
}
