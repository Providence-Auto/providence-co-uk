/**
 * Sri Lanka vehicle import tax: the engine behind the calculators and
 * comparison tools (src/config/sri-lanka-tools.ts).
 *
 * Pure and framework-free. Every rate below is transcribed from a government
 * publication, checked on SRI_LANKA_RATES_CHECKED:
 *
 *   • Excise: Gazette Extraordinary 2521/43 (31 December 2026), an Order under
 *     section 3 of the Excise (Special Provisions) Act No. 13 of 1989, in force
 *     from 1 January 2027. Each car rate is the earlier unit rate "and 10%".
 *   • Customs duty, VAT, SSCL, luxury tax, and the order the levies are
 *     calculated in: Sri Lanka Customs, National Imports Tariff Guide 2026.
 *   • The 2026 surcharge: Gazette Extraordinary 2501/88, 50% of the customs
 *     duty, 15 August to 31 December 2026.
 *
 * Two readings the gazette does not spell out, and which the pages must say:
 *   1. "and 10%" is applied to the tariff guide's own excise value,
 *      CIF + 15% of CIF + customs duty. (The same order raises the lines that
 *      were already percentages by exactly ten points: 200% → 210%, 240% →
 *      250%, 300% → 310%, 150% → 160%.)
 *   2. A petrol car of 1,000 cc or less has two figures, per unit "or" per cc.
 *      The higher is used.
 *
 * Cars over three years old are not priced: they need an import control
 * licence the tariff guide marks as suspended.
 */

export const SRI_LANKA_RATES_CHECKED = "2027-01-01";

export const CUSTOMS_DUTY_RATE = 0.3;
export const SURCHARGE_2026_RATE = 0.5;
export const VAT_RATE = 0.18;
export const SSCL_RATE = 0.025;
/** The ad valorem part of the excise duty from 1 January 2027. */
export const EXCISE_AD_VALOREM_2027 = 0.1;
/** Notional uplift on CIF in the tariff guide's excise value formula. */
export const EXCISE_VALUE_UPLIFT = 0.15;
/** Notional uplift on CIF in the tariff guide's VAT and SSCL formula. */
export const VAT_VALUE_UPLIFT = 0.1;

export type Powertrain =
  | "petrol"
  | "diesel"
  | "petrol-hybrid"
  | "diesel-hybrid"
  | "petrol-phev"
  | "diesel-phev"
  | "ev"
  | "esmart-petrol"
  | "esmart-diesel";

/** The two age bands a car can be imported in. */
export type AgeBand = "under-1" | "1-to-3";

/** Which rules to price under. */
export type TaxRegime = "2027" | "2026-surcharge";

export type PowertrainMeta = {
  id: Powertrain;
  label: string;
  /** What the excise band is measured in. */
  unit: "cc" | "kW";
  luxury: { threshold: number; rate: number };
};

export const POWERTRAINS: readonly PowertrainMeta[] = [
  {
    id: "petrol",
    label: "Petrol",
    unit: "cc",
    luxury: { threshold: 5_000_000, rate: 1 },
  },
  {
    id: "petrol-hybrid",
    label: "Petrol hybrid",
    unit: "cc",
    luxury: { threshold: 5_500_000, rate: 0.8 },
  },
  {
    id: "petrol-phev",
    label: "Petrol plug-in hybrid",
    unit: "cc",
    luxury: { threshold: 5_500_000, rate: 0.8 },
  },
  {
    id: "esmart-petrol",
    label: "e-SMART hybrid (petrol generator)",
    unit: "kW",
    luxury: { threshold: 6_000_000, rate: 0.6 },
  },
  {
    id: "ev",
    label: "Electric",
    unit: "kW",
    luxury: { threshold: 6_000_000, rate: 0.6 },
  },
  {
    id: "diesel",
    label: "Diesel",
    unit: "cc",
    luxury: { threshold: 5_000_000, rate: 1.2 },
  },
  {
    id: "diesel-hybrid",
    label: "Diesel hybrid",
    unit: "cc",
    luxury: { threshold: 5_500_000, rate: 0.9 },
  },
  {
    id: "diesel-phev",
    label: "Diesel plug-in hybrid",
    unit: "cc",
    luxury: { threshold: 5_500_000, rate: 0.9 },
  },
  {
    id: "esmart-diesel",
    label: "e-SMART hybrid (diesel generator)",
    unit: "kW",
    luxury: { threshold: 6_000_000, rate: 0.6 },
  },
];

export function powertrainMeta(id: Powertrain): PowertrainMeta {
  const meta = POWERTRAINS.find((p) => p.id === id);
  if (!meta) throw new Error(`Unknown powertrain: ${id}`);
  return meta;
}

