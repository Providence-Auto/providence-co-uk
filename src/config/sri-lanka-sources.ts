// ─────────────────────────────────────────────────────────────────────────────
// Sri Lanka vehicle import rules: the sources, in one list.
//
// The guides, the calculators and the news stories in this cluster cite the
// same dozen gazettes and directions. They all read them from here, so a moved
// PDF is one edit. Every link was opened, and the document read, on
// 1 January 2027.
// ─────────────────────────────────────────────────────────────────────────────

import type { NewsSource } from "@/config/news";

const treasury = (id: string) => `https://www.treasury.gov.lk/api/file/${id}`;
const cbsl = (path: string) => `https://www.cbsl.gov.lk/${path}`;

const MOF = "Ministry of Finance, Sri Lanka";
const CBSL = "Central Bank of Sri Lanka";

export const SL = {
  // ── Gazettes and official documents ───────────────────────────────────────
  excise2027: {
    label:
      "Gazette Extraordinary 2521/43: excise duty on vehicles from 1 January 2027",
    href: treasury("81003c12-9777-4923-b93b-2e3ad09bdea8"),
    publisher: MOF,
  },
  surchargeAugust: {
    label:
      "Gazette Extraordinary 2501/88: the 50% surcharge, 15 August to 31 December 2026",
    href: treasury("1cd1a221-5c6f-49b9-9e60-519fa156c9f8"),
    publisher: MOF,
  },
  surchargeMay: {
    label: "Gazette Extraordinary 2488/56: the surcharge of 16 May 2026",
    href: treasury("b5fee09e-8b6d-419e-9b52-54eb0927979e"),
    publisher: MOF,
  },
  customsFees: {
    label: "Gazette Extraordinary 2493/02: Customs declaration fees",
    href: treasury("dce992ba-973b-4662-b351-5a73df2f7b2a"),
    publisher: MOF,
  },
  gazetteList: {
    label: "Acts, gazettes and circulars",
    href: "https://www.treasury.gov.lk/acts-gazettes-circulars",
    publisher: MOF,
  },
  tariff: {
    label: "National Imports Tariff Guide 2026: rates and tax formulas",
    href: "https://www.customs.gov.lk/customs-tariff/import-tariff/",
    publisher: "Sri Lanka Customs",
  },
  exchangeRates: {
    label: "Customs rates of exchange, 28 December 2026 to 3 January 2027",
    href: "https://www.customs.gov.lk/wp-content/uploads/2026/12/er28122026.pdf",
    publisher: "Sri Lanka Customs",
  },
  exchangeRatesPage: {
    label: "Weekly exchange rates",
    href: "https://www.customs.gov.lk/customs-tariff/exchange-rates/",
    publisher: "Sri Lanka Customs",
  },
  vehiclePortal: {
    label: "Vehicle verification portal",
    href: "https://services.customs.gov.lk/vehicles",
    publisher: "Sri Lanka Customs",
  },
  importRegs: {
    label:
      "Imports and Exports (Control) Regulations No. 01 of 2025 (copy of the signed text)",
    href: "https://economynext.com/wp-content/uploads/2025/01/2421-04-vehicle-imports-gazette-EN.pdf",
    publisher: "Ministry of Finance, hosted by EconomyNext",
  },
  inspectionNotice: {
    label: "Notice on authorised pre-shipment inspection agencies",
    href: "https://www.imexport.gov.lk/images/Notices/Authorized_Inspection_Notice.pdf",
    publisher: "Department of Imports and Exports Control",
  },
  dmt: {
    label: "First registration of a motor vehicle",
    href: "https://dmt.gov.lk/index.php?option=com_content&view=article&id=14&Itemid=116&lang=en",
    publisher: "Department of Motor Traffic",
  },
  ltvDirections: {
    label: "Central Bank of Sri Lanka Act Directions No. 01 of 2026",
    href: cbsl(
      "sites/default/files/cbslweb_documents/laws/CBSL_Act_Directions_No_1_of_2026_e.pdf",
    ),
    publisher: CBSL,
  },
  valuationDirections: {
    label: "Central Bank of Sri Lanka Act Directions No. 03 of 2026",
    href: cbsl(
      "sites/default/files/cbslweb_documents/laws/CBSL_Act_Directions_No_3_of_2026_e.pdf",
    ),
    publisher: CBSL,
  },
  externalSector: {
    label: "External sector performance, November 2026",
    href: cbsl("en/news/external-sector-performance-november-2026"),
    publisher: CBSL,
  },
  policyRate: {
    label: "Monetary policy review No. 6 of 2026",
    href: cbsl("en/news/monetary-policy-review-no-6-of-2026"),
    publisher: CBSL,
  },
  advanceGazette: {
    label:
      "Gazette Extraordinary 2493/39: import payment regulations No. 06 of 2026",
    href: "https://imexport.gov.lk/images/pdf/gazette/english/2493-39_E.pdf",
    publisher: "Department of Imports and Exports Control",
  },
  newswireTin: {
    label: "TIN certificate compulsory for key transactions",
    href: "https://www.newswire.lk/w0i6",
    publisher: "Newswire",
  },
  newswireTinExempt: {
    label: "Finance Ministry notice on TIN certificates, 4 November 2026",
    href: "https://www.newswire.lk/2026/11/04/tin-certificate-not-required-to-open-bank-accounts-or-renew-vehicle-revenue-licences-finance-ministry/",
    publisher: "Newswire",
  },
  cabinetPayments: {
    label: "Cabinet decision on import payment regulations, 6 July 2026",
    href: "https://www.cabinetoffice.gov.lk/cab/index.php?option=com_content&view=article&id=16&Itemid=49&lang=en&dID=14052",
    publisher: "Office of the Cabinet of Ministers",
  },

  // ── Reporting and independent calculations ────────────────────────────────
  onlankaExcise: {
    label: "Sri Lanka revises vehicle excise duty rates from 1 January 2027",
    href: "https://www.onlanka.com/news/sri-lanka-revises-vehicle-excise-duty-rates-from-january-1-2027.html",
    publisher: "Onlanka",
  },
  pixampTax: {
    label: "Sri Lanka vehicle import tax changes, January 2027",
    href: "https://pixamp.lk/blog/posts/sri-lanka-vehicle-import-tax-changes-january-2027/",
    publisher: "PiXAMP",
  },
  pixampRegister: {
    label: "Registering an imported vehicle: the 90-day rule",
    href: "https://pixamp.lk/blog/posts/registering-an-imported-vehicle-sri-lanka-dmt-90-day-rule/",
    publisher: "PiXAMP",
  },
  pixampValue: {
    label: "How Sri Lanka Customs values a used car",
    href: "https://pixamp.lk/blog/posts/how-sri-lanka-customs-values-a-used-car-2026/",
    publisher: "PiXAMP",
  },
  pixampAge: {
    label: "How Sri Lanka Customs calculates vehicle age",
    href: "https://pixamp.lk/blog/posts/how-sri-lanka-customs-calculates-vehicle-age-2026/",
    publisher: "PiXAMP",
  },
  newswirePrices: {
    label: "Vehicle prices to rise within weeks? Importers' association speaks",
    href: "https://www.newswire.lk/2027/01/01/vehicle-prices-to-rise-within-weeks-importers-association-speaks-out/",
    publisher: "Newswire",
  },
  asianMirrorPrices: {
    label: "Vehicle prices set to rise under new tax revision",
    href: "https://asianmirror.lk/news/vehicle-prices-set-to-rise-under-new-tax-revision/",
    publisher: "Asian Mirror",
  },
  adaPrices: {
    label: "Importers on vehicle prices after the January tax change",
    href: "https://adaderana.lk/news/254218",
    publisher: "Ada Derana",
  },
  newswireInspection: {
    label: "Five inspection agencies approved for used vehicle imports",
    href: "https://www.newswire.lk/2026/12/31/new-move-to-ease-used-vehicle-imports-5-inspection-agencies-approved/",
    publisher: "Newswire",
  },
  ftInspection: {
    label:
      "Government authorises five more agencies to inspect vehicle imports",
    href: "https://www.ft.lk/business/Govt-authorises-five-more-agencies-to-inspect-vehicle-imports/34-802288",
    publisher: "Daily FT",
  },
  ftBattery: {
    label: "Newsprint, certain batteries PAL-exempt from 1 January",
    href: "https://www.ft.lk/front-page/Newsprint-certain-batteries-PAL-exempt-from-1-Jan/44-802062",
    publisher: "Daily FT",
  },
  onlankaBattery: {
    label: "Sri Lanka removes PAL on newsprint and selected batteries",
    href: "https://www.onlanka.com/news/sri-lanka-removes-pal-on-newsprint-and-selected-batteries-from-january-2027.html",
    publisher: "Onlanka",
  },
  newspapersBattery: {
    label: "Vehicle battery duty report, corrected on 28 December 2026",
    href: "https://www.lankanewspapers.com/2026/12/27/sri-lanka-removes-customs-duty-on-all-vehicle-batteries-from-january-1-2027",
    publisher: "Lanka Newspapers",
  },
  newswireTyres: {
    label: "New quality standards for car and three-wheeler tyres",
    href: "https://www.newswire.lk/2026/10/02/new-import-quality-standards-for-car-and-three-wheeler-tyres-from-january-2027/",
    publisher: "Newswire",
  },
  economynextTyres: {
    label: "Lawmakers raise cronyism fears over tyre import controls",
    href: "https://economynext.com/sri-lanka-lawmakers-raise-cronyism-fears-over-rushed-tyre-import-controls-289012/",
    publisher: "EconomyNext",
  },
  economynextImf: {
    label: "Sri Lanka to scrap extra vehicle import duty by end-2026",
    href: "https://economynext.com/sri-lanka-to-scrap-extra-vehicle-import-duty-by-end-2026-delays-permit-cancellation-291907/",
    publisher: "EconomyNext",
  },
  economynextRate: {
    label: "Central Bank raises key policy rate and reserve ratio",
    href: "https://economynext.com/sri-lanka-central-bank-raises-key-policy-rate-srr-citing-high-inflation-credit-growth-290692/",
    publisher: "EconomyNext",
  },
  economynextCredit: {
    label: "Nearly a quarter of loans backed by vehicles and gold",
    href: "https://economynext.com/nearly-a-quarter-of-sri-lankas-financial-sector-loans-backed-by-vehicles-gold-report-286238/",
    publisher: "EconomyNext",
  },
  economynextRupee: {
    label: "Sri Lanka rupee closes 2026 at 334.15/35 to the US dollar",
    href: "https://economynext.com/sri-lanka-rupee-closes-weaker-at-334-15-35-to-us-dollar-spot-bond-yields-steady-294286/",
    publisher: "EconomyNext",
  },
  newswireRupee: {
    label: "Sri Lankan rupee in 2026: winners and losers",
    href: "https://www.newswire.lk/2026/12/31/sri-lankan-rupee-in-2026-winners-and-losers/",
    publisher: "Newswire",
  },
  ftRegistrations: {
    label: "Vehicle registrations slump to 15-month low in November",
    href: "https://www.ft.lk/business/Vehicle-registrations-slump-to-15-month-low-in-Nov/34-801647",
    publisher: "Daily FT",
  },
  mirrorRegistrations: {
    label: "Vehicle market loses steam in November",
    href: "https://www.dailymirror.lk/business/Vehicle-market-loses-steam-as-registrations-slide-further-in-November/215-357871",
    publisher: "Daily Mirror",
  },
  ceylonWireImports: {
    label: "Vehicle import bill may reach US$2.4 billion in 2026",
    href: "https://ceylonwirenews.lk/sri-lankas-vehicle-import-bill-may-reach-us2-4-billion-in-2026-cbsl-governor/",
    publisher: "Ceylon Wire",
  },
  adaRevenue: {
    label: "Rs 411.1 billion in vehicle excise in ten months",
    href: "https://adaderana.lk/news/252795",
    publisher: "Ada Derana",
  },
  ftRevenue: {
    label: "Vehicle excise duty revenue rises 18% to Rs 411.1 billion",
    href: "https://www.ft.lk/front-page/Vehicle-excise-duty-revenue-rises-18-to-Rs-411-1-b-in-first-10-months/44-801139",
    publisher: "Daily FT",
  },
  mirrorRevenue: {
    label: "Vehicle excise revenue rises 18%",
    href: "https://www.dailymirror.lk/latest-news/Vehicle-excise-revenue-rises-18-to-Rs-411-1-billion/342-356562",
    publisher: "Daily Mirror",
  },
  lnwCmta: {
    label: "CMTA calls for an end to the 15% used-vehicle concession",
    href: "https://lankanewsweb.net/archives/291207/rs-120-billion-revenue-leak-puts-vehicle-tax-policy-under-fire-cmta-demands-abolition-of-15-used-vehicle-depreciation-concession-in-2027-budget/",
    publisher: "Lanka News Web",
  },
  sundayTimesWto: {
    label: "Government to revise tax on used-vehicle imports",
    href: "https://www.sundaytimes.lk/260705/news/govt-to-revise-tax-on-used-vehicle-imports-after-us-complaint-to-wto-648427.html",
    publisher: "The Sunday Times, Sri Lanka",
  },
  mirrorValuation: {
    label: "New rules on vehicle valuations for loans and leases",
    href: "https://www.dailymirror.lk/breaking-news/CBSL-introduces-new-rules-on-vehicle-valuations-for-loans-and-leases/108-355416",
    publisher: "Daily Mirror",
  },
  srilankaMirrorPrices: {
    label: "Dealers and the used-vehicle valuation dispute",
    href: "https://srilankamirror.com/biz/did-car-dealers-slash-vehicle-prices-after-the-tax-loophole-was-exposed/",
    publisher: "Sri Lanka Mirror",
  },
  adaTin: {
    label: "TIN certificate requirement postponed",
    href: "https://adaderana.lk/news/251146",
    publisher: "Ada Derana",
  },
  adaBudget: {
    label: "Budget 2027: live coverage of the speech",
    href: "https://adaderana.lk/news/251513",
    publisher: "Ada Derana",
  },
  waltexBudget: {
    label: "Budget 2027 and vehicle prices in Sri Lanka",
    href: "https://motors.waltex.com/news/budget-2027-vehicle-prices-sri-lanka/",
    publisher: "Waltex Motors",
  },
  teplBudget: {
    label: "Budget 2027: automotive",
    href: "https://tepl.lk/budget-2027/automotive/",
    publisher: "TEPL",
  },
  islandPlates: {
    label: "Committee orders probe into plate and licence delays",
    href: "https://island.lk/committee-orders-probe-into-delays-in-number-plates-driving-licences/",
    publisher: "The Island",
  },
  newswirePlates: {
    label: "Driving licence cards and number plates pending",
    href: "https://www.newswire.lk/2026/10/16/over-1-6-million-driving-licence-cards-and-vehicle-number-plates-pending-issuance/",
    publisher: "Newswire",
  },
  lnwPlates: {
    label: "DMT aims to clear licence and plate backlogs by mid-2027",
    href: "https://lankanewsweb.net/archives/282910/dmt-aims-to-clear-driving-licence-and-number-plate-backlogs-by-mid-2027/",
    publisher: "Lanka News Web",
  },
  conventusPayments: {
    label: "Sri Lanka import payment rules: the 2026 gazette",
    href: "https://conventuslaw.com/report/sri-lanka-import-payment-rules-new-2026-gazette-guide/",
    publisher: "Conventus Law",
  },
  taxadvisor: {
    label: "Taxes on vehicle imports",
    href: "https://www.taxadvisor.lk/article/vehicles",
    publisher: "TaxAdvisor.lk",
  },
} as const satisfies Record<string, NewsSource>;
