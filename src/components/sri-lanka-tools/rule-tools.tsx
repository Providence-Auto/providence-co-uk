"use client";

import { useState } from "react";
import {
  AGE_LIMITS,
  type AgeCategory,
  addDays,
  checkAge,
  deemedManufactureDate,
  type FinanceClass,
  type FinanceStatus,
  formatDate,
  formatLkr,
  LATE_FEE_CAP_RATE,
  lateFee,
  maxLoanToValue,
  monthlyRepayment,
  parseIsoDate,
} from "@/lib/sri-lanka-import-tax";
import {
  CONTROL,
  DateField,
  Field,
  Lines,
  Notice,
  NumberField,
  Result,
  SelectField,
  ToolCard,
} from "./fields";

const days = (n: number) =>
  `${n.toLocaleString("en-GB")} ${n === 1 ? "day" : "days"}`;

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const AGE_CATEGORIES = Object.entries(AGE_LIMITS).map(([value, { label }]) => ({
  value: value as AgeCategory,
  label,
}));

/** Date of manufacture to bill of lading, against the limit for the class. */
export function AgeCalculator() {
  const [category, setCategory] = useState<AgeCategory>("car");
  const [year, setYear] = useState("2024");
  const [month, setMonth] = useState("6");
  const [lading, setLading] = useState("2027-01-15");

  const made = deemedManufactureDate(
    Number(year),
    month === "0" ? null : Number(month),
  );
  const shipped = parseIsoDate(lading);
  const check = shipped ? checkAge(made, shipped, category) : null;
  const limit = AGE_LIMITS[category].years;

  return (
    <ToolCard label="Sri Lanka vehicle import age limit calculator">
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField<AgeCategory>
          label="Type of vehicle"
          value={category}
          onChange={setCategory}
          options={AGE_CATEGORIES}
        />
        <DateField
          label="Bill of lading date"
          hint="The date on the bill of lading or airway bill, not the arrival date."
          value={lading}
          onChange={setLading}
        />
        <SelectField
          label="Year of manufacture"
          value={year}
          onChange={setYear}
          options={Array.from({ length: 8 }, (_, i) => String(2027 - i)).map(
            (y) => ({ value: y, label: y }),
          )}
        />
        <SelectField
          label="Month of manufacture"
          hint="From the manufacturer's or export inspection certificate."
          value={month}
          onChange={setMonth}
          options={[
            ...MONTHS.map((label, i) => ({ value: String(i + 1), label })),
            { value: "0", label: "Only the year is shown" },
          ]}
        />
      </div>
      <div className="mt-6 space-y-4">
        {check ? (
          <>
            <Result
              tone={check.withinLimit ? "good" : "bad"}
              label={
                check.withinLimit
                  ? `Within the ${limit}-year limit`
                  : `Over the ${limit}-year limit`
              }
              value={
                check.withinLimit
                  ? `${days(check.daysToSpare)} to spare`
                  : `${days(-check.daysToSpare)} too late`
              }
              note={`The last bill of lading date for this vehicle is ${formatDate(check.lastLading)}.`}
            />
            <Lines
              rows={[
                {
                  label: "Counted as made on",
                  value: formatDate(check.manufactured),
                },
                {
                  label: "Last bill of lading date",
                  value: formatDate(check.lastLading),
                  strong: true,
                },
              ]}
            />
          </>
        ) : (
          <Notice>
            Enter a bill of lading date on or after {formatDate(made)}, the date
            the vehicle counts as made.
          </Notice>
        )}
      </div>
    </ToolCard>
  );
}

