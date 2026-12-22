// /import-chinese-rhd-cars — "import Chinese RHD cars": Chinese-brand cars in
// right-hand drive, exported new from Australia and New Zealand.
//
// The copy, and the primary source behind every rate and rule on it, lives in
// src/config/chinese-cars.ts. The listings are every live dossier tagged
// `chinese-cars`; /import/chinese-cars and /import-chinese-cars redirect here.

import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getVehiclesForTag } from "@/actions/spec-actions";
import GradientMesh from "@/components/GradientMesh";
import MinimalHeader from "@/components/MinimalHeader";
import { Reveal } from "@/components/Reveal";
import RequestForm from "@/components/requestForm";
import SecondaryCTA from "@/components/SecondaryCTA";
import SectionRule from "@/components/SectionRule";
import VehicleListingGrid, {
  type ListingVehicle,
} from "@/components/VehicleListingGrid";
import { BLOG_BASE_PATH } from "@/config/blog";
import {
  CHINESE_CAR_SOURCES,
  CHINESE_CARS_ANSWER,
  CHINESE_CARS_CHECKED,
  CHINESE_CARS_DESCRIPTION,
  CHINESE_CARS_DESTINATIONS,
  CHINESE_CARS_DOCUMENTS,
  CHINESE_CARS_FACTS,
  CHINESE_CARS_FAQS,
  CHINESE_CARS_GUIDES,
  CHINESE_CARS_PATH,
  CHINESE_CARS_PROOF,
  CHINESE_CARS_QUOTE,
  CHINESE_CARS_SOURCE_LINKS,
  CHINESE_CARS_STEPS,
  CHINESE_CARS_TAG,
  CHINESE_CARS_TITLE,
  CHINESE_CARS_WHY,
  CHINESE_MAKES,
  CHINESE_MODELS,
} from "@/config/chinese-cars";
import { getCountryPage } from "@/config/countries";
import { classPageIndexable, resolveTag } from "@/config/vehicle-tags";
import { carOgImagePath } from "@/lib/car-page";
import { vehiclePath } from "@/lib/vehicle-type";

// DB-backed (the listings), so rendered per request — the build container
// cannot reach the database and would bake an empty grid.
export const dynamic = "force-dynamic";

const SITE = "https://www.providenceauto.co.uk";

async function loadCars(): Promise<ListingVehicle[]> {
  const response = await getVehiclesForTag(resolveTag(CHINESE_CARS_TAG));
  return response.success ? (response.data as ListingVehicle[]) : [];
}

