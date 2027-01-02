import type { ReactNode } from "react";
import { H2, H3, P, Strong, Table } from "@/components/blog/prose";
import type { SriLankaToolId } from "@/config/sri-lanka-tools";
import {
  AGE_LIMITS,
  CC_BANDS,
  calculateTax,
  formatLkr,
  KW_BANDS,
  LATE_FEE_CAP_RATE,
  LATE_FEE_MONTHLY_RATE,
  maxLoanToValue,
  POWERTRAINS,
  powertrainMeta,
  type VehicleInput,
} from "@/lib/sri-lanka-import-tax";

// The worked example and the rate tables under each calculator. Everything is
// rendered from the engine's own constants, so a page can never print a rate
// the sum above it did not use.

const n = (v: number) => Math.round(v).toLocaleString("en-GB");

function bandLabel(prev: number, upTo: number, unit: string) {
  if (upTo === Number.POSITIVE_INFINITY) return `Over ${n(prev)} ${unit}`;
  return prev === 0
    ? `Up to ${n(upTo)} ${unit}`
    : `Over ${n(prev)}, up to ${n(upTo)} ${unit}`;
}

const CC_TABLES = [
  { id: "petrol", label: "Petrol" },
  { id: "petrol-hybrid", label: "Petrol hybrid" },
  { id: "petrol-phev", label: "Petrol plug-in hybrid" },
  { id: "diesel", label: "Diesel" },
  { id: "diesel-hybrid", label: "Diesel hybrid" },
  { id: "diesel-phev", label: "Diesel plug-in hybrid" },
] as const;

const KW_TABLES = [
  { id: "ev", label: "Electric" },
  { id: "esmart-petrol", label: "e-SMART, petrol generator" },
  { id: "esmart-diesel", label: "e-SMART, diesel generator" },
] as const;

/** Every excise band, and the luxury tax thresholds. */
export function ExciseRateTables() {
  return (
    <>
      <P>
        Every rate below is followed by &ldquo;and 10%&rdquo; in the gazette.
        They apply to motor cars up to three years old and were read from
        Gazette Extraordinary 2521/43 on 1 January 2027.
      </P>
      {/* Two tables a row where the page is wide enough (the calculators);
          one under the other inside a guide. */}
      <div className="grid gap-x-10 @4xl:grid-cols-2">
        {CC_TABLES.map(({ id, label }) => (
          <div key={id}>
            <H3>{label}: excise duty by engine capacity</H3>
            <Table
              head={["Engine capacity", "Fixed excise duty"]}
              rows={CC_BANDS[id].map((b, i, all) => [
                bandLabel(i === 0 ? 0 : all[i - 1].upTo, b.upTo, "cc"),
                [
                  b.perUnit ? `Rs ${n(b.perUnit)} per car` : "",
                  b.perCc ? `Rs ${n(b.perCc)} per cc` : "",
                ]
                  .filter(Boolean)
                  .join(" or "),
              ])}
            />
          </div>
        ))}
        {KW_TABLES.map(({ id, label }) => (
          <div key={id}>
            <H3>{label}: excise duty by motor power</H3>
            <Table
              head={[
                "Motor power",
                "Up to 1 year old",
                "Over 1, up to 3 years",
              ]}
              rows={KW_BANDS[id].map((b, i, all) => [
                bandLabel(i === 0 ? 0 : all[i - 1].upTo, b.upTo, "kW"),
                `Rs ${n(b.under1)} per kW`,
                `Rs ${n(b.to3)} per kW`,
              ])}
            />
          </div>
        ))}
        <div>
          <H3>Luxury tax: the threshold and rate for each fuel</H3>
          <LuxuryTable />
        </div>
      </div>
    </>
  );
}

function LuxuryTable() {
  return (
    <Table
      head={["Fuel type", "CIF value free of luxury tax", "Rate on the rest"]}
      rows={POWERTRAINS.map((p) => [
        p.label,
        `Rs ${n(p.luxury.threshold)}`,
        `${p.luxury.rate * 100}%`,
      ])}
      caption="Source: Sri Lanka Customs, National Imports Tariff Guide 2026."
    />
  );
}

const HYBRID: VehicleInput = {
  cif: 4_800_000,
  powertrain: "petrol-hybrid",
  size: 1496,
  age: "1-to-3",
};

