"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Anchor,
  ArrowRight,
  CalendarClock,
  Gauge,
  Globe2,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { type ReactNode, Suspense, useMemo, useState } from "react";
import {
  type Destination,
  DestinationChips,
  DestinationPanel,
} from "@/components/DestinationPicker";
import FAQSection from "@/components/faqSection";
import GalleryPreview from "@/components/GalleryPreview";
import GlobalPartnersStrip from "@/components/GlobalPartnersStrip";
import MinimalHeader from "@/components/MinimalHeader";
import PageHero, { heroPrimary } from "@/components/PageHero";
import PreferredSourceCallout from "@/components/PreferredSourceCallout";
import ValueProps from "@/components/ValueProps";
import { Reveal } from "@/components/Reveal";
import RequestForm from "@/components/requestForm";
import { japanImportCampaignConfig } from "@/config/landing-pages";
import { scrollBehavior, springTransition } from "@/lib/fluid";

// Vehicles are surfaced by their search tag, which mirrors this page's URL
// slug so the gallery stays scoped to this campaign's stock.
const CAMPAIGN_TAG = "import-japanese-cars";

// The cars we buy most often in Japan. Everything here is sourced
// in Japan; not everything here was built there. `make` must match a value in
// the request form's CAR_MAKES list so the prefill lands on a valid option;
// `model` prefills the free-text/model field.
//
// Card images are model-correct photos from Wikimedia Commons (CC-licensed),
// cut out and re-composited onto a uniform dark studio backdrop with a soft
// contact shadow, so the whole grid reads as one set. Self-hosted under
// /public/import-cars with any visible number plates blurred. Every asset is
// stored nose-right — several of the source photographs were mirrored in the
// file rather than flipped in CSS, so a hover transform can never un-flip
// them — and every asset is 4:3, matching the card, so nothing is ever cropped.
// The dark backdrop is what lets the card carry the same black legibility
// gradient as the India campaign page; over the old light studio floor that
// gradient read as a smear.
type FastMover = {
  name: string;
  make: string;
  model: string;
  blurb: string;
  image: string;
};

// The grid is split into jump-linked groups so a buyer who came for a van
// isn't scrolling past nine hatchbacks to find one. `id` is the anchor target
// used by the jump nav at the top of the models section.
type ModelGroup = {
  id: string;
  label: string;
  title: string;
  blurb: string;
  cars: FastMover[];
};