/** A band runs from above the previous `upTo` to this one, inclusive. */
export type CcBand = { upTo: number; perCc?: number; perUnit?: number };
export type KwBand = { upTo: number; under1: number; to3: number };

const NO_LIMIT = Number.POSITIVE_INFINITY;

export const CC_BANDS: Record<
  | "petrol"
  | "diesel"
  | "petrol-hybrid"
  | "diesel-hybrid"
  | "petrol-phev"
  | "diesel-phev",
  readonly CcBand[]
> = {
  petrol: [
    { upTo: 1000, perCc: 2450, perUnit: 1_992_000 },
    { upTo: 1300, perCc: 3850 },
    { upTo: 1500, perCc: 4450 },
    { upTo: 1600, perCc: 5150 },
    { upTo: 1800, perCc: 6400 },
    { upTo: 2000, perCc: 7700 },
    { upTo: 2500, perCc: 8450 },
    { upTo: 2750, perCc: 9650 },
    { upTo: 3000, perCc: 10_850 },
    { upTo: 4000, perCc: 12_050 },
    { upTo: NO_LIMIT, perCc: 13_300 },
  ],
  diesel: [
    { upTo: 1500, perCc: 5550 },
    { upTo: 1600, perCc: 6950 },
    { upTo: 1800, perCc: 8300 },
    { upTo: 2500, perCc: 9650 },
    { upTo: 2750, perCc: 10_850 },
    { upTo: 3000, perCc: 12_050 },
    { upTo: 4000, perCc: 13_300 },
    { upTo: NO_LIMIT, perCc: 14_500 },
  ],
  "petrol-hybrid": [
    { upTo: 1000, perUnit: 1_810_900 },
    { upTo: 1300, perCc: 2750 },
    { upTo: 1500, perCc: 3450 },
    { upTo: 1600, perCc: 4800 },
    { upTo: 1800, perCc: 6300 },
    { upTo: 2000, perCc: 6900 },
    { upTo: 2500, perCc: 7250 },
    { upTo: 2750, perCc: 8450 },
    { upTo: 3000, perCc: 9650 },
    { upTo: 4000, perCc: 10_850 },
    { upTo: NO_LIMIT, perCc: 12_050 },
  ],
  "petrol-phev": [
    { upTo: 1000, perUnit: 1_810_900 },
    { upTo: 1300, perCc: 2750 },
    { upTo: 1500, perCc: 3450 },
    { upTo: 1600, perCc: 4800 },
    { upTo: 1800, perCc: 6250 },
    { upTo: 2000, perCc: 6900 },
    { upTo: 2500, perCc: 7250 },
    { upTo: 2750, perCc: 8450 },
    { upTo: 3000, perCc: 9650 },
    { upTo: 4000, perCc: 10_850 },
    { upTo: NO_LIMIT, perCc: 12_050 },
  ],
  "diesel-hybrid": [
    { upTo: 1500, perCc: 4150 },
    { upTo: 1600, perCc: 5550 },
    { upTo: 1800, perCc: 6900 },
    { upTo: 2000, perCc: 8350 },
    { upTo: 2500, perCc: 8450 },
    { upTo: 2750, perCc: 9650 },
    { upTo: 3000, perCc: 10_850 },
    { upTo: 4000, perCc: 12_050 },
    { upTo: NO_LIMIT, perCc: 13_300 },
  ],
  "diesel-phev": [
    { upTo: 1500, perCc: 4150 },
    { upTo: 1600, perCc: 5550 },
    { upTo: 1800, perCc: 6900 },
    { upTo: 2000, perCc: 8300 },
    { upTo: 2500, perCc: 8450 },
    { upTo: 2750, perCc: 9650 },
    { upTo: 3000, perCc: 10_850 },
    { upTo: 4000, perCc: 12_050 },
    { upTo: NO_LIMIT, perCc: 13_300 },
  ],
};

export const KW_BANDS: Record<
  "ev" | "esmart-petrol" | "esmart-diesel",
  readonly KwBand[]
> = {
  ev: [
    { upTo: 50, under1: 18_100, to3: 36_200 },
    { upTo: 100, under1: 24_100, to3: 36_200 },
    { upTo: 200, under1: 36_200, to3: 60_400 },
    { upTo: NO_LIMIT, under1: 96_600, to3: 132_800 },
  ],
  "esmart-petrol": [
    { upTo: 50, under1: 30_770, to3: 43_440 },
    { upTo: 100, under1: 40_970, to3: 43_440 },
    { upTo: 200, under1: 41_630, to3: 63_420 },
    { upTo: NO_LIMIT, under1: 111_090, to3: 139_440 },
  ],
  "esmart-diesel": [
    { upTo: 50, under1: 36_920, to3: 52_130 },
    { upTo: 100, under1: 49_160, to3: 52_130 },
    { upTo: 200, under1: 49_960, to3: 76_100 },
    { upTo: NO_LIMIT, under1: 133_310, to3: 167_330 },
  ],
};

