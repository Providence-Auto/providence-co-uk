"use client";

import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Landmark,
  MapPin,
  Search,
  ShieldCheck,
  Ship,
} from "lucide-react";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import FAQSection from "@/components/faqSection";
import MinimalHeader from "@/components/MinimalHeader";
import PageHero, { heroPrimary, heroQuiet } from "@/components/PageHero";
import PreferredSourceCallout from "@/components/PreferredSourceCallout";
import { Reveal } from "@/components/Reveal";
import RequestForm from "@/components/requestForm";
import { IRELAND_FAQS } from "@/config/ireland-japan-faqs";

// ── DATA ────────────────────────────────────────────────────────────────────

const JAPAN_ADVANTAGES = [
  {
    icon: Landmark,
    title: "0% Customs Duty",
    subtitle: "Since February 2026",
    desc: "The EU–Japan Economic Partnership Agreement reached its final phase on 1 February 2026. Japan-built cars — Toyota, Honda, Mazda, Nissan, Subaru — now enter Ireland at exactly 0% customs duty. The same rate as UK-built cars, with none of the Brexit documentation risk.",
    glowColor: "group-hover:bg-sapphire/15",
    accentColor: "text-sapphire",
  },
  {
    icon: ShieldCheck,
    title: "Exceptional Quality",
    subtitle: "Low Mileage · Grade 4 and Above",
    desc: "Japanese owners drive far less than Irish ones, so cars come to market at low mileage. Most never see a salted road, and we check the underbody on every car. We only export grade 4 and above.",
    glowColor: "group-hover:bg-emerald-500/15",
    accentColor: "text-emerald-500",
  },
  {
    icon: Compass,
    title: "RHD & Hybrid Range",
    subtitle: "No Conversion Needed",
    desc: "Japan drives on the left — every car is right-hand drive and compliant for Irish roads with no conversion. Toyota Aqua, Prius, Corolla, Honda Jazz: hybrids in the low VRT bands, imported direct from Japan.",
    glowColor: "group-hover:bg-amber-500/15",
    accentColor: "text-amber-500",
  },
];

const PROCESS_STEPS = [
  {
    number: "01",
    icon: Search,
    title: "Find",
    desc: "We search dealers and auctions across Japan for your car, grade 4 and above, and inspect it before your money moves.",
  },
  {
    number: "02",
    icon: Ship,
    title: "Ship",
    desc: "Your car is loaded onto a RoRo vessel and shipped to an Irish port, under marine cover and live-tracked from the moment it leaves Japan. Our quote covers the car and the freight to that port.",
  },
  {
    number: "03",
    icon: Landmark,
    title: "Clear",
    desc: "We prepare the customs declaration, the VRT figure and the NCTS pack. The entry and registration are in your name, as the car's owner, and we support you through clearance at the port.",
  },
  {
    number: "04",
    icon: MapPin,
    title: "Collect",
    desc: "You collect the car at the Irish port, or arrange your own transport onward from there. The complete document pack — condition report, inspection, bill of lading and the clearance file — is in your hands before the vessel docks.",
  },
];

// ── COUNTDOWN ────────────────────────────────────────────────────────────────

