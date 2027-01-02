import { describe, expect, it } from "vitest";
import {
  CC_BANDS,
  calculateTax,
  checkAge,
  deemedManufactureDate,
  formatLkr,
  KW_BANDS,
  lateFee,
  maxLoanToValue,
  monthlyRepayment,
  POWERTRAINS,
  parseIsoDate,
  toIso,
  unitExcise,
  type VehicleInput,
} from "@/lib/sri-lanka-import-tax";

const day = (iso: string) => {
  const d = parseIsoDate(iso);
  if (!d) throw new Error(iso);
  return d;
};

// Worked totals published by an independent Sri Lankan calculator (PiXAMP,
// 1 January 2027), which include Rs 19,000 of fixed charges this engine leaves
// out. Agreeing to the rupee on both regimes checks the formula, the order the
// levies are applied in and the luxury tax together.
const FIXED = 19_000;
const PUBLISHED: [string, VehicleInput, number, number][] = [
  [
    "petrol hybrid 1,496cc",
    { cif: 4_800_000, powertrain: "petrol-hybrid", size: 1496, age: "1-to-3" },
    14_723_446,
    14_694_526,
  ],
  [
    "petrol 996cc",
    { cif: 4_800_000, powertrain: "petrol", size: 996, age: "under-1" },
    11_444_641,
    11_415_721,
  ],
  [
    "electric 80kW",
    { cif: 4_800_000, powertrain: "ev", size: 80, age: "under-1" },
    10_827_440,
    10_798_520,
  ],
  [
    "e-SMART petrol 80kW",
    { cif: 4_800_000, powertrain: "esmart-petrol", size: 80, age: "under-1" },
    12_453_708,
    12_424_788,
  ],
  [
    "petrol hybrid over the luxury threshold",
    { cif: 8_000_000, powertrain: "petrol-hybrid", size: 1496, age: "under-1" },
    22_380_246,
    22_332_046,
  ],
  [
    "petrol hybrid well over it",
    {
      cif: 12_000_000,
      powertrain: "petrol-hybrid",
      size: 1496,
      age: "under-1",
    },
    32_651_246,
    32_578_946,
  ],
];

describe("calculateTax", () => {
  it.each(PUBLISHED)("matches the published total for %s", (_, v, old, now) => {
    expect(calculateTax(v, "2026-surcharge").landed + FIXED).toBeCloseTo(
      old,
      -1,
    );
    expect(calculateTax(v, "2027").landed + FIXED).toBeCloseTo(now, -1);
  });

  it("makes the new 10% worth 14.5% of CIF, against 15% for the surcharge", () => {
    const v = PUBLISHED[0][1];
    expect(calculateTax(v).adValoremExcise / v.cif).toBeCloseTo(0.145, 10);
    expect(calculateTax(v, "2026-surcharge").surcharge / v.cif).toBeCloseTo(
      0.15,
      10,
    );
  });

  it("adds up: every line sums to the total", () => {
    for (const { id, unit } of POWERTRAINS) {
      const t = calculateTax({
        cif: 7_500_000,
        powertrain: id,
        size: unit === "cc" ? 1490 : 110,
        age: "1-to-3",
      });
      const sum =
        t.customsDuty +
        t.surcharge +
        t.unitExcise +
        t.adValoremExcise +
        t.luxuryTax +
        t.vat +
        t.sscl;
      expect(t.totalTax, id).toBeCloseTo(sum, 4);
      expect(t.landed, id).toBeCloseTo(t.cif + sum, 4);
    }
  });
});

