// Irish Vehicle Registration Tax: the Category A (passenger car) CO₂ charge,
// dated by the day the car is registered in Ireland. The NOx levy is separate.
//
// Section 132(3), Finance Act 1992, Table 1. Each band is a percentage of the
// OMSP or a minimum charge, "whichever is the greater".
//
//  - From 1 January 2022: Revenue, "Applying the tax" (page published 21 July
//    2026, checked 29 December 2026).
//    https://www.revenue.ie/en/vrt/calculating-vrt/applying-tax.aspx
//  - From 1 January 2027: Finance (No. 2) Act 2026, section 53, read from the
//    Bill as passed (No. 98c of 2026), signed 22 December 2026. Checked
//    29 December 2026; Revenue had not yet published its own 2027 table.
//    https://data.oireachtas.ie/ie/oireachtas/bill/2026/98/eng/ver_c/b98c26d.pdf
//
// When a Budget changes the rates, add a table here. Never edit an old one: a
// car's registration date decides which applies.

export interface VrtBand {
  /** Upper CO₂ limit in g/km, inclusive. */
  maxCo2: number;
  /** Share of the OMSP: 0.145 is 14.5%. */
  rate: number;
  /** Minimum charge in euro. */
  minimum: number;
}

export interface VrtTable {
  /** First registration date the table applies to, YYYY-MM-DD. */
  from: string;
  /** The year the rates are known by, for labels ("2027 rates"). */
  year: number;
  bands: readonly VrtBand[];
}

/** Upper CO₂ limit, rate in per cent, minimum in euro. */
type Row = readonly [maxCo2: number, percent: number, minimum: number];

const bands = (rows: readonly Row[]): VrtBand[] =>
  rows.map(([maxCo2, percent, minimum]) => ({
    maxCo2,
    rate: percent / 100,
    minimum,
  }));

const TOP = Number.POSITIVE_INFINITY;

export const VRT_TABLE_2022: VrtTable = {
  from: "2022-01-01",
  year: 2026,
  bands: bands([
    [50, 7, 140],
    [80, 9, 180],
    [85, 9.75, 195],
    [90, 10.5, 210],
    [95, 11.25, 225],
    [100, 12, 240],
    [105, 12.75, 255],
    [110, 13.5, 270],
    [115, 15.25, 305],
    [120, 16, 320],
    [125, 16.75, 335],
    [130, 17.5, 350],
    [135, 19.25, 385],
    [140, 20, 400],
    [145, 21.5, 430],
    [150, 25, 500],
    [155, 27.5, 550],
    [170, 30, 600],
    [190, 35, 700],
    [TOP, 41, 820],
  ]),
};

export const VRT_TABLE_2027: VrtTable = {
  from: "2027-01-01",
  year: 2027,
  bands: bands([
    [50, 7, 140],
    [80, 9, 180],
    [85, 10.75, 215],
    [90, 11.5, 230],
    [95, 12.25, 245],
    [100, 13, 260],
    [105, 13.75, 275],
    [110, 14.5, 290],
    [115, 16.25, 325],
    [120, 17, 340],
    [125, 17.75, 355],
    [130, 18.5, 370],
    [135, 20.25, 405],
    [140, 21, 420],
    [145, 22.5, 450],
    [150, 26, 520],
    [155, 28.5, 570],
    [170, 31, 620],
    [190, 36, 720],
    [TOP, 42, 840],
  ]),
};

/** Newest first. */
const VRT_TABLES: readonly VrtTable[] = [VRT_TABLE_2027, VRT_TABLE_2022];

/**
 * The table in force on a registration date (YYYY-MM-DD). Dates are compared as
 * strings, so no timezone can move a car across 1 January.
 */
export function vrtTableFor(registrationDate: string): VrtTable {
  return VRT_TABLES.find((t) => registrationDate >= t.from) ?? VRT_TABLE_2022;
}

/** The registration date for a calendar month, where only the month is known. */
export function registrationDateForMonth(year: number, month: number): string {
  return `${year}-${String(month).padStart(2, "0")}-01`;
}

export interface VrtCharge {
  amount: number;
  rate: number;
  minimum: number;
  /** True when the band's minimum is charged instead of the percentage. */
  minimumApplied: boolean;
}

/** The CO₂ charge: the band's share of the OMSP, or its minimum if greater. */
export function vrtCharge(
  omsp: number,
  co2: number,
  table: VrtTable,
): VrtCharge {
  const band =
    table.bands.find((b) => co2 <= b.maxCo2) ??
    table.bands[table.bands.length - 1];
  const byRate = omsp * band.rate;
  // No OMSP entered yet is not a car worth €0, so it carries no minimum.
  const minimumApplied = omsp > 0 && byRate < band.minimum;
  return {
    amount: minimumApplied ? band.minimum : byRate,
    rate: band.rate,
    minimum: band.minimum,
    minimumApplied,
  };
}

/**
 * Last registration date for the battery-electric relief (up to €5,000), as
 * extended by the Finance (No. 2) Act 2026, section 54.
 */
export const EV_VRT_RELIEF_END = "31 December 2028";

// ─── Condensed table for display ─────────────────────────────────────────────

export interface VrtBandGroup {
  co2: string;
  rate: string;
  typical: string;
  onTwentyK: string;
  tone: "low" | "mid" | "high";
}

const GROUPS: readonly {
  co2: string;
  upTo: number;
  typical: string;
  tone: VrtBandGroup["tone"];
}[] = [
  {
    co2: "0 – 50",
    upTo: 50,
    typical: "Battery EV, plug-in hybrid",
    tone: "low",
  },
  { co2: "51 – 80", upTo: 80, typical: "Efficient full hybrid", tone: "low" },
  { co2: "81 – 90", upTo: 90, typical: "Hybrid / small petrol", tone: "low" },
  { co2: "91 – 100", upTo: 100, typical: "Small modern petrol", tone: "mid" },
  { co2: "101 – 110", upTo: 110, typical: "Mid-size petrol", tone: "mid" },
  {
    co2: "111 – 120",
    upTo: 120,
    typical: "Larger petrol / small diesel",
    tone: "mid",
  },
  {
    co2: "121 – 135",
    upTo: 135,
    typical: "Diesel saloon / compact SUV",
    tone: "mid",
  },
  { co2: "136 – 150", upTo: 150, typical: "Mid-size SUV", tone: "high" },
  {
    co2: "151 – 170",
    upTo: 170,
    typical: "Large SUV / large diesel",
    tone: "high",
  },
  {
    co2: "171 – 190",
    upTo: 190,
    typical: "Large premium SUV / V6",
    tone: "high",
  },
  {
    co2: "Over 190",
    upTo: TOP,
    typical: "Performance / luxury / 4x4",
    tone: "high",
  },
];

/**
 * The 20 bands condensed to 11 rows. A row covering several bands shows the
 * range of rates, and the mid-point of that range on a €20,000 OMSP.
 */
export function vrtBandGroups(table: VrtTable): VrtBandGroup[] {
  let floor = 0;
  return GROUPS.map(({ co2, upTo, typical, tone }) => {
    const rates = table.bands
      .filter((b) => b.maxCo2 > floor && b.maxCo2 <= upTo)
      .map((b) => Number((b.rate * 100).toFixed(2)));
    floor = upTo;
    const low = rates[0];
    const high = rates[rates.length - 1];
    const euro = Math.round(((low + high) / 2) * 200).toLocaleString("en-IE");
    return {
      co2,
      rate: low === high ? `${low}%` : `${low} – ${high}%`,
      typical,
      onTwentyK: low === high ? `€${euro}` : `~€${euro}`,
      tone,
    };
  });
}
