import { describe, expect, it } from "vitest";
import {
  registrationDateForMonth,
  VRT_TABLE_2022,
  VRT_TABLE_2027,
  vrtBandGroups,
  vrtCharge,
  vrtTableFor,
} from "@/lib/ireland-vrt";

// Written out again from the sources rather than read from the module, so a
// typo in either place fails.
// 2022: Revenue, "Applying the tax". 2027: Finance (No. 2) Act 2026, s.53.
// [upper CO₂ limit, 2022 %, 2022 minimum, 2027 %, 2027 minimum]
const PUBLISHED = [
  [50, 7, 140, 7, 140],
  [80, 9, 180, 9, 180],
  [85, 9.75, 195, 10.75, 215],
  [90, 10.5, 210, 11.5, 230],
  [95, 11.25, 225, 12.25, 245],
  [100, 12, 240, 13, 260],
  [105, 12.75, 255, 13.75, 275],
  [110, 13.5, 270, 14.5, 290],
  [115, 15.25, 305, 16.25, 325],
  [120, 16, 320, 17, 340],
  [125, 16.75, 335, 17.75, 355],
  [130, 17.5, 350, 18.5, 370],
  [135, 19.25, 385, 20.25, 405],
  [140, 20, 400, 21, 420],
  [145, 21.5, 430, 22.5, 450],
  [150, 25, 500, 26, 520],
  [155, 27.5, 550, 28.5, 570],
  [170, 30, 600, 31, 620],
  [190, 35, 700, 36, 720],
  [Number.POSITIVE_INFINITY, 41, 820, 42, 840],
];

describe.each([
  ["2022", VRT_TABLE_2022, 1, 2],
  ["2027", VRT_TABLE_2027, 3, 4],
] as const)("the VRT table from 1 January %s", (_, table, pct, min) => {
  it("matches the published rates and minimums", () => {
    expect(table.bands).toHaveLength(20);
    table.bands.forEach((band, i) => {
      expect(band.maxCo2).toBe(PUBLISHED[i][0]);
      expect(band.rate).toBeCloseTo(PUBLISHED[i][pct] / 100, 10);
      expect(band.minimum).toBe(PUBLISHED[i][min]);
    });
  });

  it("sets every minimum at the rate on a €2,000 OMSP", () => {
    for (const band of table.bands) {
      expect(band.minimum).toBeCloseTo(band.rate * 2000, 6);
    }
  });

  it("includes the upper limit in each band and starts the next just above", () => {
    table.bands.slice(0, -1).forEach((band, i) => {
      expect(vrtCharge(20000, band.maxCo2, table).rate).toBe(band.rate);
      expect(vrtCharge(20000, band.maxCo2 + 0.1, table).rate).toBe(
        table.bands[i + 1].rate,
      );
    });
  });
});

it("raises bands 3 to 20 by exactly one point and leaves bands 1 and 2", () => {
  VRT_TABLE_2027.bands.forEach((band, i) => {
    const rise = band.rate - VRT_TABLE_2022.bands[i].rate;
    expect(rise).toBeCloseTo(i < 2 ? 0 : 0.01, 10);
  });
});

describe("the registration date picks the table", () => {
  it.each([
    ["2022-01-01", VRT_TABLE_2022],
    ["2026-12-31", VRT_TABLE_2022],
    ["2027-01-01", VRT_TABLE_2027],
    ["2028-06-15", VRT_TABLE_2027],
  ])("%s", (date, table) => {
    expect(vrtTableFor(date)).toBe(table);
  });

  it("turns over between December 2026 and January 2027", () => {
    expect(registrationDateForMonth(2027, 1)).toBe("2027-01-01");
    expect(vrtTableFor(registrationDateForMonth(2026, 12)).year).toBe(2026);
    expect(vrtTableFor(registrationDateForMonth(2027, 1)).year).toBe(2027);
  });
});

describe("vrtCharge", () => {
  it("charges the band's share of the OMSP", () => {
    expect(vrtCharge(30000, 110, VRT_TABLE_2022).amount).toBeCloseTo(4050, 6);
    expect(vrtCharge(30000, 110, VRT_TABLE_2027).amount).toBeCloseTo(4350, 6);
    expect(vrtCharge(70000, 205, VRT_TABLE_2027).amount).toBeCloseTo(29400, 6);
  });

  it("charges the band's minimum when that is greater", () => {
    expect(vrtCharge(1000, 205, VRT_TABLE_2027)).toMatchObject({
      amount: 840,
      minimumApplied: true,
    });
    expect(vrtCharge(2500, 205, VRT_TABLE_2027)).toMatchObject({
      amount: 1050,
      minimumApplied: false,
    });
  });

  it("charges nothing before an OMSP is entered", () => {
    expect(vrtCharge(0, 110, VRT_TABLE_2027).amount).toBe(0);
  });
});

// The euro figures quoted in the Irish pages and guides. If a rate changes,
// this fails and names the copy that has to change with it.
describe("the worked examples in the copy", () => {
  const vrt = (omsp: number, co2: number) =>
    vrtCharge(omsp, co2, VRT_TABLE_2027).amount;

  it.each([
    ["hybrid at 100 g/km, €20,000 OMSP", 20000, 100, 2600],
    ["UK-built hatchback at 110 g/km, €20,000 OMSP", 20000, 110, 2900],
    ["EU-built premium at 150 g/km, €20,000 OMSP", 20000, 150, 5200],
    ["95 g/km hybrid, €25,000 OMSP", 25000, 95, 3062.5],
    ["145 g/km diesel SUV, €25,000 OMSP", 25000, 145, 5625],
    ["195 g/km performance car, €25,000 OMSP", 25000, 195, 10500],
    ["97 g/km diesel, €20,000 OMSP", 20000, 97, 2600],
    ["the same diesel converted to 123.5 g/km", 20000, 123.5, 3550],
  ])("%s", (_, omsp, co2, expected) => {
    expect(vrt(omsp, co2)).toBeCloseTo(expected, 6);
  });
});

it("condenses the 20 bands into the display rows", () => {
  const rows = vrtBandGroups(VRT_TABLE_2027).map((r) => [
    r.co2,
    r.rate,
    r.onTwentyK,
  ]);
  expect(rows).toEqual([
    ["0 – 50", "7%", "€1,400"],
    ["51 – 80", "9%", "€1,800"],
    ["81 – 90", "10.75 – 11.5%", "~€2,225"],
    ["91 – 100", "12.25 – 13%", "~€2,525"],
    ["101 – 110", "13.75 – 14.5%", "~€2,825"],
    ["111 – 120", "16.25 – 17%", "~€3,325"],
    ["121 – 135", "17.75 – 20.25%", "~€3,800"],
    ["136 – 150", "21 – 26%", "~€4,700"],
    ["151 – 170", "28.5 – 31%", "~€5,950"],
    ["171 – 190", "36%", "€7,200"],
    ["Over 190", "42%", "€8,400"],
  ]);
});