describe("unitExcise", () => {
  it("keeps the exact upper figure in the lower band, as the gazette words it", () => {
    const at = (size: number) =>
      unitExcise({ powertrain: "petrol", size, age: "1-to-3" }).amount;
    expect(at(1500)).toBe(1500 * 4450);
    expect(at(1501)).toBe(1501 * 5150);
  });

  it("uses the higher of the two figures for a petrol car up to 1,000cc", () => {
    const at = (size: number) =>
      unitExcise({ powertrain: "petrol", size, age: "1-to-3" }).amount;
    expect(at(658)).toBe(1_992_000);
    expect(at(996)).toBe(996 * 2450);
  });

  it("charges a small petrol hybrid per car, whatever its exact capacity", () => {
    const at = (size: number) =>
      unitExcise({ powertrain: "petrol-hybrid", size, age: "under-1" }).amount;
    expect(at(657)).toBe(1_810_900);
    expect(at(1000)).toBe(1_810_900);
  });

  it("moves an EV to the higher column after its first year", () => {
    const at = (age: "under-1" | "1-to-3") =>
      unitExcise({ powertrain: "ev", size: 100, age }).amount;
    expect(at("under-1")).toBe(2_410_000);
    expect(at("1-to-3")).toBe(3_620_000);
  });

  it("has bands that rise in order and never leave a gap", () => {
    for (const bands of [
      ...Object.values(CC_BANDS),
      ...Object.values(KW_BANDS),
    ]) {
      const tops = bands.map((b) => b.upTo);
      expect([...tops].sort((a, b) => a - b)).toEqual(tops);
      expect(tops.at(-1)).toBe(Number.POSITIVE_INFINITY);
    }
  });
});

describe("lateFee", () => {
  const cif = 5_000_000;
  const cusdec = day("2027-01-04");

  it("charges nothing up to and including day 90", () => {
    const fee = lateFee(cusdec, day("2027-04-04"), cif);
    expect(fee && toIso(fee.deadline)).toBe("2027-04-04");
    expect(fee?.fee).toBe(0);
  });

  it("charges a full month for one day late", () => {
    const fee = lateFee(cusdec, day("2027-04-05"), cif);
    expect(fee?.monthsCharged).toBe(1);
    expect(fee?.fee).toBeCloseTo(150_000, 6);
  });

  it("caps at 45% of CIF from the fifteenth month", () => {
    const fee = lateFee(cusdec, day("2029-01-01"), cif);
    expect(fee?.capped).toBe(true);
    expect(fee?.rate).toBe(0.45);
    expect(fee?.fee).toBe(2_250_000);
  });

  it("rejects a registration before the declaration", () => {
    expect(lateFee(cusdec, day("2027-01-01"), cif)).toBeNull();
  });
});

describe("checkAge", () => {
  it("counts a month-only certificate from the 15th", () => {
    const made = deemedManufactureDate(2024, 2);
    expect(toIso(made)).toBe("2024-02-15");
    const ok = checkAge(made, day("2027-02-15"), "car");
    expect(ok?.withinLimit).toBe(true);
    expect(ok?.daysToSpare).toBe(0);
    expect(checkAge(made, day("2027-02-16"), "car")?.withinLimit).toBe(false);
  });

  it("counts a year-only certificate from 15 January", () => {
    expect(toIso(deemedManufactureDate(2024, null))).toBe("2024-01-15");
  });

  it("gives a light goods vehicle four years", () => {
    const made = deemedManufactureDate(2023, 6);
    expect(checkAge(made, day("2027-01-10"), "car")?.withinLimit).toBe(false);
    expect(checkAge(made, day("2027-01-10"), "light-goods")?.withinLimit).toBe(
      true,
    );
  });

  it("rejects a bill of lading dated before the car was made", () => {
    expect(
      checkAge(deemedManufactureDate(2027, 3), day("2027-01-10"), "car"),
    ).toBeNull();
  });
});

describe("finance", () => {
  it("follows Directions No. 01 of 2026", () => {
    expect(maxLoanToValue("other", "new-to-road")).toBe(0.4);
    expect(maxLoanToValue("commercial", "new-to-road")).toBe(0.6);
    expect(maxLoanToValue("other", "over-1-year")).toBe(0.6);
    expect(maxLoanToValue("commercial", "over-1-year")).toBe(0.6);
  });

  it("amortises on a reducing balance", () => {
    expect(monthlyRepayment(1_200_000, 0, 12)).toBe(100_000);
    // 1,000,000 at 12% over 12 months: the textbook 88,848.79
    expect(monthlyRepayment(1_000_000, 12, 12)).toBeCloseTo(88_848.79, 1);
  });
});

describe("helpers", () => {
  it("formats rupees and rejects impossible dates", () => {
    expect(formatLkr(14_675_526.4)).toBe("Rs 14,675,526");
    expect(formatLkr(-28_920)).toBe("−Rs 28,920");
    expect(parseIsoDate("2027-02-30")).toBeNull();
    expect(parseIsoDate("nonsense")).toBeNull();
  });
});