const MODEL_GROUPS: ModelGroup[] = [
  {
    id: "hybrids-and-hatchbacks",
    label: "Hybrids & Hatchbacks",
    title: "Fuel-efficient hybrids and small hatchbacks.",
    blurb:
      "These are the highest-volume cars we import, and for most private buyers they are the cheapest way to own a reliable car. Japanese owners trade them in early, so they reach auction with low verified mileage and a full inspection history, and their small engines and low emissions keep import duty and registration tax down in nearly every country we ship to.",
    cars: [
      {
        name: "Toyota Aqua",
        make: "Toyota",
        model: "Aqua",
        blurb:
          "Japan's best-selling compact hybrid, and the cheapest hybrid we export.",
        image: "/import-cars/aqua.webp",
      },
      {
        name: "Toyota Prius",
        make: "Toyota",
        model: "Prius",
        blurb:
          "The car that established the hybrid, and still the most economical saloon we ship.",
        image: "/import-cars/prius.webp",
      },
      {
        name: "Honda Fit",
        make: "Honda",
        model: "Fit",
        blurb:
          "A compact hatchback with far more cabin and boot space than its footprint suggests.",
        image: "/import-cars/fit.webp",
      },
      {
        name: "Honda Vezel",
        make: "Honda",
        model: "Vezel",
        blurb:
          "Honda's compact hybrid crossover, sized for cities and priced below a Harrier.",
        image: "/import-cars/vezel.webp",
      },
      {
        name: "Nissan Note e-POWER",
        make: "Nissan",
        model: "Note e-POWER",
        blurb:
          "The petrol engine only charges the battery, so it drives like an EV but never needs plugging in.",
        image: "/import-cars/note.webp",
      },
      {
        name: "Suzuki Swift",
        make: "Suzuki",
        model: "Swift",
        blurb:
          "A light, mechanically simple city car that is cheap to run and easy to get parts for.",
        image: "/import-cars/swift.webp",
      },
    ],
  },
  {
    id: "suvs-and-4x4s",
    label: "SUVs & 4x4s",
    title: "Land Cruisers and premium SUVs.",
    blurb:
      "Japan registers more Land Cruisers than almost any other market and sells them on while they are still young, which is why a Japanese-sourced 4x4 usually lands cheaper than the equivalent car bought locally. Every vehicle in this group is right-hand drive as standard, and you see its grade and our own inspection findings before you commit.",
    cars: [
      {
        name: "Toyota Harrier",
        make: "Toyota",
        model: "Harrier",
        blurb:
          "Toyota's premium SUV, and the single most requested import across East Africa.",
        image: "/import-cars/harrier.webp",
      },
      {
        name: "Land Cruiser Prado",
        make: "Toyota",
        model: "Land Cruiser Prado",
        blurb:
          "Genuine Land Cruiser capability in a smaller, cheaper and more economical body.",
        image: "/import-cars/prado.webp",
      },
      {
        name: "Land Cruiser 200",
        make: "Toyota",
        model: "Land Cruiser 200",
        blurb:
          "The V8 Land Cruiser flagship, and the benchmark for long-distance reliability.",
        image: "/import-cars/lc200.webp",
      },
      {
        name: "Land Cruiser 300",
        make: "Toyota",
        model: "Land Cruiser 300",
        blurb:
          "The current Land Cruiser, available from Japan while local waiting lists are still years long.",
        image: "/import-cars/lc300.webp",
      },
      {
        name: "Lexus LX 600",
        make: "Lexus",
        model: "LX 600",
        blurb:
          "Land Cruiser 300 mechanicals underneath a Lexus cabin and finish.",
        image: "/import-cars/lx600.webp",
      },
      {
        name: "Land Cruiser 70 Series",
        make: "Toyota",
        model: "Land Cruiser 70 Series",
        blurb:
          "The utilitarian Land Cruiser built for the hardest conditions, and back in production.",
        image: "/import-cars/lc70.webp",
      },
      {
        name: "Mercedes-Benz G-Class",
        make: "Mercedes-Benz",
        model: "G-Class",
        blurb:
          "The G-Wagon, reaching auction with the low mileage typical of Japanese ownership.",
        image: "/import-cars/gwagon.webp",
      },
    ],
  },
  {
    id: "vans-and-people-movers",
    label: "Vans & People Movers",
    title: "Seven and eight-seat vans.",
    blurb:
      "Japanese people movers are built around sliding doors, a flat floor and a genuinely usable third row, which is why they are the default choice for large families and for private hire work in most of the markets we serve. Hybrid versions are widely available and keep both fuel bills and emissions-based import taxes low.",
    cars: [
      {
        name: "Toyota Alphard",
        make: "Toyota",
        model: "Alphard",
        blurb:
          "Toyota's luxury people mover, with reclining business-class seats in the second row.",
        image: "/import-cars/alphard.webp",
      },
      {
        name: "Toyota Noah",
        make: "Toyota",
        model: "Noah",
        blurb:
          "An eight-seat van with sliding doors, offered as a hybrid with very low running costs.",
        image: "/import-cars/noah.webp",
      },
      {
        name: "Toyota Voxy",
        make: "Toyota",
        model: "Voxy",
        blurb:
          "Mechanically the same van as the Noah, with sportier styling and trim.",
        image: "/import-cars/voxy.webp",
      },
    ],
  },
  {
    id: "luxury-and-performance",
    label: "Luxury & Performance",
    title: "Premium saloons and performance cars.",
    blurb:
      "Japan's shaken inspection regime makes older cars expensive to keep, so premium models leave first ownership early and arrive at auction with mileage you can verify against the country's own inspection records. That is how a European executive saloon or a Japanese performance car reaches you for less than the local equivalent costs.",
    cars: [
      {
        name: "Mercedes-Benz C-Class",
        make: "Mercedes-Benz",
        model: "C-Class",
        blurb:
          "Executive saloon comfort, with the low mileage typical of Japanese ownership.",
        image: "/import-cars/mercedes.webp",
      },
      {
        name: "BMW 3 Series",
        make: "BMW",
        model: "3 Series",
        blurb: "BMW's compact executive saloon, imported direct from Japan.",
        image: "/import-cars/bmw.webp",
      },
      {
        name: "Nissan GT-R",
        make: "Nissan",
        model: "GT-R",
        blurb:
          "Nissan's flagship performance car, exported from the country that builds it.",
        image: "/import-cars/gtr.webp",
      },
    ],
  },
];

