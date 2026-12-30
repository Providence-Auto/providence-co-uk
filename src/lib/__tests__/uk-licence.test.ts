import { describe, expect, it } from "vitest";
import { parseGrossWeightKg, ukLicenceNote } from "@/lib/uk-licence";

describe("ukLicenceNote", () => {
  it("speaks up only above the car licence limit", () => {
    expect(ukLicenceNote(3550, "Petrol")).toContain("3,550 kg");
    expect(ukLicenceNote(3550, "Petrol")).toContain("category C1");
    expect(ukLicenceNote(3500, "Petrol")).toBeNull();
    expect(ukLicenceNote(null, "Petrol")).toBeNull();
    expect(ukLicenceNote(undefined)).toBeNull();
  });

  it("gives a zero-emission car the higher limit, and a hybrid the lower", () => {
    expect(ukLicenceNote(4000, "Electric")).toBeNull();
    expect(ukLicenceNote(4300, "Electric")).toContain("4,250 kg");
    expect(ukLicenceNote(4000, "Plug-in hybrid electric")).toContain(
      "3,500 kg",
    );
  });
});

describe("parseGrossWeightKg", () => {
  it("reads what an admin types and refuses other units", () => {
    expect(parseGrossWeightKg("3,550 kg")).toBe(3550);
    expect(parseGrossWeightKg(3550)).toBe(3550);
    expect(parseGrossWeightKg("3.55")).toBeNull();
    expect(parseGrossWeightKg("")).toBeNull();
    expect(parseGrossWeightKg("heavy")).toBeNull();
  });
});