function getTimeLeft() {
  const deadline = new Date("2029-01-01T00:00:00Z").getTime();
  const now = Date.now();
  const diff = deadline - now;
  if (diff <= 0) return { months: 0, days: 0, hours: 0 };
  const nowDate = new Date();
  const deadlineDate = new Date("2029-01-01T00:00:00Z");
  let months =
    (deadlineDate.getFullYear() - nowDate.getFullYear()) * 12 +
    (deadlineDate.getMonth() - nowDate.getMonth());
  const afterMonths = new Date(nowDate);
  afterMonths.setMonth(afterMonths.getMonth() + months);
  if (afterMonths > deadlineDate) months--;
  const afterMonthsFixed = new Date(nowDate);
  afterMonthsFixed.setMonth(afterMonthsFixed.getMonth() + months);
  const remainingMs = deadlineDate.getTime() - afterMonthsFixed.getTime();
  const days = Math.floor(remainingMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (remainingMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );
  return { months, days, hours };
}

// Stable identity: the form's prefill effect compares by reference, and this
// page re-renders every minute from the countdown.
const IRELAND_PREFILL = { countryOfImport: "Ireland" };

const TRUST_BADGES = [
  "15+ Years Trading",
  "0% Customs Duty (Japan)",
  "VRT Calculated Up Front",
  "Marine Insurance to Port",
  "Clearance Support at the Port",
];

// Providence quotes and ships CNF to an Irish port; duty, VAT, VRT and the NOx
// levy are paid by the buyer, in their own name, to Revenue. The two groups
// exist so the card can never be read as though Providence pays the tax side,
// and so the CNF figure (what the buyer pays us) is never mistaken for the
// landed cost (what the car costs them in total).
// VAT is 23% of vehicle + freight + duty; VRT 13% of an assumed €20,000 OMSP
// (96–100 g/km, the rate from 1 January 2027);
// NOx at the calculator's default hybrid reading (10 mg/km × €5).
const COST_GROUPS = [
  {
    heading: "In your Providence quote",
    rows: [
      { label: "Vehicle price", value: "~€11,000", green: false },
      { label: "Freight cost", value: "~€1,500", green: false },
    ],
    subtotal: { label: "CNF — what you pay Providence", value: "~€12,500" },
  },
  {
    heading: "Paid by you to Revenue",
    rows: [
      { label: "Customs Duty — 0% (Japan-built)", value: "€0", green: true },
      { label: "Import VAT at 23%", value: "~€2,875", green: false },
      { label: "VRT at ~13% of OMSP", value: "~€2,600", green: false },
      { label: "NOx levy", value: "~€50", green: false },
    ],
  },
];

// ── PAGE ────────────────────────────────────────────────────────────────────

export default function ImportJapaneseCarsIreland() {
  // Countdown to Dec 31, 2028 (EV VRT relief, extended by Budget 2027)
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="min-h-screen bg-white text-black selection:bg-black/10 selection:text-black font-sans">
      {/* The horizontal clip lives on this wrapper, not on <main>: on <main> it
          degrades iOS touch-scroll for any horizontal strip on the page
          (motion-interaction-rulebook.md §5.5). */}
      <div className="relative w-full overflow-hidden">
        <MinimalHeader />

        {/* ── EV DEADLINE COUNTDOWN BANNER ─────────────── */}
        <div className="fixed top-[80px] left-0 right-0 z-40 bg-black/95 backdrop-blur-sm border-y border-white/[0.06] flex items-center min-h-[42px]">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-center gap-2.5 sm:gap-4">
            <span className="text-white text-xs font-semibold tracking-[0.04em] shrink-0">
              Save €5,000 on EV imports
            </span>
            <span className="text-white/20">·</span>
            <span className="flex items-center gap-1.5 text-xs font-bold tracking-[0.04em] whitespace-nowrap shrink-0">
              <span className="text-white/70 font-normal hidden sm:inline">
                ends in
              </span>
              <span className="text-sapphire-light">
                {timeLeft.months}
                <span className="text-white/70 font-normal">mo</span>
              </span>
              <span className="text-sapphire-light">
                {timeLeft.days}
                <span className="text-white/70 font-normal">d</span>
              </span>
              <span className="text-sapphire-light">
                {timeLeft.hours}
                <span className="text-white/70 font-normal">h</span>
              </span>
            </span>
            <a
              href="#inquiry"
              className="shrink-0 text-xs font-bold uppercase tracking-[0.1em] text-sapphire-light border border-sapphire-light/50 rounded-full px-3 py-1 hover:bg-sapphire hover:text-white transition-colors"
            >
              Enquire
            </a>
          </div>
        </div>

        {/* ── HERO ─────────────────────────────────────── */}
        <PageHero
          offset
          tagline="Japan → Ireland · Grade 4 and Above"
          title="Import Japanese Cars to Ireland."
          intro="Tell us the car you want. We find a grade 4+ example across Japan, inspect it and ship it to an Irish port — with the VRT figure and the paperwork to register it."
          image="/import-cars/hero-land-cruiser.webp"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#inquiry" className={heroPrimary}>
              Begin Your Import Inquiry
              <ArrowRight
                size={18}
                className="transition-feedback group-hover:translate-x-1"
              />
            </a>
            <a href="/ireland-cost-calculator" className={heroQuiet}>
              Estimate your import costs
            </a>
          </div>
        </PageHero>

        {/* ── TRUST BADGES ────────────────────────────── */}
        <section className="py-5 px-6 border-y border-black/5 bg-white relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center sm:justify-center gap-x-8 gap-y-2.5">
              {TRUST_BADGES.map((badge) => (
                <div
                  key={badge}
                  className="flex items-center gap-1.5 text-zinc-500 text-xs sm:text-sm font-medium"
                >
                  <CheckCircle2 size={12} className="text-sapphire shrink-0" />
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── MANIFESTO ───────────────────────────────── */}
        <section className="py-16 md:py-20 px-6 bg-white border-b border-black/5 relative z-10 overflow-hidden">
          <div className="max-w-5xl mx-auto text-center">
            <Reveal
              as="p"
              className="text-2xl md:text-4xl lg:text-[2.75rem] font-medium text-balance tracking-tight leading-tight text-zinc-500"
            >
              For 15 years, we supplied the top car dealers around the world.
              Now we're going direct —{" "}
              <span className="text-black">
                offering you that experience to import a top-quality car from
                Japan
              </span>{" "}
              and ship it to Ireland.
            </Reveal>
          </div>
        </section>

        {/* ── WHY JAPAN ───────────────────────────────── */}
        <section className="py-16 md:py-20 px-6 max-w-7xl mx-auto relative z-10">
          <Reveal y={40} duration={0.8} className="mb-10 text-center">
            <p className="text-sm font-medium text-zinc-600 mb-4">Why Japan</p>
            <h2 className="text-balance text-4xl md:text-5xl font-bold tracking-tighter text-black mb-6">
              The world's best source
              <br />
              for Irish car imports.
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-zinc-600">
              Three structural advantages that make Japan the standout choice —
              especially since February 2026.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {JAPAN_ADVANTAGES.map((adv, index) => (
              <Reveal
                key={index}
                y={20}
                delay={index * 0.08}
                duration={0.6}
                className="border-t border-black/15 pt-5"
              >
                <div className="relative z-10">
                  <adv.icon
                    aria-hidden
                    strokeWidth={1.75}
                    className="mb-4 h-7 w-7 text-sapphire"
                  />
                  <p className="mb-1 text-sm font-medium text-zinc-600">
                    {adv.subtitle}
                  </p>
                  <h3 className="mb-2 text-xl font-bold tracking-tight text-black">
                    {adv.title}
                  </h3>
                  <p className="text-zinc-500 text-base leading-relaxed">
                    {adv.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Not everyone arriving here has settled on Japan. Rather than lose
            them, hand them the source-agnostic pillar page. */}
          <Reveal
            y={20}
            duration={0.6}
            className="mt-16 text-center text-base text-zinc-500"
          >
            Still weighing up source countries?{" "}
            <Link
              href="/blog/importing-cars-to-ireland"
              className="font-medium text-sapphire underline decoration-sapphire/30 hover:decoration-sapphire transition-colors"
            >
              Our full guide to importing a car to Ireland
            </Link>{" "}
            compares Japan, the UK, the EU and Northern Ireland side by side on
            duty, VAT, VRT and shipping.
          </Reveal>
        </section>

        {/* ── PROCESS ─────────────────────────────────── */}
        <section className="py-16 md:py-20 px-6 bg-zinc-50 border-y border-black/5 relative z-10">
          <div className="max-w-6xl mx-auto">
            <Reveal y={40} duration={0.8} className="mb-10 text-center">
              <p className="text-sm font-medium text-zinc-600 mb-4">
                8–12 Weeks · Japan to Irish Port
              </p>
              <h2 className="text-balance text-4xl md:text-5xl font-bold tracking-tighter text-black mb-6">
                We find it, inspect it and
                <br />
                export it to an Irish port.
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-zinc-600">
                Need help with clearance? We guide you at every step and support
                you through clearing the car at the port.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((step, index) => (
                <Reveal
                  key={index}
                  y={40}
                  delay={index * 0.1}
                  duration={0.6}
                  className="border-t border-black/15 pt-5"
                >
                  <span className="mb-3 block text-4xl font-bold tracking-tighter text-zinc-500 tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="text-xl font-bold text-black mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[0.9375rem] leading-relaxed text-zinc-600">
                    {step.desc}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── COST BREAKDOWN ──────────────────────────── */}
        <section className="py-16 md:py-20 px-6 bg-white relative z-10">
          <div className="max-w-5xl mx-auto">
            <Reveal y={40} duration={0.8} className="mb-10 text-center">
              <p className="text-sm font-medium text-zinc-600 mb-4">
                The Numbers
              </p>
              <h2 className="text-balance text-4xl md:text-5xl font-bold tracking-tighter text-black mb-6">
                Your budget is the landed cost,
                <br className="hidden md:block" /> not the car price.
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-zinc-600">
                We find the best car that fits it, and itemise every euro before
                you commit.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              {/* Breakdown card */}
              <Reveal
                y={24}
                duration={0.6}
                className="bg-white rounded-[2rem] border border-black/8 shadow-[0_20px_40px_rgba(0,0,0,0.06)] overflow-hidden"
              >
                <div className="pa-lacquer px-7 py-5">
                  <p className="text-sm text-white/70 mb-1">
                    Illustrative Example
                  </p>
                  <p className="text-white font-bold text-lg">
                    Japan-Built Hybrid Import
                  </p>
                  <p className="mt-0.5 text-sm text-white/70">
                    3-year-old Toyota hybrid, average mileage
                  </p>
                </div>
                <div className="px-7 py-5">
                  {COST_GROUPS.map((group, groupIndex) => (
                    <div key={group.heading}>
                      <p
                        className={`text-sm font-semibold text-zinc-600 pb-1 ${groupIndex === 0 ? "pt-0" : "pt-4"}`}
                      >
                        {group.heading}
                      </p>
                      {group.rows.map((row, rowIndex) => {
                        const isLastRow =
                          groupIndex === COST_GROUPS.length - 1 &&
                          rowIndex === group.rows.length - 1;
                        return (
                          <div
                            key={row.label}
                            className={`flex justify-between items-center py-2.5 ${isLastRow ? "" : "border-b border-black/5"}`}
                          >
                            <span className="text-zinc-600 text-sm">
                              {row.label}
                            </span>
                            <span
                              className={`text-sm font-bold ${row.green ? "text-emerald-700" : "text-black"}`}
                            >
                              {row.value}
                            </span>
                          </div>
                        );
                      })}
                      {group.subtotal && (
                        <div className="flex justify-between items-center py-2.5 border-b border-black/5">
                          <span className="text-black text-sm font-bold">
                            {group.subtotal.label}
                          </span>
                          <span className="text-sm font-bold text-black">
                            {group.subtotal.value}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-5 border-t-2 border-black mt-2">
                    <span className="font-bold text-black">
                      Landed cost — your total
                    </span>
                    <span className="font-bold text-2xl text-black">
                      ~€18,025
                    </span>
                  </div>
                </div>
              </Reveal>

              {/* Comparison + context */}
              <Reveal
                y={24}
                delay={0.08}
                duration={0.6}
                className="flex flex-col gap-5"
              >
                <div className="bg-zinc-50 rounded-[2rem] border border-black/5 p-8">
                  <p className="mb-2 text-sm font-medium text-zinc-600">
                    Irish Forecourt Equivalent
                  </p>
                  <p className="text-4xl font-bold text-black mb-2">
                    €22,000 – €26,000
                  </p>
                  <p className="text-zinc-500 text-sm">
                    Same model, same age, same spec — from a dealer in Ireland.
                  </p>
                </div>

                <div className="bg-sapphire rounded-[2rem] p-8 text-white">
                  <p className="mb-2 text-sm font-medium text-white/85">
                    Your Potential Saving
                  </p>
                  <p className="text-4xl font-bold mb-2">€4,000 – €8,000+</p>
                  <p className="text-white/75 text-sm">
                    After duty, VAT, VRT and freight — on a lower-mileage, grade
                    4+ car you see inspected before you pay.
                  </p>
                </div>

                <p className="text-xs text-zinc-500 px-2 leading-relaxed">
                  Figures are indicative. Actual VRT is charged on Revenue's
                  OMSP and varies by model, year, and mileage. You get a full
                  landed-cost breakdown before you authorise the purchase. Learn
                  more about{" "}
                  <a
                    href="/blog/cost-of-importing-a-car-to-ireland"
                    className="underline decoration-zinc-300 hover:decoration-zinc-500 hover:text-zinc-600 transition-colors"
                  >
                    how much it costs to import a car to Ireland
                  </a>{" "}
                  or the{" "}
                  <a
                    href="/blog/cheapest-cars-to-import-to-ireland"
                    className="underline decoration-zinc-300 hover:decoration-zinc-500 hover:text-zinc-600 transition-colors"
                  >
                    cheapest cars to import
                  </a>
                  , or see{" "}
                  <Link
                    href="/blog/importing-cars-to-ireland"
                    className="underline decoration-zinc-300 hover:decoration-zinc-500 hover:text-zinc-600 transition-colors"
                  >
                    how these charges are calculated for every source country
                  </Link>
                  .
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── EV URGENCY ──────────────────────────────── */}
        <section className="py-14 px-6 pa-lacquer relative z-10">
          <div className="max-w-5xl mx-auto">
            <Reveal
              y={20}
              duration={0.6}
              className="flex flex-col md:flex-row items-center gap-8 md:gap-12"
            >
              <div className="text-center md:text-left flex-1">
                <p className="text-sm font-semibold text-sapphire-light mb-3">
                  Extended by Budget 2027 — Until 31 December 2028
                </p>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                  Up to €5,000 VRT Relief on Electric Vehicle Imports
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  Battery EVs pay the lowest VRT rate (7%), zero NOx levy, and
                  qualify for up to €5,000 VRT relief — if registered by 31
                  December 2028. Budget 2027 extended the relief by two years,
                  and the date that counts is registration in Ireland, not
                  purchase or shipping.
                </p>
              </div>
              <a
                href="#inquiry"
                className="shrink-0 px-8 py-3.5 pa-gloss font-bold rounded-full transition-colors text-sm whitespace-nowrap shadow-[0_8px_24px_rgba(21,70,200,0.3)]"
              >
                Enquire Now
              </a>
            </Reveal>
          </div>
        </section>

        {/* ── INQUIRY FORM ────────────────────────────── */}
        <section
          id="inquiry"
          className="py-16 md:py-20 px-6 relative flex flex-col justify-center items-center bg-zinc-50 border-t border-black/5 z-10 overflow-hidden"
        >
          <Reveal
            y={40}
            duration={1}
            className="relative z-10 text-center max-w-4xl mx-auto mb-16"
          >
            <p className="text-sm font-medium text-zinc-600 mb-4">
              Free · No Commitment
            </p>
            <h2 className="text-balance text-4xl md:text-5xl font-bold tracking-tighter text-black mb-6">
              Tell us exactly what
              <br />
              you want to import.
            </h2>
            <p className="text-xl md:text-2xl text-zinc-500 max-w-2xl mx-auto">
              We'll come back with a{" "}
              <span className="text-black font-medium">
                full landed-cost breakdown
              </span>{" "}
              — our price for the car and freight to an Irish port, plus the
              duty, VAT and VRT you'll pay Revenue — before you commit a single
              euro.
            </p>
          </Reveal>

          <div className="w-full relative z-20">
            <Suspense
              fallback={
                <div className="w-full max-w-3xl mx-auto h-[550px] flex items-center justify-center bg-white rounded-[2rem] border border-black/5 text-zinc-500">
                  Loading form...
                </div>
              }
            >
              <RequestForm prefill={IRELAND_PREFILL} defaultPhoneCountry="IE" />
            </Suspense>
          </div>

          <FAQSection data={IRELAND_FAQS} />
        </section>

        {/* ── PREFERRED SOURCE ─────────────────────────── */}
        <section className="px-6 py-20 max-w-4xl mx-auto">
          <PreferredSourceCallout />
        </section>
      </div>
    </main>
  );
}
