"use client";

import {
  ArrowUpDown,
  Calendar,
  CalendarClock,
  ChevronDown,
  Cog,
  Filter,
  Fuel,
  ImageOff,
  MapPin,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import FAQSection from "@/components/faqSection";
import MinimalHeader from "@/components/MinimalHeader";
import ValueProps from "@/components/ValueProps";
import { Reveal } from "@/components/Reveal";
import {
  formatLeadPrice as formatLeadPriceFor,
  formatVehicleTitle,
  getLeadPrice,
  type PriceEntry,
} from "@/lib/vehicle";
import { parseGrades } from "@/lib/vehicle-grades";

// Updated to perfectly match your Blueprint Schema
type Dossier = {
  _id: string;
  make: string;
  model: string;
  year: string;
  trim: string;
  countryOfOrigin: string;
  fuelSystem: string;
  transmission: string;
  images: string[];
  heroImageUrl?: string;
  slug?: string;
  pricing?: PriceEntry[];
  features: string[];
  searchTags: string[];
  status: string;
  createdAt?: string;
  isUpcoming?: boolean;
  expectedAvailability?: string;
  // Grade ladder (raw jsonb — run through parseGrades before use)
  grades?: unknown;
};

/** How many filter tags show before "Filter by" is opened. */
const TOP_TAGS = 12;

type SortKey = "newest" | "price-asc" | "price-desc";

// Lowest available price for a card, formatted (e.g. "From £42,000").
function formatLeadPrice(car: Dossier): string | null {
  return formatLeadPriceFor(car.pricing);
}

// Avoids titles like "Lexus Lexus LX500d" when the model already includes the make.
function formatTitle(car: Dossier): string {
  return formatVehicleTitle(car.make, car.model);
}

/**
 * The grade ladder as one line, or null for a model that has none — in which
 * case the card falls back to the dossier's single trim string.
 */
function gradeNames(car: Dossier): string | null {
  const grades = parseGrades(car.grades);
  if (grades.length === 0) return null;
  return grades.map((g) => g.name).join(" · ");
}

function isNewArrival(car: Dossier): boolean {
  if (!car.createdAt) return false;
  const created = new Date(car.createdAt).getTime();
  if (Number.isNaN(created)) return false;
  const FOURTEEN_DAYS = 14 * 24 * 60 * 60 * 1000;
  return Date.now() - created < FOURTEEN_DAYS;
}

// Card image with a soft blur-up fade-in once the asset loads.
function CardImage({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onLoad={() => setLoaded(true)}
      className={`w-full h-full object-cover group-hover:scale-[1.03] transition-feedback ${
        loaded ? "opacity-100 blur-0 scale-100" : "opacity-0 blur-md scale-105"
      }`}
    />
  );
}

export default function GalleryClient({
  dossiers,
  heading = "The cars you can import.",
  intro = "A curated selection of globally-sourced vehicle specifications, ready to be commissioned to your exacting standards.",
  showSupportingSections = true,
  basePath = "/b2c/gallery",
}: {
  dossiers: Dossier[];
  /** The page H1. /b2b/gallery passes its own. */
  heading?: string;
  /** The line under the H1; null drops it. */
  intro?: string | null;
  /**
   * The retail gallery's "Why import" block and FAQ. Off on /b2b/gallery:
   * that copy was written for /b2c/gallery and a landing page carries no
   * section it was not asked for (page-types.md §3).
   */
  showSupportingSections?: boolean;
  /** Where a card links: the retail car page, or /b2b/gallery's dealer page. */
  basePath?: string;
}) {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortKey, setSortKey] = useState<SortKey>("newest");

  // 1. Filter out Drafts, only keep Published items
  const publishedDossiers = useMemo(() => {
    return dossiers.filter((car) => car.status === "Active");
  }, [dossiers]);

  // 2. Extract all unique search tags from all published dossiers
  const availableTags = useMemo(() => {
    const tags = new Set<string>();
    publishedDossiers.forEach((car) => {
      if (car.searchTags) {
        car.searchTags.forEach((tag) => tags.add(tag));
      }
    });
    return Array.from(tags).sort();
  }, [publishedDossiers]);

  // Around 150 tags is a wall, not a filter: the dozen that the most cars carry
  // are on show, and pressing "Filter by" opens the rest.
  const [showAllTags, setShowAllTags] = useState(false);
  const visibleTags = useMemo(() => {
    if (showAllTags || availableTags.length <= TOP_TAGS) return availableTags;
    const count = (tag: string) =>
      publishedDossiers.filter((car) => car.searchTags?.includes(tag)).length;
    const top = [...availableTags]
      .sort((a, b) => count(b) - count(a))
      .slice(0, TOP_TAGS);
    return availableTags.filter(
      (tag) => top.includes(tag) || selectedTags.includes(tag),
    );
  }, [availableTags, publishedDossiers, selectedTags, showAllTags]);

  // 3. Filter logic: If tags are selected, the car must have ALL selected tags
  const filteredDossiers = useMemo(() => {
    const base =
      selectedTags.length === 0
        ? publishedDossiers
        : publishedDossiers.filter((car) =>
            selectedTags.every((tag) => car.searchTags?.includes(tag)),
          );

    const sorted = [...base];
    if (sortKey === "newest") {
      sorted.sort(
        (a, b) =>
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime(),
      );
    } else {
      // Cars without a price sink to the bottom of either price sort.
      const priceOf = (c: Dossier) =>
        getLeadPrice(c.pricing)?.amount ?? Number.POSITIVE_INFINITY;
      sorted.sort((a, b) =>
        sortKey === "price-asc"
          ? priceOf(a) - priceOf(b)
          : priceOf(b) - priceOf(a),
      );
    }
    return sorted;
  }, [publishedDossiers, selectedTags, sortKey]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  return (
    <main className="min-h-screen bg-white text-black selection:bg-black/10 selection:text-black font-sans">
      {/* The horizontal clip lives on this wrapper, not on <main>: on <main> it
          degrades iOS touch-scroll for any horizontal strip on the page
          (motion-interaction-rulebook.md §5.5). */}
      <div className="relative w-full overflow-hidden">
        <MinimalHeader />

        {/* Hero Section */}
        <section className="relative overflow-hidden bg-white px-6 pt-32 pb-8">
          <Reveal
            immediate
            y={40}
            duration={1}
            className="relative z-10 text-center max-w-4xl mx-auto"
          >
            <h1 className="mb-4 text-4xl leading-[1.02] font-bold tracking-tighter text-balance text-black md:text-6xl">
              {heading}
            </h1>
            {intro ? (
              <p className="mx-auto max-w-2xl text-lg text-zinc-600 md:text-xl">
                {intro}
              </p>
            ) : null}
          </Reveal>
        </section>

        {/* Sticky Browse Toolbar: result count + sort */}
        <div className="border-y border-black/8 bg-white">
          <div className="px-6 max-w-[1400px] mx-auto py-4 flex items-center justify-between gap-4">
            <p className="text-sm font-medium text-zinc-500">
              Showing{" "}
              <span className="font-bold text-black">
                {filteredDossiers.length}
              </span>{" "}
              {filteredDossiers.length === 1 ? "vehicle" : "vehicles"}
              {selectedTags.length > 0 && (
                <span className="text-zinc-500"> · filtered</span>
              )}
            </p>
            <label className="flex items-center gap-2 text-sm">
              <ArrowUpDown size={14} className="text-zinc-500" />
              <span className="sr-only">Sort vehicles</span>
              <select
                value={sortKey}
                onChange={(e) => setSortKey(e.target.value as SortKey)}
                className="min-h-11 cursor-pointer rounded-full border border-black/15 bg-white px-4 text-sm font-medium text-black transition-colors hover:border-black/35 focus:border-sapphire focus:ring-4 focus:ring-sapphire/15 focus:outline-none"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>
          </div>
        </div>

        {/* Filter Section */}
        {availableTags.length > 0 && (
          <section className="px-6 max-w-[1400px] mx-auto relative z-20 mt-5">
            <div className="flex flex-col items-start gap-3 md:flex-row">
              <button
                type="button"
                aria-expanded={showAllTags}
                onClick={() => setShowAllTags((open) => !open)}
                className="flex min-h-10 shrink-0 cursor-pointer items-center gap-2 text-sm font-semibold text-black transition-colors hover:text-sapphire"
              >
                <Filter size={15} aria-hidden /> Filter By:
                <ChevronDown
                  size={16}
                  aria-hidden
                  className={`transition-transform duration-(--pa-spring-smooth-duration) ease-(--pa-spring-smooth) ${showAllTags ? "rotate-180" : ""}`}
                />
              </button>
              <div className="flex flex-wrap gap-2">
                {visibleTags.map((tag) => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      aria-pressed={isSelected}
                      className={`min-h-10 cursor-pointer rounded-full border px-4 text-xs font-semibold uppercase transition-feedback ${
                        isSelected
                          ? "border-sapphire bg-sapphire text-white"
                          : "border-black/15 bg-white text-zinc-700 hover:border-sapphire hover:text-sapphire"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
                {selectedTags.length > 0 && (
                  <button
                    onClick={() => setSelectedTags([])}
                    className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-red-500 hover:bg-red-50 transition-colors"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Grid Section */}
        <section className="relative z-10 mx-auto max-w-[1400px] bg-white px-6 pt-6 pb-16 md:pb-20">
          {filteredDossiers.length === 0 ? (
            <div className="text-center py-32 bg-zinc-50 rounded-[2.5rem] border border-black/5">
              <p className="text-zinc-500 font-medium text-lg">
                No vehicles match your current filter selection.
              </p>
              <button
                onClick={() => setSelectedTags([])}
                className="mt-4 text-sm font-bold border-b border-black pb-0.5 hover:text-zinc-500 hover:border-zinc-500 transition-colors"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredDossiers.map((car, index) => (
                <Reveal
                  key={car._id}
                  y={20}
                  delay={(index % 4) * 0.05}
                  duration={0.5}
                  className="group relative flex flex-col rounded-[1.5rem] bg-white border border-black/5 overflow-hidden hover:shadow-[0_30px_60px_rgba(0,0,0,0.06)] hover:border-black/10 transition-feedback cursor-pointer"
                >
                  <Link
                    href={`${basePath}/${car.slug || car._id}`}
                    className="flex flex-col h-full outline-none"
                  >
                    {/* Image Container */}
                    <div className="relative aspect-[3/2] bg-zinc-100 overflow-hidden">
                      {(() => {
                        const cardImage = car.heroImageUrl || car.images?.[0];
                        return cardImage ? (
                          <CardImage src={cardImage} alt={formatTitle(car)} />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center text-zinc-300">
                            <ImageOff size={32} className="mb-2 opacity-50" />
                            <span className="text-sm font-medium uppercase tracking-widest">
                              No Image
                            </span>
                          </div>
                        );
                      })()}

                      {/* Coming Soon wins over New Arrival: an upcoming car is
                        always newly created, and showing both reads as a
                        contradiction ("arrived" vs "not out yet"). */}
                      {car.isUpcoming ? (
                        <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-sapphire px-3 py-1.5 text-xs font-semibold text-white">
                          <CalendarClock size={12} /> Coming Soon
                        </div>
                      ) : (
                        isNewArrival(car) && (
                          <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-black px-3 py-1.5 text-xs font-semibold text-white">
                            <Sparkles size={12} /> New Arrival
                          </div>
                        )
                      )}

                      {formatLeadPrice(car) && (
                        <div className="absolute bottom-4 right-4 rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-black">
                          {formatLeadPrice(car)}
                        </div>
                      )}
                    </div>

                    {/* Content Container */}
                    <div className="flex flex-grow flex-col p-5">
                      <div className="mb-4 flex-grow">
                        <h2 className="mb-1 text-lg font-bold tracking-tight text-black group-hover:text-sapphire transition-colors line-clamp-1">
                          {formatTitle(car)}
                        </h2>
                        <p className="line-clamp-1 text-sm text-zinc-600">
                          {gradeNames(car) ||
                            car.trim ||
                            "Standard Specification"}
                        </p>
                        {car.isUpcoming && car.expectedAvailability && (
                          <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-sapphire">
                            <CalendarClock size={12} />
                            {car.expectedAvailability}
                          </p>
                        )}
                      </div>

                      {/* Specs Grid (Updated to match blueprint schema) */}
                      <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 pt-4 border-t border-black/5">
                        <div className="flex items-center gap-2 text-sm text-zinc-600 font-medium">
                          <Calendar size={16} className="text-zinc-500" />
                          {car.year || "Year N/A"}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-zinc-600 font-medium capitalize truncate">
                          <MapPin
                            size={16}
                            className="text-zinc-500 shrink-0"
                          />
                          <span className="truncate">
                            {car.countryOfOrigin || "Global"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-zinc-600 font-medium truncate">
                          <Fuel size={16} className="text-zinc-500 shrink-0" />
                          <span className="truncate">
                            {car.fuelSystem || "N/A"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-zinc-600 font-medium truncate">
                          <Cog size={16} className="text-zinc-500 shrink-0" />
                          <span className="truncate">
                            {car.transmission || "N/A"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </section>

        {showSupportingSections ? (
          <>
            {/* Value Propositions Section */}
            <ValueProps
              title="Why Import From Providence Auto"
              features={[
                {
                  title: "Unrestricted Market Access",
                  desc: "Gain direct entry to global wholesale markets in Japan, the UK, and Europe. Stop paying domestic dealership markups and secure vehicles at their true international value.",
                },
                {
                  title: "Compliance, Confirmed First",
                  desc: "Import rules differ on every route and are the usual reason an import goes wrong. We confirm what your country requires — homologation, emissions, age limits — before you commit, and prepare the documentation you need to clear and register it.",
                },
                {
                  title: "Insured and Tracked, All the Way",
                  desc: "From the moment of purchase to the port of arrival, your vehicle is under marine cover and trackable. Enclosed container shipping is available where the car warrants it.",
                },
                {
                  title: "Rigorous Quality Assurance",
                  desc: "We deploy independent inspectors to physically verify every vehicle before purchase. You receive a comprehensive 150-point dossier, ensuring zero surprises.",
                },
              ]}
              image={{
                src: "/gallery_image.webp",
                alt: "Vehicles being loaded into a shipping container",
              }}
            />

            {/* FAQs Section */}
            <FAQSection />
          </>
        ) : null}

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