export async function generateMetadata(): Promise<Metadata> {
  const cars = await loadCars();
  const withImage = cars.find((c) => c.heroImageUrl || c.images?.length);
  const ogImage = withImage
    ? carOgImagePath(withImage, withImage._id)
    : "/og/default-audi-r8.jpg";

  return {
    title: { absolute: CHINESE_CARS_TITLE },
    description: CHINESE_CARS_DESCRIPTION,
    alternates: { canonical: CHINESE_CARS_PATH },
    openGraph: {
      type: "website",
      locale: "en_GB",
      url: `${SITE}${CHINESE_CARS_PATH}`,
      siteName: "Providence Auto",
      title: CHINESE_CARS_TITLE,
      description: CHINESE_CARS_DESCRIPTION,
      images: [
        { url: ogImage, width: 1200, height: 630, alt: CHINESE_CARS_TITLE },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: CHINESE_CARS_TITLE,
      description: CHINESE_CARS_DESCRIPTION,
      images: [ogImage],
    },
    // A class page is indexed once it links enough live models
    // (seo-page-rules.md P-11, CLASS_PAGE_INDEX_MIN).
    robots: classPageIndexable(cars.length)
      ? { index: true, follow: true }
      : { index: false, follow: true },
  };
}

function QuoteButton({ label }: { label: string }) {
  return (
    <a
      href="#inquiry"
      className="group inline-flex items-center justify-center gap-2 px-10 py-5 text-lg font-bold text-white bg-black rounded-full transition-feedback hover:scale-[1.03] shadow-[0_10px_40px_rgba(0,0,0,0.1)]"
    >
      {label}
      <ArrowRight
        size={18}
        className="group-hover:translate-x-1 transition-feedback"
      />
    </a>
  );
}

const linkClass =
  "text-black font-medium underline decoration-black/20 underline-offset-4 hover:decoration-black";

function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-base text-zinc-600 font-light">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check
            size={16}
            strokeWidth={3}
            className="mt-1 shrink-0 text-sky-500"
            aria-hidden="true"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function ImportChineseRhdCarsPage() {
  const cars = await loadCars();

  // Each model's line, shown only when its dossier is live, so no link ever
  // points at a page that is not there; grouped by make for the make H3s.
  const liveBySlug = new Map(cars.map((c) => [c.slug, c]));
  const makes = CHINESE_MAKES.map((make) => ({
    make,
    models: CHINESE_MODELS.filter(
      (m) => m.make === make && liveBySlug.has(m.slug),
    ),
  })).filter((group) => group.models.length > 0);

  const sources = CHINESE_CAR_SOURCES.map((slug) =>
    getCountryPage(slug),
  ).filter((c) => c !== undefined);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Import Chinese RHD cars",
        serviceType:
          "Export of new right-hand-drive Chinese-brand cars from Australia and New Zealand",
        description: CHINESE_CARS_ANSWER,
        url: `${SITE}${CHINESE_CARS_PATH}`,
        areaServed: "Worldwide",
        provider: {
          "@type": "Organization",
          name: "Providence Auto",
          url: `${SITE}/`,
          logo: { "@type": "ImageObject", url: `${SITE}/logo.png` },
        },
        brand: CHINESE_MAKES.map((name) => ({ "@type": "Brand", name })),
      },
      ...(cars.length > 0
        ? [
            {
              "@type": "ItemList",
              name: "Chinese RHD cars to import",
              itemListElement: cars.map((car, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: `${SITE}${vehiclePath(car)}`,
                name: `${car.make} ${car.model}`,
              })),
            },
          ]
        : []),
      {
        "@type": "FAQPage",
        mainEntity: CHINESE_CARS_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          {
            "@type": "ListItem",
            position: 2,
            name: "Import Chinese RHD Cars",
            item: `${SITE}${CHINESE_CARS_PATH}`,
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white text-black selection:bg-black/10 selection:text-black font-sans">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD built server-side from our own config
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* The horizontal clip lives on this wrapper, not on <main>
          (motion-interaction-rulebook.md §5.5). */}
      <div className="relative w-full overflow-hidden">
        <MinimalHeader />

        {/* ── HERO: the keyword H1 and the direct answer ── */}
        <section className="relative flex flex-col justify-center items-center px-6 pt-36 pb-16 md:pb-24 bg-white overflow-hidden">
          <GradientMesh />
          <div className="relative z-10 text-center max-w-5xl mx-auto flex flex-col items-center">
            <Reveal
              immediate
              as="h1"
              y={30}
              scale={0.95}
              delay={0.15}
              duration={1}
              className="text-4xl md:text-7xl font-bold tracking-tighter mb-8 leading-[1.05] text-black"
            >
              Import Chinese RHD Cars{" "}
              <span className="text-zinc-400">
                new, from BYD and Chery to Xpeng and Zeekr.
              </span>
            </Reveal>
            <Reveal
              immediate
              as="p"
              y={20}
              delay={0.29}
              duration={0.8}
              className="text-lg md:text-2xl text-zinc-700 font-light tracking-tight mb-10 max-w-3xl"
            >
              {CHINESE_CARS_ANSWER}
            </Reveal>
            <Reveal immediate y={20} delay={0.36} duration={0.8}>
              <QuoteButton label="See your landed figure" />
            </Reveal>
            <Reveal
              immediate
              as="ul"
              y={12}
              delay={0.46}
              duration={0.8}
              className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-zinc-600"
            >
              {CHINESE_CARS_PROOF.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check
                    size={14}
                    strokeWidth={3}
                    className="text-sky-500"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ── THE LISTINGS ── */}
        <section
          id="models"
          className="pb-20 md:pb-28 px-6 bg-white scroll-mt-24"
        >
          <div className="max-w-6xl mx-auto">
            <Reveal y={24} duration={0.7} className="text-center mb-12">
              <SectionRule />
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-black">
                Choose the Chinese RHD car you want to import
              </h2>
            </Reveal>
            {cars.length > 0 ? (
              <VehicleListingGrid vehicles={cars} />
            ) : (
              <p className="text-center text-zinc-500 font-light">
                Tell us the Chinese RHD car you want in the form below.
              </p>
            )}
          </div>
        </section>

        {/* ── MAKE BY MAKE, MODEL BY MODEL: one H3 per make ── */}
        {makes.length > 0 && (
          <section className="py-20 md:py-28 px-6 bg-[#FAFAFA] border-t border-black/5">
            <div className="max-w-6xl mx-auto">
              <Reveal y={24} duration={0.7} className="max-w-3xl mb-12">
                <SectionRule align="left" />
                <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-black">
                  Chinese RHD models you can import,{" "}
                  <span className="text-zinc-400">make by make.</span>
                </h2>
              </Reveal>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {makes.map((group) => (
                  <div
                    key={group.make}
                    className="rounded-[2rem] border border-black/5 bg-white p-8"
                  >
                    <h3 className="text-xl md:text-2xl font-bold tracking-tight text-black mb-5">
                      {/* "an" before a vowel sound: Omoda, and Xpeng ("ex-peng"). */}
                      Import{" "}
                      {group.make === "Omoda" || group.make === "Xpeng"
                        ? "an"
                        : "a"}{" "}
                      {group.make} in right-hand drive
                    </h3>
                    <ul className="space-y-4">
                      {group.models.map((m) => {
                        const car = liveBySlug.get(m.slug);
                        if (!car) return null;
                        return (
                          <li key={m.slug}>
                            <Link href={vehiclePath(car)} className={linkClass}>
                              {m.make} {m.model}
                            </Link>
                            <p className="text-base text-zinc-600 font-light mt-1">
                              {m.line}.
                              {m.source && ` Exported new from ${m.source}.`}
                            </p>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── WHY AUSTRALIA AND NEW ZEALAND ── */}
        <section className="py-20 md:py-28 px-6 bg-white border-t border-black/5">
          <div className="max-w-6xl mx-auto">
            <Reveal y={24} duration={0.7} className="max-w-3xl mb-12">
              <SectionRule align="left" />
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-black">
                Why Chinese RHD cars are exported from Australia and New Zealand
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CHINESE_CARS_WHY.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[2rem] border border-black/5 bg-[#FAFAFA] p-8"
                >
                  <h3 className="text-xl font-bold tracking-tight text-black mb-3">
                    {item.title}
                  </h3>
                  <p className="text-base text-zinc-600 font-light leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-10 text-zinc-500 font-light">
              Rates and rules read at their source on {CHINESE_CARS_CHECKED}.
              For the prices and the arithmetic, read{" "}
              <Link
                href={`${BLOG_BASE_PATH}/why-import-a-car-from-australia`}
                className={linkClass}
              >
                why import a car from Australia
              </Link>{" "}
              and{" "}
              <Link
                href={`${BLOG_BASE_PATH}/why-import-a-car-from-new-zealand`}
                className={linkClass}
              >
                why import a car from New Zealand
              </Link>
              .
            </p>
          </div>
        </section>

        {/* ── WHAT CHANGES AT YOUR BORDER ── */}
        <section className="py-20 md:py-28 px-6 bg-[#FAFAFA] border-t border-black/5">
          <div className="max-w-4xl mx-auto">
            <Reveal y={24} duration={0.7} className="mb-10">
              <SectionRule align="left" />
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-black">
                Import Chinese RHD cars to your country,{" "}
                <span className="text-zinc-400">
                  with its duty on a China-built car confirmed first.
                </span>
              </h2>
            </Reveal>
            <table className="w-full text-left text-base md:text-lg">
              <tbody className="divide-y divide-black/5">
                {CHINESE_CARS_DESTINATIONS.map((row) => (
                  <tr key={row.market}>
                    <th className="py-4 pr-6 font-bold text-black align-top w-1/3">
                      {row.market}
                    </th>
                    <td className="py-4 text-zinc-600 font-light">
                      {row.rule}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-6 text-sm text-zinc-500 font-light">
              Rates read at their source on {CHINESE_CARS_CHECKED}: the UK Trade
              Tariff and Commission Implementing Regulation (EU) 2024/2754.
              Rates change; the figure that applies to your car is confirmed in
              your quote.
            </p>
          </div>
        </section>

        {/* ── THE FACTS, as a table ── */}
        <section className="py-20 md:py-28 px-6 bg-white border-t border-black/5">
          <div className="max-w-4xl mx-auto">
            <Reveal y={24} duration={0.7} className="mb-10">
              <SectionRule align="left" />
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-black">
                Your Chinese RHD car comes new from Australia or New Zealand,{" "}
                <span className="text-zinc-400">on these terms.</span>
              </h2>
            </Reveal>
            <table className="w-full text-left text-base md:text-lg">
              <tbody className="divide-y divide-black/5">
                {CHINESE_CARS_FACTS.map((fact) => (
                  <tr key={fact.label}>
                    <th className="py-4 pr-6 font-bold text-black align-top w-1/3">
                      {fact.label}
                    </th>
                    <td className="py-4 text-zinc-600 font-light">
                      {fact.value}
                    </td>
                  </tr>
                ))}
                {sources.map((source) => (
                  <tr key={source.slug}>
                    <th className="py-4 pr-6 font-bold text-black align-top w-1/3">
                      Loading ports and transit, {source.country}
                    </th>
                    <td className="py-4 text-zinc-600 font-light">
                      {source.logistics.ports.join(", ")}.{" "}
                      {source.logistics.transit}.
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── THE FIVE STEPS ── */}
        <section className="py-20 md:py-28 px-6 bg-[#FAFAFA] border-t border-black/5">
          <div className="max-w-5xl mx-auto">
            <Reveal y={24} duration={0.7} className="max-w-3xl mb-12">
              <SectionRule align="left" />
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-black">
                Import your Chinese RHD car in five steps,{" "}
                <span className="text-zinc-400">
                  from your first message to your port.
                </span>
              </h2>
            </Reveal>
            <ol className="space-y-4">
              {CHINESE_CARS_STEPS.map((step, index) => (
                <Reveal
                  key={step.title}
                  as="li"
                  y={20}
                  delay={index * 0.05}
                  duration={0.6}
                  className="flex gap-6 rounded-[1.5rem] border border-black/5 bg-white p-6 md:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-3xl md:text-4xl font-bold tracking-tighter text-zinc-300 tabular-nums"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-base md:text-lg text-zinc-600 font-light leading-relaxed self-center">
                    <strong className="font-bold text-black">
                      {step.title}
                    </strong>{" "}
                    {step.body}
                  </p>
                </Reveal>
              ))}
            </ol>
            <p className="mt-10 text-zinc-500 font-light">
              Researching first? Read{" "}
              <Link
                href={`${BLOG_BASE_PATH}/how-to-import-a-chinese-rhd-car`}
                className={linkClass}
              >
                how to import a Chinese RHD car
              </Link>
              .
            </p>
          </div>
        </section>

        {/* ── WHAT THE QUOTE COVERS, and THE DOCUMENTS ── */}
        <section className="py-20 md:py-28 px-6 bg-white border-t border-black/5">
          <div className="max-w-6xl mx-auto">
            <Reveal y={24} duration={0.7} className="max-w-3xl mb-12">
              <SectionRule align="left" />
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-black">
                Your landed quote is one figure in two parts,{" "}
                <span className="text-zinc-400">
                  itemised before you commit.
                </span>
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-[2rem] border border-black/5 bg-[#FAFAFA] p-8">
                <h3 className="text-xl font-bold tracking-tight text-black mb-4">
                  The CNF price you pay us
                </h3>
                <Ticks items={CHINESE_CARS_QUOTE.toUs} />
              </div>
              <div className="rounded-[2rem] border border-black/5 bg-[#FAFAFA] p-8">
                <h3 className="text-xl font-bold tracking-tight text-black mb-4">
                  What you pay your customs authority
                </h3>
                <Ticks items={CHINESE_CARS_QUOTE.toCustoms} />
              </div>
              <div className="rounded-[2rem] border border-black/5 bg-[#FAFAFA] p-8">
                <h3 className="text-xl font-bold tracking-tight text-black mb-4">
                  The documents
                </h3>
                <Ticks items={CHINESE_CARS_DOCUMENTS} />
              </div>
            </div>
            <p className="mt-10 text-zinc-500 font-light">
              For the full breakdown, read{" "}
              <Link
                href={`${BLOG_BASE_PATH}/landed-cost-of-a-chinese-rhd-car`}
                className={linkClass}
              >
                the landed cost of a Chinese RHD car
              </Link>
              .
            </p>
            <Reveal y={20} duration={0.6} className="mt-12 text-center">
              <QuoteButton label="Get your landed quote" />
            </Reveal>
          </div>
        </section>

        {/* ── THE INQUIRY: the primary CTA ── */}
        <section
          id="inquiry"
          className="py-24 md:py-32 px-6 bg-zinc-50 border-t border-black/5 scroll-mt-20"
        >
          <Reveal
            y={24}
            duration={0.7}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <SectionRule />
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-black">
              Tell us the Chinese RHD car you want,{" "}
              <span className="text-zinc-400">
                and see your landed figure first.
              </span>
            </h2>
          </Reveal>
          <div className="w-full max-w-4xl mx-auto">
            <Suspense
              fallback={
                <div className="w-full h-[550px] flex items-center justify-center bg-white/80 rounded-[2.5rem] border border-black/5 text-zinc-500">
                  Loading form...
                </div>
              }
            >
              <RequestForm prefill={{ condition: "New" }} vehicleType="car" />
            </Suspense>
          </div>
          {/* The page's one secondary CTA: dealers go to the dealer form,
              which routes to B2B Sales. */}
          <SecondaryCTA
            className="w-full max-w-4xl mx-auto mt-12"
            title="Importing Chinese RHD cars for a dealership?"
            body="Send the models and quantities through the dealer form, and a B2B consultant will come back with a landed figure for each one."
            action={
              <Link
                href="/b2b-inquiry"
                className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-zinc-800"
              >
                Open the dealer form
                <ArrowRight size={16} />
              </Link>
            }
          />
        </section>

        {/* ── FAQ: pre-purchase, plain h3 + p ── */}
        <section className="py-20 md:py-28 px-6 bg-white border-t border-black/5">
          <div className="max-w-3xl mx-auto">
            <Reveal y={24} duration={0.7} className="mb-12">
              <SectionRule align="left" />
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-black">
                Questions buyers ask before they import a Chinese RHD car
              </h2>
            </Reveal>
            <div className="space-y-10">
              {CHINESE_CARS_FAQS.map((faq) => (
                <div key={faq.q}>
                  <h3 className="text-xl md:text-2xl font-bold tracking-tight text-black mb-3">
                    {faq.q}
                  </h3>
                  <p className="text-base md:text-lg text-zinc-600 font-light leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── GUIDES AND THE TWO SOURCE PAGES ── */}
        <section className="py-20 md:py-28 px-6 bg-[#FAFAFA] border-t border-black/5">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-bold tracking-tighter text-black mb-8">
              Read the Chinese RHD car guides before you import
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CHINESE_CARS_GUIDES.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={`${BLOG_BASE_PATH}/${guide.slug}`}
                    className="text-base text-zinc-600 hover:text-black underline-offset-4 hover:underline"
                  >
                    {guide.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-10 flex flex-wrap gap-3">
              {CHINESE_CARS_SOURCE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-bold text-black transition-feedback hover:-translate-y-0.5 hover:border-black/40"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
