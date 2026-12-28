import { ArrowRight, Calculator, Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { type ReactNode, Suspense } from "react";
import GradientMesh from "@/components/GradientMesh";
import MinimalHeader from "@/components/MinimalHeader";
import PreferredSourceCallout from "@/components/PreferredSourceCallout";
import { Reveal } from "@/components/Reveal";
import RequestForm from "@/components/requestForm";
import SectionRule from "@/components/SectionRule";
import { BLOG_BASE_PATH, getPost } from "@/config/blog";
import { creditsFor } from "@/config/car-photo-credits";
import {
  IRELAND_DOCUMENTS,
  IRELAND_FACTS,
  IRELAND_FAQS,
  IRELAND_GUIDES,
  IRELAND_PAGE,
  IRELAND_POPULAR,
  IRELAND_QUOTE,
  IRELAND_ROUTES,
  IRELAND_SOURCES,
  IRELAND_STEPS,
} from "@/config/import-to-ireland";

// ─────────────────────────────────────────────────────────────────────────────
// /import-cars-to-ireland — owns "import cars to Ireland" (page-types.md §1.2).
//
// The ten sections approved on 2026-12-29. The tax explanations that used to be
// here live in the guides; do not add them back. All copy is in
// src/config/import-to-ireland.ts. A server component, so every line of it is
// in the served HTML.
// ─────────────────────────────────────────────────────────────────────────────

const SITE = "https://www.providenceauto.co.uk";
const page = IRELAND_PAGE;
const url = `${SITE}${page.path}`;
const ogImage = `${SITE}${page.ogImage}`;

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  keywords: [...page.keywords],
  alternates: { canonical: page.path },
  openGraph: {
    type: "website",
    locale: "en_IE",
    url,
    siteName: "Providence Auto",
    title: page.title,
    description: page.description,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: page.heroAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: page.title,
    description: page.description,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    serviceType: "Vehicle import: sourcing, inspection, export and shipping",
    description: page.answer,
    url,
    areaServed: { "@type": "Country", name: "Ireland" },
    provider: {
      "@type": "Organization",
      name: "Providence Auto",
      url: `${SITE}/`,
      logo: { "@type": "ImageObject", url: `${SITE}/logo.png` },
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: page.h1, item: url },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: IRELAND_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <Reveal y={24} duration={0.7} className="text-center mb-10 md:mb-12">
      <SectionRule />
      <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">
        {children}
      </h2>
    </Reveal>
  );
}

