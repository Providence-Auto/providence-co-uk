"use client";

import { AlertCircle, Check } from "lucide-react";
import type { ReactNode } from "react";

/** Shared look for text inputs and textareas in the dealer form. */
export function inputClass(invalid: boolean, extra = "") {
  return `w-full rounded-xl border px-4 text-base text-black placeholder:text-zinc-500 transition-[border-color,box-shadow,background-color] focus:outline-none focus:bg-white focus:border-sapphire focus:shadow-[0_0_0_4px_rgba(21,70,200,0.12)] ${
    invalid
      ? "border-red-400 bg-red-50/40"
      : "border-black/15 bg-white hover:border-black/35"
  } ${extra}`;
}

/** Label, control, then either the error or the hint — never both. */
export function Field({
  id,
  label,
  optional = false,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  hint?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        id={`${id}-label`}
        className="mb-2 block text-sm font-medium text-zinc-800"
      >
        {label}
        {optional && (
          <span className="ml-1.5 font-normal text-zinc-500">optional</span>
        )}
      </label>
      {children}
      <FieldMessage id={id} error={error} hint={hint} />
    </div>
  );
}

export function FieldMessage({
  id,
  error,
  hint,
}: {
  id: string;
  error?: string;
  hint?: ReactNode;
}) {
  if (error) {
    return (
      <p
        id={`${id}-message`}
        role="alert"
        className="mt-2 flex items-start gap-1.5 text-sm font-medium text-red-600"
      >
        <AlertCircle size={15} className="mt-0.5 shrink-0" />
        {error}
      </p>
    );
  }
  if (hint) {
    return (
      <p id={`${id}-message`} className="mt-2 text-sm text-zinc-500">
        {hint}
      </p>
    );
  }
  return null;
}

/** A pill that toggles — markets, years, timelines, suggestions. */
export function Chip({
  selected,
  onClick,
  children,
  leading,
}: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
  leading?: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-feedback active:scale-[0.97] active:duration-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sapphire/20 ${
        selected
          ? "border-sapphire bg-sapphire text-white"
          : "border-black/15 bg-white text-zinc-700 hover:border-sapphire hover:text-sapphire"
      }`}
    >
      {selected ? <Check size={14} strokeWidth={3} aria-hidden /> : leading}
      {children}
    </button>
  );
}

const SEGMENT_COLUMNS: Record<number, string> = {
  2: "grid-cols-2",
  3: "grid-cols-3",
  // Four labels do not fit one row on a phone.
  4: "grid-cols-2 sm:grid-cols-4",
};

/**
 * Two to four mutually exclusive options, as one row of equal segments.
 * Real radio inputs under the styling, so arrow keys move between them and a
 * screen reader announces "1 of 2" — the caller wraps it in a <fieldset> whose
 * <legend> is the question.
 */
export function Segmented<T extends string>({
  name,
  options,
  value,
  onChange,
  invalid = false,
}: {
  /** Groups the radios; unique per question on the page. */
  name: string;
  options: { value: T; label: string }[];
  value: T | null;
  onChange: (value: T) => void;
  invalid?: boolean;
}) {
  return (
    <div
      className={`grid gap-2 ${
        SEGMENT_COLUMNS[options.length] ?? "grid-cols-2"
      } ${invalid ? "rounded-xl ring-1 ring-red-500" : ""}`}
    >
      {options.map((option) => (
        <label key={option.value} className="relative cursor-pointer">
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={option.value === value}
            onChange={() => onChange(option.value)}
            aria-invalid={invalid || undefined}
            className="peer sr-only"
          />
          <span className="flex min-h-12 items-center justify-center rounded-xl border border-black/15 bg-white px-3 text-center text-sm font-semibold text-zinc-700 transition-[background-color,border-color,color] hover:border-sapphire hover:text-sapphire peer-checked:border-sapphire peer-checked:bg-sapphire peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-sapphire/20">
            {option.label}
          </span>
        </label>
      ))}
    </div>
  );
}