/** The 90-day clock and what each month past it costs. */
export function LateFeeCalculator() {
  const [cusdec, setCusdec] = useState("2027-01-04");
  const [registered, setRegistered] = useState("2027-04-20");
  const [cif, setCif] = useState(5_000_000);

  const from = parseIsoDate(cusdec);
  const to = parseIsoDate(registered);
  const fee = from && to ? lateFee(from, to, cif) : null;

  return (
    <ToolCard label="Sri Lanka vehicle registration late fee calculator">
      <div className="grid gap-5 sm:grid-cols-3">
        <DateField
          label="Customs declaration date"
          hint="The date on the CUSDEC."
          value={cusdec}
          onChange={setCusdec}
        />
        <DateField
          label="Registration date"
          value={registered}
          onChange={setRegistered}
        />
        <NumberField
          label="CIF value in rupees"
          hint="Box 46 of the CUSDEC."
          value={cif}
          onChange={setCif}
        />
      </div>
      <div className="mt-6 space-y-4">
        {fee ? (
          <>
            <Result
              tone={fee.daysLate > 0 ? "bad" : "good"}
              label={
                fee.daysLate > 0
                  ? `Late fee, ${days(fee.daysLate)} past the deadline`
                  : "No late fee"
              }
              value={formatLkr(fee.fee)}
              note={`The 90 days end on ${formatDate(fee.deadline)}.`}
            />
            <Lines
              rows={[
                {
                  label: "Months charged, part-months counted whole",
                  value: String(fee.monthsCharged),
                },
                {
                  label: fee.capped
                    ? "Share of CIF value, at the cap"
                    : "Share of CIF value",
                  value: `${Math.round(fee.rate * 100)}%`,
                },
                {
                  label: "The most this vehicle can be charged",
                  value: formatLkr(cif * LATE_FEE_CAP_RATE),
                },
              ]}
            />
          </>
        ) : (
          <Notice>
            {from
              ? `Enter a registration date on or after ${formatDate(from)}. The 90 days would end on ${formatDate(addDays(from, 90))}.`
              : "Enter the date on the Customs declaration."}
          </Notice>
        )}
      </div>
    </ToolCard>
  );
}

const CLASSES: readonly { value: FinanceClass; label: string }[] = [
  { value: "other", label: "Car, SUV, van or three-wheeler" },
  { value: "commercial", label: "Commercial vehicle" },
];
const STATUSES: readonly { value: FinanceStatus; label: string }[] = [
  { value: "new-to-road", label: "Not yet registered, or under 1 year" },
  { value: "over-1-year", label: "Registered here for more than 1 year" },
];
const TERMS = [12, 24, 36, 48, 60, 72, 84].map((m) => ({
  value: String(m),
  label: `${m} months`,
}));

/** The Central Bank's loan-to-value cap, and the cash it leaves to find. */
export function LoanCalculator() {
  const [value, setValue] = useState(15_000_000);
  const [vehicleClass, setVehicleClass] = useState<FinanceClass>("other");
  const [status, setStatus] = useState<FinanceStatus>("new-to-road");
  const [rate, setRate] = useState("14");
  const [term, setTerm] = useState("60");

  const ltv = maxLoanToValue(vehicleClass, status);
  const loan = value * ltv;
  const annual = Number(rate);
  const rateOk = rate !== "" && annual >= 0 && annual <= 100;
  const months = Number(term);
  const repayment = rateOk ? monthlyRepayment(loan, annual, months) : 0;

  return (
    <ToolCard label="Sri Lanka vehicle loan calculator">
      <div className="grid gap-5 sm:grid-cols-2">
        <NumberField
          label="Vehicle value in rupees"
          hint="Valued the way the Central Bank directs for this vehicle."
          value={value}
          onChange={setValue}
        />
        <SelectField
          label="Type of vehicle"
          value={vehicleClass}
          onChange={setVehicleClass}
          options={CLASSES}
        />
        <SelectField
          label="Registration in Sri Lanka"
          value={status}
          onChange={setStatus}
          options={STATUSES}
        />
        <div className="grid grid-cols-2 gap-4">
          <Field
            label="Interest, % a year"
            hint="An example. Use your lender's rate."
          >
            {(id, hintId) => (
              <input
                id={id}
                aria-describedby={hintId}
                type="number"
                inputMode="decimal"
                min={0}
                max={100}
                step={0.25}
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                className={CONTROL}
              />
            )}
          </Field>
          <SelectField
            label="Term"
            value={term}
            onChange={setTerm}
            options={TERMS}
          />
        </div>
      </div>
      <div className="mt-6 space-y-4">
        {value > 0 ? (
          <>
            <Result
              label="Cash you need to find"
              value={formatLkr(value - loan)}
              note={`The lender can advance up to ${Math.round(ltv * 100)}% of the value, which is ${formatLkr(loan)}.`}
            />
            <Lines
              rows={[
                { label: "Largest loan allowed", value: formatLkr(loan) },
                {
                  label: `Monthly repayment over ${months} months`,
                  value: rateOk ? formatLkr(repayment) : "Enter a rate",
                },
                {
                  label: "Interest over the term",
                  value: rateOk
                    ? formatLkr(repayment * months - loan)
                    : "Enter a rate",
                },
              ]}
            />
          </>
        ) : (
          <Notice>Enter the vehicle&rsquo;s value to see the deposit.</Notice>
        )}
      </div>
    </ToolCard>
  );
}
