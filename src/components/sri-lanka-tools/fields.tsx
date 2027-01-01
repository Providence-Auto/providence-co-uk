"use client";

import { type ReactNode, useId } from "react";
import {
  type AgeBand,
  POWERTRAINS,
  type Powertrain,
  powertrainMeta,
  type VehicleInput,
} from "@/lib/sri-lanka-import-tax";

// Shared inputs for the Sri Lanka calculators. Every control is at least 48px
// tall with 16px text, so iOS does not zoom the page on focus.

export const CONTROL =
  "w-full min-h-12 rounded-xl border border-black/10 bg-white px-4 py-3 text-base font-medium text-black hover:border-black/20 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400/40 transition-feedback";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: (id: string, hintId?: string) => ReactNode;
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-semibold text-black"
      >
        {label}
      </label>
      {children(id, hintId)}
      {hint && (
        <p
          id={hintId}
          className="mt-1.5 text-xs font-light leading-relaxed text-zinc-500"
        >
          {hint}
        </p>
      )}
    </div>
  );
}

/** Whole numbers, shown with thousands separators. An empty field reads 0. */
export function NumberField({
  label,
  hint,
  value,
  onChange,
  max = 999_999_999,
  suffix,
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (n: number) => void;
  max?: number;
  suffix?: string;
}) {
  return (
    <Field label={label} hint={hint}>
      {(id, hintId) => (
        <div className="relative">
          <input
            id={id}
            aria-describedby={hintId}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={value === 0 ? "" : value.toLocaleString("en-GB")}
            placeholder="0"
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, "").slice(0, 12);
              onChange(Math.min(Number(digits || 0), max));
            }}
            className={`${CONTROL} ${suffix ? "pr-14" : ""}`}
          />
          {suffix && (
            <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-zinc-400">
              {suffix}
            </span>
          )}
        </div>
      )}
    </Field>
  );
}

export function SelectField<T extends string>({
  label,
  hint,
  value,
  onChange,
  options,
}: {
  label: string;
  hint?: string;
  value: T;
  onChange: (v: T) => void;
  options: readonly { value: T; label: string }[];
}) {
  return (
    <Field label={label} hint={hint}>
      {(id, hintId) => (
        <select
          id={id}
          aria-describedby={hintId}
          value={value}
          onChange={(e) => onChange(e.target.value as T)}
          className={`${CONTROL} cursor-pointer`}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      )}
    </Field>
  );
}

export function DateField({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (iso: string) => void;
}) {
  return (
    <Field label={label} hint={hint}>
      {(id, hintId) => (
        <input
          id={id}
          aria-describedby={hintId}
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={CONTROL}
        />
      )}
    </Field>
  );
}

const AGE_OPTIONS: readonly { value: AgeBand; label: string }[] = [
  { value: "under-1", label: "Up to 1 year old" },
  { value: "1-to-3", label: "Over 1, up to 3 years old" },
];

/** A sensible starting size when the reader switches between cc and kW. */
const DEFAULT_SIZE = { cc: 1496, kW: 80 } as const;

/** The four facts the import tax turns on. */
export function VehicleFields({
  value,
  onChange,
}: {
  value: VehicleInput;
  onChange: (v: VehicleInput) => void;
}) {
  const { unit } = powertrainMeta(value.powertrain);
  return (
    <>
      <NumberField
        label="CIF value in rupees"
        hint="Price, insurance and freight to the port, as Customs assesses it."
        value={value.cif}
        onChange={(cif) => onChange({ ...value, cif })}
      />
      <SelectField<Powertrain>
        label="Fuel type"
        value={value.powertrain}
        onChange={(powertrain) => {
          const next = powertrainMeta(powertrain).unit;
          onChange({
            ...value,
            powertrain,
            size: next === unit ? value.size : DEFAULT_SIZE[next],
          });
        }}
        options={POWERTRAINS.map((p) => ({ value: p.id, label: p.label }))}
      />
      <NumberField
        label={unit === "cc" ? "Engine capacity" : "Motor power"}
        value={value.size}
        suffix={unit}
        max={unit === "cc" ? 9_999 : 1_500}
        onChange={(size) => onChange({ ...value, size })}
      />
      <SelectField<AgeBand>
        label="Age when shipped"
        hint={
          unit === "kW"
            ? "Electric and e-SMART cars pay a higher rate after one year."
            : undefined
        }
        value={value.age}
        onChange={(age) => onChange({ ...value, age })}
        options={AGE_OPTIONS}
      />
    </>
  );
}

/** The bordered card every calculator sits in. */
export function ToolCard({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-label={label}
      className="rounded-[1.75rem] border border-black/8 bg-zinc-50 p-5 shadow-[0_20px_40px_rgba(0,0,0,0.05)] sm:p-8"
    >
      {children}
    </section>
  );
}

/** The headline answer. Announced to screen readers when it changes. */
export function Result({
  label,
  value,
  note,
  tone = "neutral",
}: {
  label: string;
  value: string;
  note?: ReactNode;
  tone?: "neutral" | "good" | "bad";
}) {
  const tones = {
    neutral: "border-black/8 bg-white",
    good: "border-emerald-200 bg-emerald-50",
    bad: "border-amber-300 bg-amber-50",
  } as const;
  return (
    <div
      aria-live="polite"
      className={`rounded-2xl border p-5 transition-colors sm:p-6 ${tones[tone]}`}
    >
      <p className="text-sm font-medium text-zinc-600">{label}</p>
      <p className="mt-1 text-3xl font-bold tracking-tight text-black tabular-nums sm:text-4xl">
        {value}
      </p>
      {note && (
        <div className="mt-2 text-sm font-light leading-relaxed text-zinc-600">
          {note}
        </div>
      )}
    </div>
  );
}

/** Label/value lines under a result. */
export function Lines({
  rows,
}: {
  rows: { label: string; value: string; strong?: boolean }[];
}) {
  return (
    <dl className="divide-y divide-black/5 rounded-2xl border border-black/8 bg-white px-5 sm:px-6">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex items-baseline justify-between gap-4 py-3.5"
        >
          <dt
            className={`text-sm ${row.strong ? "font-bold text-black" : "text-zinc-600"}`}
          >
            {row.label}
          </dt>
          <dd
            className={`whitespace-nowrap text-right tabular-nums text-black ${row.strong ? "text-lg font-bold" : "text-sm font-semibold"}`}
          >
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Notice({ children }: { children: ReactNode }) {
  return (
    <output className="block rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-relaxed text-zinc-700">
      {children}
    </output>
  );
}