export type VehicleInput = {
  /** CIF value in Sri Lankan rupees, as Customs assesses it. */
  cif: number;
  powertrain: Powertrain;
  /** Engine capacity in cc, or motor power in kW for an EV or e-SMART car. */
  size: number;
  age: AgeBand;
};

export type UnitExcise = {
  amount: number;
  /** The working, e.g. "1,496 cc × Rs 3,450". */
  working: string;
};

const num = (n: number) => Math.round(n).toLocaleString("en-GB");
/** "Rs 1,234,567", with a minus sign for a negative figure. */
export function formatLkr(n: number): string {
  const rounded = Math.round(n);
  return `${rounded < 0 ? "−" : ""}Rs ${num(Math.abs(rounded))}`;
}

/** The fixed part of the excise duty: per unit, per cc or per kW. */
export function unitExcise(
  input: Pick<VehicleInput, "powertrain" | "size" | "age">,
): UnitExcise {
  const { powertrain, size, age } = input;
  if (
    powertrain === "ev" ||
    powertrain === "esmart-petrol" ||
    powertrain === "esmart-diesel"
  ) {
    const band = KW_BANDS[powertrain].find((b) => size <= b.upTo);
    if (!band) throw new Error("No kW band");
    const rate = age === "under-1" ? band.under1 : band.to3;
    return {
      amount: size * rate,
      working: `${num(size)} kW × Rs ${num(rate)}`,
    };
  }

  const band = CC_BANDS[powertrain].find((b) => size <= b.upTo);
  if (!band) throw new Error("No cc band");
  const byCc = band.perCc === undefined ? 0 : band.perCc * size;
  const byUnit = band.perUnit ?? 0;
  if (byUnit >= byCc) {
    return { amount: byUnit, working: `Rs ${num(byUnit)} per car` };
  }
  return {
    amount: byCc,
    working: `${num(size)} cc × Rs ${num(band.perCc ?? 0)}`,
  };
}

export type TaxBreakdown = {
  cif: number;
  customsDuty: number;
  surcharge: number;
  unitExcise: number;
  unitExciseWorking: string;
  adValoremExcise: number;
  luxuryTax: number;
  vat: number;
  sscl: number;
  totalTax: number;
  /** CIF plus every tax above. Excludes VEL, Customs fees, bank and agent. */
  landed: number;
  /** Tax as a share of CIF, e.g. 2.06 for 206%. */
  taxToCif: number;
};

export function calculateTax(
  input: VehicleInput,
  regime: TaxRegime = "2027",
): TaxBreakdown {
  const { cif } = input;
  const customsDuty = cif * CUSTOMS_DUTY_RATE;
  const surcharge =
    regime === "2026-surcharge" ? customsDuty * SURCHARGE_2026_RATE : 0;
  const unit = unitExcise(input);
  const adValoremExcise =
    regime === "2027"
      ? EXCISE_AD_VALOREM_2027 * (cif * (1 + EXCISE_VALUE_UPLIFT) + customsDuty)
      : 0;
  const { threshold, rate } = powertrainMeta(input.powertrain).luxury;
  const luxuryTax = Math.max(0, cif - threshold) * rate;
  const vatBase =
    cif * (1 + VAT_VALUE_UPLIFT) +
    customsDuty +
    unit.amount +
    adValoremExcise +
    surcharge;
  const vat = vatBase * VAT_RATE;
  const sscl = vatBase * SSCL_RATE;
  const totalTax =
    customsDuty +
    surcharge +
    unit.amount +
    adValoremExcise +
    luxuryTax +
    vat +
    sscl;
  return {
    cif,
    customsDuty,
    surcharge,
    unitExcise: unit.amount,
    unitExciseWorking: unit.working,
    adValoremExcise,
    luxuryTax,
    vat,
    sscl,
    totalTax,
    landed: cif + totalTax,
    taxToCif: cif > 0 ? totalTax / cif : 0,
  };
}

// ── Dates ───────────────────────────────────────────────────────────────────
// ISO dates in, UTC arithmetic throughout, so a reader's time zone can never
// move a deadline by a day.

const DAY_MS = 86_400_000;

export function parseIsoDate(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(y, mo - 1, d));
  return date.getUTCFullYear() === y &&
    date.getUTCMonth() === mo - 1 &&
    date.getUTCDate() === d
    ? date
    : null;
}