const COMPARED: { name: string; car: VehicleInput }[] = [
  {
    name: "Petrol, 996 cc",
    car: { ...HYBRID, powertrain: "petrol", size: 996 },
  },
  { name: "Petrol hybrid, 1,496 cc", car: HYBRID },
  {
    name: "Petrol hybrid, 1,798 cc",
    car: { ...HYBRID, size: 1798 },
  },
  {
    name: "e-SMART petrol, 80 kW, up to 1 year",
    car: { ...HYBRID, powertrain: "esmart-petrol", size: 80, age: "under-1" },
  },
  {
    name: "Electric, 80 kW, up to 1 year",
    car: { ...HYBRID, powertrain: "ev", size: 80, age: "under-1" },
  },
  {
    name: "Electric, 80 kW, over 1 year",
    car: { ...HYBRID, powertrain: "ev", size: 80, age: "1-to-3" },
  },
];

/** The five fuel types at one CIF value: also used in the guides. */
export function FuelComparisonTable() {
  return (
    <Table
      head={["Car", "Fixed excise", "Total tax", "Car plus tax"]}
      rows={COMPARED.map(({ name, car }) => {
        const t = calculateTax(car);
        return [
          <Strong key="n">{name}</Strong>,
          formatLkr(t.unitExcise),
          formatLkr(t.totalTax),
          formatLkr(t.landed),
        ];
      })}
      caption="Every car at a CIF value of Rs 4,800,000, on the rates in force from 1 January 2027. Our calculation."
    />
  );
}

/** One car, line by line, under the 2027 rates. */
export function WorkedTaxTable({ car = HYBRID }: { car?: VehicleInput }) {
  const t = calculateTax(car);
  const { luxury } = powertrainMeta(car.powertrain);
  const rows: [string, string, number][] = [
    ["CIF value", "As assessed by Customs", t.cif],
    ["Customs duty", "30% × CIF", t.customsDuty],
    ["Excise duty, fixed part", t.unitExciseWorking, t.unitExcise],
    [
      "Excise duty, added 10%",
      "10% × (CIF + 15% + customs duty)",
      t.adValoremExcise,
    ],
    [
      "Luxury tax",
      `${luxury.rate * 100}% of CIF over Rs ${n(luxury.threshold)}`,
      t.luxuryTax,
    ],
    ["VAT", "18% × (CIF + 10% + customs duty + excise)", t.vat],
    ["Social security levy", "2.5% × the same base", t.sscl],
  ];
  return (
    <Table
      head={["Line", "How it is worked out", "Amount"]}
      rows={[
        ...rows.map(([a, b, c]): ReactNode[] => [a, b, formatLkr(c)]),
        [
          <Strong key="t">Car plus tax</Strong>,
          `Tax alone: ${formatLkr(t.totalTax)}`,
          <Strong key="v">{formatLkr(t.landed)}</Strong>,
        ],
      ]}
      caption="Leaves out the vehicle entitlement levy, Customs fees, bank charges, the clearing agent and registration. Our calculation."
    />
  );
}

const REGIME_CIF = [4_800_000, 8_000_000, 12_000_000];

/** December 2026 against January 2027 at three CIF values. */
export function RegimeTable() {
  return (
    <Table
      head={["CIF value", "Tax, December 2026", "Tax, January 2027", "Change"]}
      rows={REGIME_CIF.map((cif) => {
        const car = { ...HYBRID, cif };
        const a = calculateTax(car, "2026-surcharge").totalTax;
        const b = calculateTax(car, "2027").totalTax;
        return [
          <Strong key="c">{formatLkr(cif)}</Strong>,
          formatLkr(a),
          formatLkr(b),
          formatLkr(b - a),
        ];
      })}
      caption="A 1,496 cc petrol hybrid between one and three years old. Our calculation."
    />
  );
}

/** The loan-to-value caps. */
export function LoanCapTable() {
  const pct = (v: number) => `${v * 100}%`;
  return (
    <Table
      head={["Vehicle", "Most a lender can advance", "Least you must find"]}
      rows={(
        [
          [
            "Car, SUV, van or three-wheeler, unregistered or under 1 year",
            maxLoanToValue("other", "new-to-road"),
          ],
          [
            "Commercial vehicle, unregistered or under 1 year",
            maxLoanToValue("commercial", "new-to-road"),
          ],
          [
            "Any vehicle registered here for more than 1 year",
            maxLoanToValue("other", "over-1-year"),
          ],
        ] as const
      ).map(([label, ltv]) => [
        label,
        pct(ltv),
        pct(Number((1 - ltv).toFixed(2))),
      ])}
      caption="Source: Central Bank of Sri Lanka Act Directions No. 01 of 2026, effective 25 May 2026."
    />
  );
}