// ── Destination content ──────────────────────────────────────────────────────
// One entry per country button. The UI lives in @/components/DestinationPicker
// (shared with the India page); only the copy is page-specific, because the
// duty and origin rules below are written for a Japan-built car.
// `readMoreHref` points at the dedicated per-country page — Ireland's and the
// UK's are live; the rest are planned pages.
const DESTINATIONS: Destination[] = [
  {
    key: "uk",
    label: "United Kingdom",
    formCountry: "United Kingdom",
    headline: "The United Kingdom sets no age limit on imported cars.",
    body: "No age limit, no steering conversion, and a DVLA process we've run hundreds of times. From a daily-driver Aqua to a GR Yaris or an Alphard the family will fight over, we prepare the NOVA notification for the 14-day window and your DVLA registration pack — with duty and VAT locked into your quote before you commit.",
    facts: [
      { icon: Gauge, label: "No import age limit" },
      { icon: ShieldCheck, label: "NOVA and DVLA paperwork prepared" },
      { icon: CalendarClock, label: "Typically 8–12 weeks order to arrival" },
      { icon: Anchor, label: "RoRo or container to UK ports" },
    ],
    popular:
      "Most requested for the UK: Toyota Aqua, Prius and Alphard, the GR Yaris, and the Honda Vezel.",
    // The UK has its own landing page (2026-10-07); the old
    // /import-japanese-cars-to-uk target was never built and 404ed.
    readMoreHref: "/import-japanese-cars/uk",
    readMoreLabel: "Import Japanese cars to the UK",
  },
  {
    key: "ireland",
    label: "Ireland",
    formCountry: "Ireland",
    headline: "Japan-built cars enter Ireland at zero customs duty.",
    body: "Japan-built cars enter Ireland at 0% customs duty under the EU–Japan agreement, and efficient Japanese hybrids sit in the low VRT bands. You get a lower-mileage car graded 4 or above, inspected before you pay. We calculate your VRT before you commit, ship the car to an Irish port, and prepare the declarations and the NCTS pack.",
    facts: [
      { icon: Gauge, label: "0% duty on Japan-built cars" },
      { icon: ShieldCheck, label: "VRT calculated before you commit" },
      { icon: CalendarClock, label: "Typically 8–12 weeks to an Irish port" },
      { icon: Anchor, label: "NCTS pack prepared for you" },
    ],
    popular:
      "Most requested for Ireland: Toyota Prius and Aqua, the Honda Fit Hybrid and Vezel, and the Nissan Note e-POWER.",
    readMoreHref: "/import-japanese-cars-to-ireland",
  },
  {
    key: "kenya",
    label: "Kenya",
    formCountry: "Kenya",
    headline:
      "Kenya admits vehicles under eight years old, inspected before export.",
    body: "Kenya's rules are strict — under 8 years old, right-hand drive, mandatory pre-export roadworthiness inspection — and that's precisely why importing through us pays. We export age-compliant stock, book the KEBS-compliance inspection in Japan, and ship your car to Mombasa with every duty calculated in the quote you approved — payable by you when you clear it.",
    facts: [
      { icon: Gauge, label: "8-year age rule — compliant stock only" },
      { icon: ShieldCheck, label: "Pre-export inspection arranged in Japan" },
      { icon: CalendarClock, label: "Typically 6–10 weeks order to arrival" },
      { icon: Anchor, label: "Clearance support at Mombasa" },
    ],
    popular:
      "Most requested for Kenya: the Toyota Harrier, Fielder, Vitz, Probox and Land Cruiser Prado.",
    readMoreHref: "/import-japanese-cars-to-kenya",
  },
  {
    key: "tanzania",
    label: "Tanzania",
    formCountry: "Tanzania",
    headline:
      "Tanzania has no age limit, but older cars carry extra excise duty.",
    body: "Tanzania welcomes a wider range of Japanese imports than its neighbours: there's no outright age limit, though cars over 10 years old carry extra excise — which we build into your landed quote so the number never moves. Pre-shipment inspection is arranged in Japan, and we support your car's clearance through Dar es Salaam with the file prepared and our team on it throughout.",
    facts: [
      { icon: Gauge, label: "No age ban — excise built into quote" },
      { icon: ShieldCheck, label: "Pre-shipment inspection arranged" },
      { icon: CalendarClock, label: "Typically 6–10 weeks order to arrival" },
      { icon: Anchor, label: "Clearance support at Dar es Salaam" },
    ],
    popular:
      "Most requested for Tanzania: the Toyota IST, Harrier, Noah, Raum and Land Cruiser.",
    readMoreHref: "/import-japanese-cars-to-tanzania",
  },
  {
    key: "uganda",
    label: "Uganda",
    formCountry: "Uganda",
    headline: "Japanese cars are among Uganda's most popular imports.",
    body: "Uganda sets an age limit on imported vehicles, so a younger Japanese car is the sweet spot. Tell us the car you want and we'll confirm Uganda's rules for it, then give you the full landed figure before you commit — what you pay us, and what you pay at the border.",
    facts: [
      { icon: Gauge, label: "Age rules confirmed first" },
      { icon: ShieldCheck, label: "Taxes calculated up front" },
      { icon: CalendarClock, label: "Timeline quoted up front" },
      { icon: Anchor, label: "Grade 4 and above" },
    ],
    popular:
      "Most requested for Uganda: the Toyota Harrier, Premio, Wish, Hiace and Fielder.",
    readMoreHref: "/import-japanese-cars-to-uganda",
  },
  {
    key: "cyprus",
    label: "Cyprus",
    formCountry: "Cyprus",
    headline: "Cyprus drives on the left, so a Japanese car suits its roads.",
    body: "Every car from Japan is right-hand drive, which is what Cyprus drives. As an EU member, Cyprus takes Japan-built cars at 0% customs duty under the EU–Japan agreement. Tell us the car you want and we'll confirm the rules for it and quote one landed price before you commit.",
    facts: [
      { icon: Gauge, label: "0% duty on Japan-built cars" },
      { icon: ShieldCheck, label: "Rules confirmed before you commit" },
      { icon: CalendarClock, label: "Timeline quoted up front" },
      { icon: Anchor, label: "Shipped to Cyprus" },
    ],
    popular:
      "Tell us the car you want in the form and we will quote it to Cyprus in full.",
    // No dedicated Cyprus guide page exists, so this stays null rather than
    // pointing the CTA at a 404.
    readMoreHref: null,
  },
  {
    key: "other",
    label: "Other",
    formCountry: null,
    headline:
      "We ship to right-hand-drive markets beyond our six core countries.",
    body: "Beyond our six core markets we ship to right-hand-drive countries worldwide — across the Caribbean, southern Africa, and the Pacific. Every destination gets the same treatment: the grade and our inspection before payment, your country's rules confirmed before you commit, and the whole landed figure itemised — what you pay us, and what you pay at your border. Tell us your country in the form and we'll come back with the exact rules, timeline and cost.",
    facts: [
      { icon: Globe2, label: "RHD markets worldwide" },
      { icon: ShieldCheck, label: "Local rules confirmed before you pay" },
      { icon: CalendarClock, label: "Timeline quoted per destination" },
      { icon: Anchor, label: "RoRo & container routes globally" },
    ],
    popular:
      "Tell us your destination in the form and we will map the route and quote it in full.",
    readMoreHref: null,
  },
];