export function toIso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * DAY_MS);
}

/** Same day N years on; 29 February falls back to 28 February. */
export function addYears(date: Date, years: number): Date {
  const y = date.getUTCFullYear() + years;
  const out = new Date(Date.UTC(y, date.getUTCMonth(), date.getUTCDate()));
  return out.getUTCMonth() === date.getUTCMonth()
    ? out
    : new Date(Date.UTC(y, date.getUTCMonth() + 1, 0));
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

// ── The registration late fee ───────────────────────────────────────────────
// Imports and Exports (Control) Regulations No. 01 of 2025, regulation 6.4.

export const REGISTRATION_WINDOW_DAYS = 90;
export const LATE_FEE_MONTHLY_RATE = 0.03;
export const LATE_FEE_CAP_RATE = 0.45;

export type LateFee = {
  deadline: Date;
  daysLate: number;
  monthsCharged: number;
  rate: number;
  fee: number;
  capped: boolean;
};

/**
 * A part-month counts as a full month, so months are 30-day blocks rounded up.
 * Returns null when the registration date is before the declaration.
 */
export function lateFee(
  cusdec: Date,
  registered: Date,
  cif: number,
): LateFee | null {
  if (registered < cusdec) return null;
  const deadline = addDays(cusdec, REGISTRATION_WINDOW_DAYS);
  const daysLate = Math.max(
    0,
    Math.round((registered.getTime() - deadline.getTime()) / DAY_MS),
  );
  const monthsCharged = Math.ceil(daysLate / 30);
  const uncapped = monthsCharged * LATE_FEE_MONTHLY_RATE;
  // Rounded so 15 × 0.03 reads as the cap itself, not a float above it.
  const rate = Math.min(Number(uncapped.toFixed(4)), LATE_FEE_CAP_RATE);
  return {
    deadline,
    daysLate,
    monthsCharged,
    rate,
    fee: cif * rate,
    capped: uncapped >= LATE_FEE_CAP_RATE - 1e-9,
  };
}

// ── The age limit ───────────────────────────────────────────────────────────
// Regulations 7 and 14: age runs from the date of manufacture to the date of
// the bill of lading or airway bill. A certificate that gives a month counts
// from the 15th; one that gives only a year counts from 15 January.

export type AgeCategory = "car" | "motorcycle" | "light-goods";

export const AGE_LIMITS: Record<AgeCategory, { label: string; years: number }> =
  {
    car: { label: "Car, SUV or station wagon", years: 3 },
    motorcycle: { label: "Motorcycle", years: 3 },
    "light-goods": {
      label: "Goods vehicle up to 5 tonnes gross weight",
      years: 4,
    },
  };

/** `month` is 1–12, or null when the certificate shows only a year. */
export function deemedManufactureDate(
  year: number,
  month: number | null,
): Date {
  return new Date(Date.UTC(year, (month ?? 1) - 1, 15));
}

export type AgeCheck = {
  manufactured: Date;
  lastLading: Date;
  withinLimit: boolean;
  /** Days of margin before the limit; negative once it has passed. */
  daysToSpare: number;
  /** Cars only: under a year old sits in the lower per-kW excise column. */
  underOneYear: boolean;
};

export function checkAge(
  manufactured: Date,
  lading: Date,
  category: AgeCategory,
): AgeCheck | null {
  if (lading < manufactured) return null;
  const lastLading = addYears(manufactured, AGE_LIMITS[category].years);
  return {
    manufactured,
    lastLading,
    withinLimit: lading <= lastLading,
    daysToSpare: Math.round((lastLading.getTime() - lading.getTime()) / DAY_MS),
    underOneYear: lading <= addYears(manufactured, 1),
  };
}

// ── Vehicle finance ─────────────────────────────────────────────────────────
// Central Bank of Sri Lanka Act Directions No. 01 of 2026, effective
// 25 May 2026, as amended by No. 03 of 2026 (valuation).

export type FinanceClass = "commercial" | "other";
export type FinanceStatus = "new-to-road" | "over-1-year";

export function maxLoanToValue(
  vehicleClass: FinanceClass,
  status: FinanceStatus,
): number {
  if (status === "over-1-year") return 0.6;
  return vehicleClass === "commercial" ? 0.6 : 0.4;
}

/** Level monthly repayment on a reducing balance. */
export function monthlyRepayment(
  principal: number,
  annualRatePct: number,
  months: number,
): number {
  if (principal <= 0 || months <= 0) return 0;
  const r = annualRatePct / 100 / 12;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - (1 + r) ** -months);
}