function BulletList({ items, dot }: { items: string[]; dot: string }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-base text-zinc-600 font-light leading-relaxed"
        >
          <span className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${dot}`} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const panel =
  "rounded-[2rem] border border-black/5 bg-zinc-50/60 p-8 md:p-10 h-full";
const arrowLink =
  "inline-flex items-center gap-2 text-sm font-bold text-black hover:text-sky-600 transition-colors";

export default function ImportCarsToIrelandPage() {
  const guides = IRELAND_GUIDES.map((slug) => getPost(slug)).filter(
    (post): post is NonNullable<typeof post> => Boolean(post),
  );
  const [mainGuide, costGuide] = guides;
  const credits = creditsFor([page.heroImage]);

  return (
    <>
      {schemas.map((schema) => (
        <script
          key={schema["@type"]}
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must be inlined as a script tag for crawlers
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <main className="min-h-screen bg-white text-black selection:bg-black/10 selection:text-black font-sans">
        {/* The horizontal clip lives on this wrapper, not on <main>: on <main>
            it degrades iOS touch-scroll (motion-interaction-rulebook.md §5.5). */}
        <div className="relative w-full overflow-hidden">
          <MinimalHeader />

          {/* ── 1 · HERO: the H1 and the direct answer ───── */}
          <section className="relative min-h-[85vh] flex flex-col justify-center items-center px-6 pt-28 pb-16 bg-white overflow-hidden">
            <GradientMesh image={page.heroImage} />
            <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center">
              <Reveal
                immediate
                as="h1"
                y={30}
                scale={0.95}
                delay={0.15}
                duration={1}
                className="pa-headline-gradient text-4xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 leading-[1.05] drop-shadow-[0_0_15px_rgba(255,255,255,1)]"
              >
                {page.h1}
              </Reveal>
              <Reveal
                immediate
                as="p"
                y={20}
                delay={0.29}
                duration={0.8}
                className="text-lg md:text-2xl text-zinc-700 font-light tracking-tight mb-10 max-w-3xl drop-shadow-[0_0_10px_rgba(255,255,255,1)]"
              >
                {page.answer}
              </Reveal>
              <Reveal
                immediate
                y={20}
                delay={0.4}
                duration={0.8}
                className="flex flex-col sm:flex-row items-center gap-4"
              >
                <a
                  href="#inquiry"
                  className="group inline-flex items-center justify-center gap-2 px-10 py-5 text-lg font-bold text-white bg-black rounded-full transition-feedback hover:scale-[1.03] shadow-[0_10px_40px_rgba(0,0,0,0.1)]"
                >
                  Get your landed quote
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-feedback"
                  />
                </a>
                <Link
                  href="/ireland-cost-calculator"
                  className="inline-flex items-center justify-center gap-2 px-8 py-5 text-lg font-medium text-black bg-white/80 backdrop-blur border border-black/10 rounded-full hover:bg-black hover:text-white transition-colors"
                >
                  <Calculator size={18} />
                  Calculate the taxes
                </Link>
              </Reveal>
            </div>
          </section>

          {/* ── 2 · FACTS ────────────────────────────────── */}
          <section className="py-20 md:py-28 px-6 bg-[#FAFAFA] border-t border-black/5">
            <div className="max-w-4xl mx-auto">
              <SectionTitle>
                What you get when you import a car to Ireland with us
              </SectionTitle>
              <Reveal y={20} duration={0.6}>
                <table className="w-full overflow-hidden rounded-[1.5rem] border border-black/5 bg-white text-left">
                  <caption className="sr-only">
                    Importing a car to Ireland at a glance
                  </caption>
                  <tbody className="divide-y divide-black/5">
                    {IRELAND_FACTS.map((row) => (
                      <tr key={row.label} className="align-top">
                        <th
                          scope="row"
                          className="w-[38%] md:w-1/3 px-5 md:px-7 py-4 md:py-5 text-sm font-bold text-black"
                        >
                          {row.label}
                        </th>
                        <td className="px-5 md:px-7 py-4 md:py-5 text-sm md:text-base text-zinc-600 font-light leading-relaxed">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Reveal>
              <p className="mt-4 text-center text-xs text-zinc-500">
                Deadlines checked {IRELAND_SOURCES.checked} with{" "}
                {IRELAND_SOURCES.links.map((source, i) => (
                  <span key={source.href}>
                    {i > 0 && " and "}
                    <a
                      href={source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-zinc-300 underline-offset-2 hover:text-black"
                    >
                      {source.label}
                    </a>
                  </span>
                ))}
                .
              </p>
            </div>
          </section>

          {/* ── 3 · STEPS ────────────────────────────────── */}
          <section className="py-20 md:py-28 px-6 bg-black text-white">
            <div className="max-w-4xl mx-auto">
              <SectionTitle>
                Import your car to Ireland in five steps
              </SectionTitle>
              <ol className="space-y-4">
                {IRELAND_STEPS.map((step, index) => (
                  <Reveal
                    as="li"
                    key={step.title}
                    y={20}
                    delay={index * 0.05}
                    duration={0.5}
                    className="flex gap-5 md:gap-7 rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 md:p-8"
                  >
                    <span
                      aria-hidden="true"
                      className="text-3xl md:text-4xl font-bold tracking-tighter text-white/25 shrink-0 w-10 md:w-12"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg md:text-xl font-bold tracking-tight mb-2">
                        {step.title}
                      </h3>
                      <p className="text-white/60 text-base leading-relaxed font-light">
                        {step.desc}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </ol>
              {mainGuide && (
                <p className="mt-8 text-center text-white/60 font-light">
                  Researching first? Read our guide,{" "}
                  <Link
                    href={`${BLOG_BASE_PATH}/${mainGuide.slug}`}
                    className="text-white font-medium underline decoration-white/30 underline-offset-4 hover:decoration-white"
                  >
                    {mainGuide.title}
                  </Link>
                  .
                </p>
              )}
            </div>
          </section>

          {/* ── 4 + 5 · QUOTE AND DOCUMENTS ──────────────── */}
          <section className="py-20 md:py-28 px-6 bg-white">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Reveal y={24} duration={0.6} className={panel}>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">
                  Your landed quote covers five costs
                </h2>
                <ul className="space-y-4">
                  {IRELAND_QUOTE.map((line) => (
                    <li
                      key={line.item}
                      className="flex gap-3 text-base text-zinc-600 font-light leading-relaxed"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                      <span>
                        {line.item}{" "}
                        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                          · {line.payee}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col items-start gap-3">
                  <Link href="/ireland-cost-calculator" className={arrowLink}>
                    Calculate duty, VAT and VRT for one car
                    <ArrowRight size={14} />
                  </Link>
                  {costGuide && (
                    <Link
                      href={`${BLOG_BASE_PATH}/${costGuide.slug}`}
                      className={arrowLink}
                    >
                      Read the full breakdown: {costGuide.title}
                      <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              </Reveal>

              <Reveal y={24} delay={0.06} duration={0.6} className={panel}>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">
                  The documents you need to import a car to Ireland
                </h2>
                <h3 className="text-base font-bold mb-3">
                  You receive these with the car
                </h3>
                <BulletList
                  items={IRELAND_DOCUMENTS.withCar}
                  dot="bg-violet-500"
                />
                <h3 className="text-base font-bold mt-6 mb-3">
                  You bring these to the registration appointment
                </h3>
                <BulletList
                  items={IRELAND_DOCUMENTS.yours}
                  dot="bg-violet-500"
                />
              </Reveal>
            </div>
          </section>

          {/* ── 6 · ROUTES ───────────────────────────────── */}
          <section className="py-20 md:py-28 px-6 bg-[#FAFAFA] border-t border-black/5">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              {IRELAND_ROUTES.map((route, i) => (
                <Reveal
                  key={route.href}
                  y={24}
                  delay={i * 0.06}
                  duration={0.6}
                  className="flex h-full flex-col rounded-[2rem] border border-black/5 bg-white p-8 md:p-10"
                >
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
                    {route.heading}
                  </h2>
                  <p className="text-zinc-600 font-light leading-relaxed flex-1">
                    {route.body}
                  </p>
                  <Link href={route.href} className={`mt-6 ${arrowLink}`}>
                    {route.link}
                    <ArrowRight size={14} />
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>

          {/* ── 7 · WHAT PEOPLE IMPORT ───────────────────── */}
          <section className="py-20 md:py-28 px-6 bg-white border-t border-black/5">
            <div className="max-w-5xl mx-auto">
              <SectionTitle>What Irish buyers ask us for most</SectionTitle>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {IRELAND_POPULAR.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-black/5 bg-white px-5 py-4 hover:border-black/15 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)] transition-feedback"
                    >
                      <span className="flex flex-col">
                        <span className="font-bold">{item.label}</span>
                        <span className="text-sm text-zinc-500 font-light">
                          {item.note}
                        </span>
                      </span>
                      <ArrowRight
                        size={16}
                        className="shrink-0 text-zinc-300 group-hover:text-sky-600 group-hover:translate-x-0.5 transition-feedback"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-center text-zinc-600 font-light">
                Importing a motorcycle instead?{" "}
                <Link
                  href="/import-bikes"
                  className="font-medium text-black underline decoration-black/20 underline-offset-4 hover:decoration-black"
                >
                  See the bikes you can import
                </Link>
                .
              </p>
            </div>
          </section>

          {/* ── 8 · INQUIRY (the primary CTA) ────────────── */}
          <section
            id="inquiry"
            className="py-24 md:py-32 px-6 bg-zinc-50 border-t border-black/5 scroll-mt-20"
          >
            <Reveal
              y={40}
              duration={1}
              className="text-center max-w-4xl mx-auto mb-10"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6">
                Tell us the car you want to import to Ireland
              </h2>
              <p className="text-xl md:text-2xl text-zinc-500 font-light max-w-2xl mx-auto">
                One landed figure, itemised, before you commit.
              </p>
            </Reveal>
            <Suspense
              fallback={
                <div className="w-full max-w-3xl mx-auto h-[550px] flex items-center justify-center bg-white rounded-[2.5rem] border border-black/5 text-zinc-500">
                  Loading form…
                </div>
              }
            >
              <RequestForm
                prefill={{ countryOfImport: "Ireland" }}
                defaultPhoneCountry="IE"
              />
            </Suspense>
          </section>

          {/* ── 9 · FAQ — plain text, never an accordion: a collapsed one
              keeps its answers out of the served HTML. ─────────────── */}
          <section className="py-20 md:py-28 px-6 bg-white border-t border-black/5">
            <div className="max-w-3xl mx-auto">
              <SectionTitle>
                Your questions about importing a car to Ireland, answered
              </SectionTitle>
              <div className="divide-y divide-black/5 rounded-[1.5rem] border border-black/5 bg-white">
                {IRELAND_FAQS.map((faq) => (
                  <div key={faq.q} className="px-6 md:px-8 py-6">
                    <h3 className="text-lg font-bold tracking-tight mb-2">
                      {faq.q}
                    </h3>
                    <p className="text-base text-zinc-600 font-light leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── 10 · GUIDES, then the one secondary CTA ──── */}
          <section className="py-20 md:py-28 px-6 bg-[#FAFAFA] border-t border-black/5">
            <div className="max-w-6xl mx-auto">
              <SectionTitle>
                Read our guides to importing a car to Ireland
              </SectionTitle>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {guides.map((post, i) => (
                  <Reveal
                    key={post.slug}
                    y={20}
                    delay={i * 0.05}
                    duration={0.5}
                  >
                    <Link
                      href={`${BLOG_BASE_PATH}/${post.slug}`}
                      className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-black/5 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.03)] transition-feedback hover:border-sky-500/20 hover:shadow-[0_20px_40px_rgba(0,0,0,0.07)]"
                    >
                      {/* biome-ignore lint/performance/noImgElement: static hero image, intentional <img> per site convention */}
                      <img
                        src={post.heroImage}
                        alt={post.heroAlt}
                        loading="lazy"
                        className="h-40 w-full object-cover"
                      />
                      <div className="p-6 flex flex-1 flex-col">
                        <h3 className="text-lg font-bold group-hover:text-sky-600 transition-colors mb-2">
                          {post.title}
                        </h3>
                        <p className="text-sm text-zinc-500 font-light leading-relaxed flex-1">
                          {post.excerpt}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-xs text-zinc-500 font-medium">
                          <Clock size={12} />
                          {post.readingTimeMins} min read
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="px-6 pb-20 pt-4 max-w-4xl mx-auto">
            <PreferredSourceCallout />
          </section>

          {credits.length > 0 && (
            <section className="px-6 pb-16 max-w-4xl mx-auto">
              <details className="text-xs text-zinc-500">
                <summary className="cursor-pointer select-none hover:text-zinc-700 transition-colors">
                  Photo credits
                </summary>
                <ul className="mt-3 space-y-1 leading-relaxed">
                  {credits.map((c) => (
                    <li key={c.name}>
                      <a
                        href={c.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-zinc-300 underline-offset-2 hover:text-zinc-700"
                      >
                        {c.title}
                      </a>{" "}
                      by {c.author}, {c.licence}, via Wikimedia Commons
                    </li>
                  ))}
                </ul>
              </details>
            </section>
          )}
        </div>
      </main>
    </>
  );
}