export default function JapanImportLanding({
  tools,
}: {
  /** The tools section, rendered on the server and passed in. */
  tools?: ReactNode;
}) {
  const config = japanImportCampaignConfig;

  // Country pill → destination panel + form countryOfImport prefill.
  // Model card → make/model prefill. Both merge into one memoised prefill so
  // the form's sync effect applies changes without wiping typed fields.
  const [destination, setDestination] = useState<Destination | null>(null);
  const [selectedModel, setSelectedModel] = useState<FastMover | null>(null);
  const [showNotice, setShowNotice] = useState(false);

  const prefill = useMemo(() => {
    const p: {
      make?: string;
      vehicle_model?: string;
      countryOfImport?: string;
    } = {};
    if (selectedModel) {
      p.make = selectedModel.make;
      p.vehicle_model = selectedModel.model;
    }
    if (destination?.formCountry) p.countryOfImport = destination.formCountry;
    return Object.keys(p).length > 0 ? p : undefined;
  }, [selectedModel, destination]);

  const handleDestinationSelect = (dest: Destination) => {
    setDestination(dest);
    document
      .getElementById("destination")
      ?.scrollIntoView({ behavior: scrollBehavior(), block: "nearest" });
  };

  const handleModelSelect = (model: FastMover) => {
    setSelectedModel(model);
    setShowNotice(true);
    setTimeout(() => setShowNotice(false), 7000);
    document
      .getElementById("inquiry")
      ?.scrollIntoView({ behavior: scrollBehavior() });
  };

  // "Something else" card — the grid is a shortlist, not the catalogue, so this
  // is the escape hatch for everyone whose car isn't on it. Drops the model
  // selection so the form arrives blank; the destination stays, because that
  // was chosen deliberately up in the hero and silently discarding it would be
  // the surprising behaviour, not the helpful one.
  const handleOpenBlankInquiry = () => {
    setSelectedModel(null);
    setShowNotice(false);
    document
      .getElementById("inquiry")
      ?.scrollIntoView({ behavior: scrollBehavior() });
  };

  return (
    <main className="min-h-screen bg-white text-black selection:bg-black/10 selection:text-black font-sans">
      {/* The horizontal clip lives on this wrapper, not on <main>: on <main> it
          degrades iOS touch-scroll for any horizontal strip on the page
          (motion-interaction-rulebook.md §5.5). */}
      <div className="relative w-full overflow-hidden">
        <MinimalHeader />

        {/* ── HERO ─────────────────────────────────────── */}
        <PageHero
          tagline={config.hero.tagline}
          title={config.hero.title}
          intro={config.hero.subtitle}
          image={config.hero.backgroundImage}
        >
          {/* Country selector — drives the destination panel + form prefill */}
          <DestinationChips
            destinations={DESTINATIONS}
            selected={destination}
            onSelect={handleDestinationSelect}
          />
          <a href="#models" className={`${heroPrimary} mt-7`}>
            See the cars we import
            <ArrowRight
              size={18}
              className="transition-feedback group-hover:translate-x-1"
            />
          </a>
        </PageHero>

        {/* ── DESTINATION PANEL ────────────────────────── */}
        <DestinationPanel
          destination={destination}
          emptyHeadline="Import direct from Japan — a grade 4+ car, inspected before you pay, with one landed price and the paperwork support to import it."
          emptyBody="Tell us the model and spec you want. We search dealers and auctions across Japan, send you the grade and our inspection findings before any money moves, and give you the whole landed figure itemised — the CNF price you pay us for the car, shipping and marine cover to your port, and the duty and taxes you pay on arrival. Choose your destination above to see the rules and timeline for your country."
        />

        {/* ── MODEL CARDS, BY CATEGORY ─────────────────── */}
        <section
          id="models"
          className="py-16 md:py-24 px-6 bg-white relative z-10 border-t border-black/5 scroll-mt-24"
        >
          <div className="max-w-[1400px] mx-auto">
            <Reveal
              y={30}
              duration={0.7}
              className="text-center mb-10 md:mb-14 max-w-3xl mx-auto"
            >
              <p className="text-sm font-medium text-zinc-500 mb-4">
                Select a model to begin
              </p>
              <h2 className="text-balance text-3xl md:text-5xl font-bold tracking-tighter text-black mb-5">
                Choose the car you want to import.
              </h2>
              <p className="text-lg text-zinc-500">
                Every model below is one we export regularly from Japan. Select
                one and we will open the inquiry form with it filled in, or use
                the card at the end to tell us about something else.
              </p>
            </Reveal>

            {/* Jump nav — the grid is long enough that a van buyer shouldn't have
              to scroll past every hatchback to reach the Noah. */}
            <Reveal
              y={16}
              duration={0.5}
              className="flex flex-wrap justify-center gap-2 md:gap-3 mb-14 md:mb-20"
            >
              {MODEL_GROUPS.map((group) => (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  className="px-5 py-2.5 rounded-full text-sm font-bold border border-black/15 text-black bg-white hover:border-black/40 hover:-translate-y-0.5 transition-feedback"
                >
                  {group.label}
                </a>
              ))}
            </Reveal>

            {MODEL_GROUPS.map((group, groupIndex) => (
              <div
                key={group.id}
                id={group.id}
                className="mb-14 scroll-mt-28 last:mb-0"
              >
                <div className="grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4">
                  <Reveal
                    y={24}
                    duration={0.6}
                    className={`col-span-2 self-center ${
                      // The words take the cells the cars leave, so every row is full.
                      {
                        1: "",
                        2: "lg:col-span-2",
                        3: "lg:col-span-1",
                        0: "lg:col-span-4",
                      }[
                        (
                          group.cars.length +
                            (groupIndex === MODEL_GROUPS.length - 1 ? 1 : 0)
                        ) % 4
                      ]
                    }`}
                  >
                    <p className="text-sm font-medium text-zinc-500 mb-3">
                      {group.label}
                    </p>
                    <h3 className="mb-3 text-2xl font-bold tracking-tighter text-balance text-black md:text-3xl">
                      {group.title}
                    </h3>
                    <p className="max-w-3xl text-[0.9375rem] leading-relaxed text-zinc-600">
                      {group.blurb}
                    </p>
                  </Reveal>

                  {group.cars.map((model, index) => (
                    <Reveal
                      key={model.name}
                      y={24}
                      delay={(index % 4) * 0.06}
                      duration={0.5}
                    >
                      <button
                        type="button"
                        onClick={() => handleModelSelect(model)}
                        aria-label={`Enquire about importing a ${model.name} from Japan`}
                        className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[1.5rem] border border-black/8 bg-white text-left transition-feedback hover:-translate-y-1 hover:border-black/25 hover:shadow-[0_24px_40px_-24px_rgba(0,0,0,0.35)]"
                      >
                        {/* The frame matches the source image's own 4:3, so
                          nothing is cropped and nothing sits over the car. */}
                        {/* biome-ignore lint/performance/noImgElement: studio cut-out, per site convention */}
                        <img
                          src={model.image}
                          alt={`${model.name} exported from Japan by Providence Auto`}
                          loading="lazy"
                          className="aspect-[4/3] w-full bg-zinc-900 object-cover"
                        />
                        <span className="flex flex-1 flex-col gap-1 p-4">
                          <span className="text-base leading-tight font-bold tracking-tight text-black">
                            {model.name}
                          </span>
                          <span className="text-sm leading-snug text-zinc-600">
                            {model.blurb}
                          </span>
                        </span>
                      </button>
                    </Reveal>
                  ))}

                  {/* Escape hatch for anything not on the shortlist, parked at the
                    end of the final group. Deliberately styled as an outline
                    rather than a photo card so it reads as an action, not one
                    more vehicle. */}
                  {groupIndex === MODEL_GROUPS.length - 1 && (
                    <Reveal
                      y={24}
                      delay={(group.cars.length % 4) * 0.06}
                      duration={0.5}
                    >
                      <button
                        type="button"
                        onClick={handleOpenBlankInquiry}
                        aria-label="Enquire about a model that is not listed"
                        className="group flex h-full min-h-40 w-full cursor-pointer flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-black/25 bg-zinc-50 px-4 text-center transition-feedback hover:-translate-y-1 hover:border-sapphire hover:bg-white"
                      >
                        <span className="pa-gloss mb-3 flex h-11 w-11 items-center justify-center rounded-full">
                          <Plus size={20} />
                        </span>
                        <span className="text-black text-base md:text-lg font-bold tracking-tight">
                          More
                        </span>
                        <span className="text-zinc-500 text-xs font-medium mt-0.5">
                          Tell us any make or model
                        </span>
                      </button>
                    </Reveal>
                  )}
                </div>
              </div>
            ))}

            <Reveal y={20} duration={0.6} className="text-center mt-12">
              <p className="text-zinc-500 max-w-3xl mx-auto">
                This is a shortlist, not our catalogue. If you are after a kei
                truck, a Toyota Hiace, a GR-badged model or anything else sold
                in Japan,{" "}
                <a
                  href="#inquiry"
                  className="text-black font-medium underline decoration-1 underline-offset-4 hover:decoration-2"
                >
                  describe it in the inquiry form
                </a>{" "}
                and we will find it in Japan for you.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Live inventory scoped to this campaign's tag (mirrors the URL slug). */}
        <div className="px-6 md:px-8 bg-white relative z-10 border-t border-black/5">
          <div className="max-w-[1400px] mx-auto">
            <GalleryPreview
              tags={[CAMPAIGN_TAG]}
              eyebrow="In Stock"
              title="Available Now From Japan"
              subtitle="Cars we have already found and graded in Japan, ready to ship to your country."
            />
          </div>
        </div>

        {/* ── MANIFESTO / INTRO ────────────────────────── */}
        <section className="py-16 md:py-20 px-6 bg-white border-y border-black/5 relative z-10 overflow-hidden">
          <div className="max-w-5xl mx-auto text-center">
            <Reveal
              as="p"
              className="text-2xl md:text-4xl lg:text-[2.75rem] font-medium text-balance tracking-tight leading-tight text-zinc-500"
            >
              {config.intro.text.replace(config.intro.highlight, "")}{" "}
              <span className="text-black">{config.intro.highlight}</span>
            </Reveal>
          </div>
        </section>

        {/* ── VALUE PROPS ──────────────────────────────── */}
        <ValueProps
          title={config.valueProps.title}
          features={config.valueProps.features}
          image={{
            src: config.valueProps.containerImage,
            alt: "A Mercedes-Benz G-Class loaded onto a transporter — Providence Auto global logistics for Japanese car imports",
          }}
        />

        {/* ── THE TOOLS, DEMONSTRATED (server-rendered, passed in) ── */}
        {tools}

        {/* ── INQUIRY FORM + FAQ ───────────────────────── */}
        <section
          id="inquiry"
          className="py-16 md:py-24 px-6 relative flex flex-col justify-center items-center bg-zinc-50 border-t border-black/5 z-10 overflow-hidden scroll-mt-20"
        >
          <Reveal
            y={40}
            duration={1}
            className="relative z-10 text-center max-w-4xl mx-auto mb-10"
          >
            <h2 className="text-balance text-4xl md:text-5xl font-bold tracking-tighter text-black mb-6">
              Tell us exactly what you want.
            </h2>
            <p className="text-xl md:text-2xl text-zinc-500 max-w-2xl mx-auto">
              Tell us the car you are after and we will find it in Japan,{" "}
              <span className="text-black font-medium">graded 4 or above</span>,
              and come back to you with a full landed-cost quote for{" "}
              {destination?.formCountry ?? "your country"} before you commit to
              anything.
            </p>
          </Reveal>

          {/* Prefill notice */}
          <AnimatePresence>
            {showNotice && selectedModel && (
              <motion.div
                key="prefill-notice"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={springTransition()}
                className="w-full max-w-3xl mx-auto mb-4 px-6 py-3 bg-sapphire/10 border border-sapphire/20 rounded-2xl text-sapphire text-sm font-medium text-center relative z-20"
              >
                Inquiry pre-filled with{" "}
                <strong>
                  {selectedModel.make} {selectedModel.model}
                </strong>
                {destination?.formCountry && (
                  <>
                    {" "}
                    for <strong>{destination.formCountry}</strong>
                  </>
                )}
                . Now add your spec below.
              </motion.div>
            )}
          </AnimatePresence>

          <div className="w-full relative z-20">
            <Suspense
              fallback={
                <div className="w-full max-w-3xl mx-auto h-[550px] flex items-center justify-center bg-white rounded-[2rem] border border-black/5 text-zinc-500">
                  Loading form...
                </div>
              }
            >
              {/* Keyed on the selection so switching models — or clearing it via
                the "More" card — remounts the form at step 1 with the new
                prefill instead of merging into whatever was already typed.
                RequestForm's prefill effect early-returns on an undefined
                prefill, so without this remount "More" could not blank a form
                that a model card had already filled. Matches the sibling
                campaign pages, which all key this form. */}
              <RequestForm
                key={selectedModel?.name ?? "blank"}
                prefill={prefill}
              />
            </Suspense>
          </div>

          <div className="mt-24 w-full relative z-20">
            <FAQSection data={config.faqs} />
          </div>
        </section>

        {/* ── PARTNERS / AFFILIATES ────────────────────── */}
        <section className="py-16 md:py-24 px-6 bg-white">
          <GlobalPartnersStrip className="mt-0" />
        </section>

        {/* ── PREFERRED SOURCE ─────────────────────────── */}
        <section className="px-6 pb-20 max-w-4xl mx-auto">
          <PreferredSourceCallout />
        </section>

        <style jsx global>{`
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .hide-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
      </div>
    </main>
  );
}