/** The late fee at a few points on the line. */
export function LateFeeTable({ cif = 5_000_000 }: { cif?: number }) {
  return (
    <Table
      head={["Registered", "Share of CIF", `Fee on ${formatLkr(cif)}`]}
      rows={[
        ["Within 90 days", 0],
        ["1 to 30 days late", 1],
        ["31 to 60 days late", 2],
        ["61 to 90 days late", 3],
        ["About six months late", 6],
        ["Fifteen months late or more", 15],
      ].map(([label, months]) => {
        const rate = Math.min(
          Number(months) * LATE_FEE_MONTHLY_RATE,
          LATE_FEE_CAP_RATE,
        );
        return [
          label,
          `${Math.round(rate * 100)}%`,
          formatLkr(Math.round(cif * rate)),
        ];
      })}
      caption="Source: Imports and Exports (Control) Regulations No. 01 of 2025, regulation 6.4. Our calculation."
    />
  );
}

function AgeTables() {
  return (
    <>
      <Table
        head={["Certificate shows", "Counts as made on", "Last bill of lading"]}
        rows={[
          ["March 2024", "15 March 2024", "15 March 2027"],
          ["September 2024", "15 September 2024", "15 September 2027"],
          ["2025, no month", "15 January 2025", "15 January 2028"],
          ["November 2025", "15 November 2025", "15 November 2028"],
        ]}
        caption="Motor cars, with a three-year limit. Our calculation from the regulations."
      />
      <H2 id="rates">The age limit depends on the type of vehicle</H2>
      <Table
        head={["Type of vehicle", "Age limit"]}
        rows={Object.values(AGE_LIMITS).map((a) => [
          a.label,
          `${a.years} years`,
        ])}
        caption="Source: National Imports Tariff Guide 2026, where older vehicles are marked as needing a licence that is suspended."
      />
    </>
  );
}

/** The worked example and dated rates for one tool, as server HTML. */
export default function ToolDetails({ id }: { id: SriLankaToolId }) {
  switch (id) {
    case "tax":
      return (
        <>
          <H2 id="worked-example">
            A worked example: a 1,496 cc petrol hybrid at Rs 4.8 million
          </H2>
          <WorkedTaxTable />
          <H2 id="rates">The excise rates in force from 1 January 2027</H2>
          <ExciseRateTables />
        </>
      );
    case "compare":
      return (
        <>
          <H2 id="worked-example">
            Six cars at the same CIF value pay six different taxes
          </H2>
          <FuelComparisonTable />
          <H2 id="rates">
            Luxury tax starts at a different value for each fuel
          </H2>
          <LuxuryTable />
        </>
      );
    case "regime":
      return (
        <>
          <H2 id="worked-example">
            At every price, the 2027 tax is slightly lower
          </H2>
          <RegimeTable />
          <H2 id="rates">What changed on 1 January 2027, and what did not</H2>
          <Table
            head={["Levy", "To 31 December 2026", "From 1 January 2027"]}
            rows={[
              ["Customs duty", "30% of CIF", "30% of CIF"],
              ["Surcharge", "50% of the customs duty", "None"],
              ["Excise duty", "Rupee rate", "The same rupee rate, plus 10%"],
              ["Luxury tax", "By CIF value and fuel", "No change"],
              ["VAT", "18%", "18%"],
              ["Social security levy", "2.5%", "2.5%"],
            ]}
            caption="Sources: Gazettes Extraordinary 2501/88 and 2521/43, and the National Imports Tariff Guide 2026."
          />
        </>
      );
    case "age":
      return (
        <>
          <H2 id="worked-example">
            Four certificates, and the last shipping date for each
          </H2>
          <AgeTables />
        </>
      );
    case "late-fee":
      return (
        <>
          <H2 id="worked-example">
            On a Rs 5 million car, one day late costs Rs 150,000
          </H2>
          <LateFeeTable />
        </>
      );
    case "loan":
      return (
        <>
          <H2 id="worked-example">
            The cap depends on the vehicle and how long it has been registered
          </H2>
          <LoanCapTable />
        </>
      );
  }
}
