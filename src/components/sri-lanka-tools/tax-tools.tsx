"use client";

import { Plus, X } from "lucide-react";
import { useState } from "react";
import {
  calculateTax,
  formatLkr,
  powertrainMeta,
  type TaxBreakdown,
  type VehicleInput,
} from "@/lib/sri-lanka-import-tax";
import { Lines, Notice, Result, ToolCard, VehicleFields } from "./fields";

const START: VehicleInput = {
  cif: 4_800_000,
  powertrain: "petrol-hybrid",
  size: 1496,
  age: "1-to-3",
};

const ready = (v: VehicleInput) => v.cif > 0 && v.size > 0;
const MISSING = "Enter a CIF value and an engine or motor size to see the tax.";

/** One car, every levy, on the rates in force from 1 January 2027. */
export function TaxCalculator() {
  const [car, setCar] = useState(START);
  const t = calculateTax(car);
  return (
    <ToolCard label="Sri Lanka vehicle import tax calculator">
      <div className="grid gap-5 sm:grid-cols-2">
        <VehicleFields value={car} onChange={setCar} />
      </div>
      <div className="mt-6 space-y-4">
        {ready(car) ? (
          <>
            <Result
              label="Total import tax"
              value={formatLkr(t.totalTax)}
              note={`${Math.round(t.taxToCif * 100)}% of the CIF value. Car and tax together: ${formatLkr(t.landed)}.`}
            />
            <Lines
              rows={[
                {
                  label: "Customs duty, 30% of CIF",
                  value: formatLkr(t.customsDuty),
                },
                {
                  label: `Excise duty, ${t.unitExciseWorking}`,
                  value: formatLkr(t.unitExcise),
                },
                {
                  label: "Excise duty, the added 10%",
                  value: formatLkr(t.adValoremExcise),
                },
                { label: "Luxury tax", value: formatLkr(t.luxuryTax) },
                { label: "VAT, 18%", value: formatLkr(t.vat) },
                {
                  label: "Social security levy, 2.5%",
                  value: formatLkr(t.sscl),
                },
                {
                  label: "CIF value plus tax",
                  value: formatLkr(t.landed),
                  strong: true,
                },
              ]}
            />
          </>
        ) : (
          <Notice>{MISSING}</Notice>
        )}
      </div>
    </ToolCard>
  );
}

const plain = (n: number) => Math.round(n).toLocaleString("en-GB");

const LEVIES: { label: string; get: (t: TaxBreakdown) => number }[] = [
  { label: "CIF value", get: (t) => t.cif },
  { label: "Customs duty", get: (t) => t.customsDuty },
  { label: "Excise duty", get: (t) => t.unitExcise + t.adValoremExcise },
  { label: "Luxury tax", get: (t) => t.luxuryTax },
  { label: "VAT", get: (t) => t.vat },
  { label: "SSCL", get: (t) => t.sscl },
  { label: "Total tax", get: (t) => t.totalTax },
  { label: "Car plus tax", get: (t) => t.landed },
];

const COMPARE_START: VehicleInput[] = [
  START,
  { cif: 4_800_000, powertrain: "ev", size: 80, age: "under-1" },
];

