// The UK car licence weight limit, applied to one car.
//
// A category B licence gained on or after 1 January 1997 covers vehicles up to
// 3,500 kg maximum authorised mass, or 4,250 kg if the vehicle is zero-emission.
// Source: https://www.gov.uk/driving-licence-categories (read 31 December 2026).
//
// The note is per car, never per market: it belongs to a vehicle heavy enough
// to need it, so it reads the dossier's `grossWeightKg` and does not sit in the
// destination registry, where it would appear on every car offered to the UK.

export const UK_CAR_LICENCE_LIMIT_KG = 3500;
export const UK_CAR_LICENCE_LIMIT_ZERO_EMISSION_KG = 4250;
export const UK_LICENCE_SOURCE =
  "https://www.gov.uk/driving-licence-categories";

/** A rated weight typed by hand, as whole kilograms. Null when unusable. */
export function parseGrossWeightKg(value: unknown): number | null {
  const kg = Math.round(
    Number(String(value ?? "").replace(/,|\s|kg$/gi, "") || Number.NaN),
  );
  // Outside this range it is a typo or another unit (3.55 tonnes), and a wrong
  // weight would put a wrong licence statement on a public page.
  return kg >= 500 && kg <= 20000 ? kg : null;
}

function isZeroEmission(fuelSystem: string): boolean {
  return (
    /electric|hydrogen|fuel cell/i.test(fuelSystem) &&
    !/hybrid|petrol|diesel|plug-in|range/i.test(fuelSystem)
  );
}

/** The licence note for this car in the UK, or null when a car licence covers it. */
export function ukLicenceNote(
  grossWeightKg: unknown,
  fuelSystem = "",
): string | null {
  const kg = parseGrossWeightKg(grossWeightKg);
  const limit = isZeroEmission(fuelSystem)
    ? UK_CAR_LICENCE_LIMIT_ZERO_EMISSION_KG
    : UK_CAR_LICENCE_LIMIT_KG;
  if (kg === null || kg <= limit) return null;
  const n = (value: number) => value.toLocaleString("en-GB");
  return `This car is rated at ${n(kg)} kg fully loaded. If you passed your UK car test on or after 1 January 1997, your licence stops at ${n(limit)} kg, so you need category C1 to drive it.`;
}