/** Two or three cars side by side, the same levies in the same order. */
export function TaxComparison() {
  const [cars, setCars] = useState(
    COMPARE_START.map((car, i) => ({ key: i, car })),
  );
  const [nextKey, setNextKey] = useState(2);
  const allReady = cars.every(({ car }) => ready(car));
  const taxes = cars.map(({ car }) => calculateTax(car));
  const landed = taxes.map((t) => t.landed);
  const lowest = Math.min(...landed);
  const gap = Math.max(...landed) - lowest;
  const winner = landed.indexOf(lowest);

  return (
    <ToolCard label="Sri Lanka vehicle tax comparison">
      <div
        className={`grid gap-4 ${cars.length === 3 ? "lg:grid-cols-3" : "sm:grid-cols-2"}`}
      >
        {cars.map(({ key, car }, i) => (
          <fieldset
            key={key}
            className="min-w-0 space-y-4 rounded-2xl border border-black/8 bg-white p-4 sm:p-5"
          >
            <legend className="sr-only">Car {i + 1}</legend>
            <div className="flex min-h-11 items-center justify-between">
              <p aria-hidden className="text-lg font-bold text-black">
                Car {i + 1}
              </p>
              {cars.length === 3 && (
                <button
                  type="button"
                  onClick={() => setCars(cars.filter((c) => c.key !== key))}
                  aria-label={`Remove car ${i + 1}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-zinc-400 transition-feedback hover:bg-zinc-100 hover:text-black active:scale-95"
                >
                  <X size={18} aria-hidden />
                </button>
              )}
            </div>
            <VehicleFields
              value={car}
              onChange={(next) =>
                setCars(
                  cars.map((c) => (c.key === key ? { key, car: next } : c)),
                )
              }
            />
          </fieldset>
        ))}
      </div>

      {cars.length < 3 && (
        <button
          type="button"
          onClick={() => {
            setCars([
              ...cars,
              {
                key: nextKey,
                car: {
                  cif: 4_800_000,
                  powertrain: "petrol",
                  size: 996,
                  age: "1-to-3",
                },
              },
            ]);
            setNextKey(nextKey + 1);
          }}
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-black/10 bg-white px-5 text-sm font-bold text-black transition-feedback hover:border-black/30 active:scale-95"
        >
          <Plus size={16} aria-hidden />
          Add a third car
        </button>
      )}

      <div className="mt-6 space-y-4">
        {allReady ? (
          <>
            <Result
              label={
                gap < 1
                  ? "Both land at the same figure"
                  : `Car ${winner + 1} lands lowest`
              }
              value={formatLkr(lowest)}
              note={
                gap < 1
                  ? undefined
                  : `The dearest lands ${formatLkr(gap)} higher, car and tax together.`
              }
            />
            <div className="overflow-x-auto rounded-2xl border border-black/8 bg-white">
              <table className="w-full border-collapse text-sm">
                <caption className="sr-only">
                  Tax on each car, in Sri Lankan rupees
                </caption>
                <thead>
                  <tr className="bg-black text-left text-white">
                    <th scope="col" className="px-3 py-3 font-semibold sm:px-5">
                      Rupees
                    </th>
                    {cars.map(({ key, car }, i) => (
                      <th
                        scope="col"
                        key={key}
                        className="px-3 py-3 text-right font-semibold sm:px-5"
                      >
                        Car {i + 1}
                        <span className="block text-xs font-normal text-white/60">
                          {plain(car.size)}{" "}
                          {powertrainMeta(car.powertrain).unit}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {LEVIES.map(({ label, get }, i) => {
                    const bold = i >= LEVIES.length - 2;
                    return (
                      <tr key={label} className="border-t border-black/5">
                        <th
                          scope="row"
                          className={`px-3 py-3 text-left sm:px-5 ${bold ? "font-bold text-black" : "font-normal text-zinc-600"}`}
                        >
                          {label}
                        </th>
                        {taxes.map((t, c) => (
                          <td
                            key={cars[c].key}
                            className={`whitespace-nowrap px-3 py-3 text-right tabular-nums sm:px-5 ${bold ? "font-bold text-black" : "text-zinc-700"}`}
                          >
                            {plain(get(t))}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <Notice>{MISSING}</Notice>
        )}
      </div>
    </ToolCard>
  );
}

/** One car under the 2026 surcharge and under the 2027 excise rates. */
export function RegimeComparison() {
  const [car, setCar] = useState(START);
  const before = calculateTax(car, "2026-surcharge");
  const after = calculateTax(car, "2027");
  const change = after.totalTax - before.totalTax;
  const rows: { label: string; a: number; b: number; strong?: boolean }[] = [
    { label: "Customs duty", a: before.customsDuty, b: after.customsDuty },
    { label: "Surcharge", a: before.surcharge, b: after.surcharge },
    {
      label: "Excise, fixed part",
      a: before.unitExcise,
      b: after.unitExcise,
    },
    {
      label: "Excise, added 10%",
      a: before.adValoremExcise,
      b: after.adValoremExcise,
    },
    { label: "Luxury tax", a: before.luxuryTax, b: after.luxuryTax },
    {
      label: "VAT and SSCL",
      a: before.vat + before.sscl,
      b: after.vat + after.sscl,
    },
    {
      label: "Total tax",
      a: before.totalTax,
      b: after.totalTax,
      strong: true,
    },
  ];
  return (
    <ToolCard label="Sri Lanka vehicle tax, 2026 against 2027">
      <div className="grid gap-5 sm:grid-cols-2">
        <VehicleFields value={car} onChange={setCar} />
      </div>
      <div className="mt-6 space-y-4">
        {ready(car) ? (
          <>
            <Result
              label="Change in total tax from 1 January 2027"
              value={formatLkr(change)}
              note={`${((Math.abs(change) / before.totalTax) * 100).toFixed(2)}% ${change < 0 ? "less" : "more"} than the same car at the same CIF value in December 2026.`}
            />
            <div className="overflow-x-auto rounded-2xl border border-black/8 bg-white">
              <table className="w-full border-collapse text-sm">
                <caption className="sr-only">
                  Each levy in December 2026 and January 2027, in Sri Lankan
                  rupees
                </caption>
                <thead>
                  <tr className="bg-black text-white">
                    <th
                      scope="col"
                      className="px-3 py-3 text-left font-semibold sm:px-5"
                    >
                      Rupees
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-3 text-right font-semibold sm:px-5"
                    >
                      Dec 2026
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-3 text-right font-semibold sm:px-5"
                    >
                      Jan 2027
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr
                      key={r.label}
                      className={`border-t border-black/5 ${r.strong ? "font-bold text-black" : "text-zinc-700"}`}
                    >
                      <th
                        scope="row"
                        className={`px-3 py-3 text-left sm:px-5 ${r.strong ? "font-bold" : "font-normal text-zinc-600"}`}
                      >
                        {r.label}
                      </th>
                      <td className="whitespace-nowrap px-3 py-3 text-right tabular-nums sm:px-5">
                        {plain(r.a)}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-right tabular-nums sm:px-5">
                        {plain(r.b)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <Notice>{MISSING}</Notice>
        )}
      </div>
    </ToolCard>
  );
}
