import { ArrowRight, Calculator, Clock } from "lucide-react";
import Link from "next/link";
import { type ReactNode, Suspense } from "react";
import { cardColumns } from "@/lib/card-columns";
import MinimalHeader from "@/components/MinimalHeader";
import PageHero, { heroPrimary, heroQuiet } from "@/components/PageHero";
import PreferredSourceCallout from "@/components/PreferredSourceCallout";
import { Reveal } from "@/components/Reveal";
import RequestForm from "@/components/requestForm";
import SectionRule from "@/components/SectionRule";
import { BLOG_BASE_PATH, getPost } from "@/config/blog";
import { creditsFor } from "@/config/car-photo-credits";
import {
  type DestinationPage,
  destinationFacts,
  destinationHeading,
  destinationOf,
  destinationPagePath,
  destinationQuote,
  documentsWithCar,
  routeCountry,
  usedSources,
} from "@/config/destination-page";
import { neighbouringPages } from "@/config/destination-pages";
import { destinationSchemas } from "./metadata";

// ─────────────────────────────────────────────────────────────────────────────
// The one template behind every "Import a car to <country>" page: the ten
// sections of seo-page-rules.md P-08. It holds no country's name or rule — all
// of that is in the page's entry (src/config/destination-page.ts), and
// destination-pages.test.tsx renders a second country to prove it.
//
// A server component, so every line of it is in the served HTML.
// ─────────────────────────────────────────────────────────────────────────────

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six"];
const numberWord = (n: number) => NUMBER_WORDS[n] ?? String(n);

const checkedOn = (page: DestinationPage) =>
  new Date(`${page.checked}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <Reveal y={24} duration={0.7} className="text-center mb-10 md:mb-12">
      <SectionRule />
      <h2 className="text-balance text-3xl md:text-5xl font-bold tracking-tighter">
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
          className="flex gap-3 text-base text-zinc-600 leading-relaxed"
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
  "inline-flex items-center gap-2 text-sm font-bold text-black hover:text-sapphire transition-colors";

export default function DestinationLanding({
  page,
}: {
  page: DestinationPage;
}) {
  const { place } = page;
  const { formCountry } = destinationOf(page);
  const guides = page.guides
    .map((slug) => getPost(slug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));
  const [mainGuide, costGuide] = guides;
  const credits = creditsFor([page.hero.image]);
  const quote = destinationQuote(page);
  const sources = usedSources(page);
  const neighbours = neighbouringPages(page);

  return (
    <>
      {destinationSchemas(page).map((schema) => (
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
          <PageHero
            title={destinationHeading(page)}
            intro={page.answer}
            image={page.hero.image}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#inquiry" className={heroPrimary}>
                Get your landed quote
                <ArrowRight
                  size={18}
                  className="transition-feedback group-hover:translate-x-1"
                />
              </a>
              {page.taxTool && (
                <Link href={page.taxTool.href} className={heroQuiet}>
                  <Calculator size={18} />
                  {page.taxTool.heroLabel}
                </Link>
              )}
            </div>
          </PageHero>

          {/* ── 2 · FACTS ────────────────────────────────── */}
          <section className="py-16 md:py-20 px-6 bg-[#FAFAFA] border-t border-black/5">
            <div className="max-w-6xl mx-auto">
              <SectionTitle>
                What you get when you import a car to {place} with us
              </SectionTitle>
              <Reveal y={20} duration={0.6}>
                <table className="w-full overflow-hidden rounded-[1.5rem] border border-black/5 bg-white text-left">
                  <caption className="sr-only">
                    Importing a car to {place} at a glance
                  </caption>
                  <tbody className="divide-y divide-black/5">
                    {destinationFacts(page).map((row) => (
                      <tr key={row.label} className="align-top">
                        <th
                          scope="row"
                          className="w-[38%] md:w-1/3 px-5 py-3.5 md:px-7 text-sm font-bold text-black"
                        >
                          {row.label}
                        </th>
                        <td className="px-5 py-3.5 md:px-7 text-sm md:text-base text-zinc-600 leading-relaxed">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Reveal>
              {sources.length > 0 && (
                <p className="mt-4 text-center text-xs text-zinc-500">
                  Rules checked {checkedOn(page)} with{" "}
                  {sources.map((source, i) => (
                    <span key={source.href}>
                      {i > 0 && (i === sources.length - 1 ? " and " : ", ")}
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
              )}
            </div>
          </section>

          {/* ── 3 · STEPS ────────────────────────────────── */}
          <section className="py-16 md:py-20 px-6 pa-lacquer text-white">
            <div className="max-w-7xl mx-auto">
              <SectionTitle>
                Import your car to {place} in {numberWord(page.steps.length)}{" "}
                steps
              </SectionTitle>
              <ol className="grid gap-6 lg:auto-cols-fr lg:grid-flow-col lg:gap-6">
                {page.steps.map((step, index) => (
                  <Reveal
                    as="li"
                    key={step.title}
                    y={20}
                    delay={index * 0.05}
                    duration={0.5}
                    className="flex gap-5 border-t border-white/20 pt-5 lg:flex-col lg:gap-4 lg:pt-6"
                  >
                    <span
                      aria-hidden="true"
                      className="w-10 shrink-0 text-3xl font-bold tracking-tighter text-silver tabular-nums lg:text-4xl"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg md:text-xl font-bold tracking-tight mb-2">
                        {step.title}
                      </h3>
                      <p className="text-[0.9375rem] leading-relaxed text-white/70">
                        {step.desc}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </ol>
              {mainGuide && (
                <p className="mt-8 text-center text-white/70">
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
          <section className="py-16 md:py-20 px-6 bg-white">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Reveal y={24} duration={0.6} className={panel}>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">
                  Your landed quote covers {numberWord(quote.length)} costs
                </h2>
                <ul className="space-y-4">
                  {quote.map((line) => (
                    <li
                      key={line.item}
                      className="flex gap-3 text-base text-zinc-600 leading-relaxed"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sapphire" />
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
                  {page.taxTool && (
                    <Link href={page.taxTool.href} className={arrowLink}>
                      {page.taxTool.label}
                      <ArrowRight size={14} />
                    </Link>
                  )}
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
                  The documents you need to import a car to {place}
                </h2>
                <h3 className="text-base font-bold mb-3">
                  You receive these with the car
                </h3>
                <BulletList items={documentsWithCar(page)} dot="bg-sapphire" />
                <h3 className="text-base font-bold mt-6 mb-3">
                  {page.documents.yoursHeading}
                </h3>
                <BulletList items={page.documents.yours} dot="bg-sapphire" />
              </Reveal>
            </div>
          </section>

          {/* ── 6 · ROUTES ───────────────────────────────── */}
          <section className="py-16 md:py-20 px-6 bg-[#FAFAFA] border-t border-black/5">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              {page.routes.map((route, i) => (
                <Reveal
                  key={route.href}
                  y={24}
                  delay={i * 0.06}
                  duration={0.6}
                  className="flex h-full flex-col rounded-[2rem] border border-black/5 bg-white p-8 md:p-10"
                >
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
                    Importing to {place} from {routeCountry(route)}
                  </h2>
                  <p className="text-zinc-600 leading-relaxed flex-1">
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
          <section className="py-16 md:py-20 px-6 bg-white border-t border-black/5">
            <div className="max-w-5xl mx-auto">
              <SectionTitle>{page.popular.heading}</SectionTitle>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {page.popular.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-black/5 bg-white px-5 py-4 hover:border-black/15 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)] transition-feedback"
                    >
                      <span className="flex flex-col">
                        <span className="font-bold">{item.label}</span>
                        <span className="text-sm text-zinc-500">
                          {item.note}
                        </span>
                      </span>
                      <ArrowRight
                        size={16}
                        className="shrink-0 text-zinc-300 group-hover:text-sapphire group-hover:translate-x-0.5 transition-feedback"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-center text-zinc-600">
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
            className="py-16 md:py-24 px-6 bg-zinc-50 border-t border-black/5 scroll-mt-20"
          >
            <Reveal
              y={40}
              duration={1}
              className="text-center max-w-4xl mx-auto mb-10"
            >
              <h2 className="text-balance text-4xl md:text-5xl font-bold tracking-tighter mb-6">
                Tell us the car you want to import to {place}
              </h2>
              <p className="text-xl md:text-2xl text-zinc-500 max-w-2xl mx-auto">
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
              {/* The form takes the dialling code and the currency from
                  the country, so neither is passed. */}
              <RequestForm prefill={{ countryOfImport: formCountry }} />
            </Suspense>
          </section>

          {/* ── 9 · FAQ — plain text, never an accordion: a collapsed one
              keeps its answers out of the served HTML. ─────────────── */}
          <section className="py-16 md:py-20 px-6 bg-white border-t border-black/5">
            <div className="max-w-6xl mx-auto">
              <SectionTitle>
                Your questions about importing a car to {place}, answered
              </SectionTitle>
              <div className="grid gap-x-10 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
                {page.faqs.map((faq) => (
                  <div key={faq.q} className="border-t border-black/15 pt-5">
                    <h3 className="text-lg font-bold tracking-tight mb-2">
                      {faq.q}
                    </h3>
                    <p className="text-base text-zinc-600 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── 10 · GUIDES, then the one secondary CTA ──── */}
          <section className="py-16 md:py-20 px-6 bg-[#FAFAFA] border-t border-black/5">
            <div className="max-w-6xl mx-auto">
              <SectionTitle>
                Read our guides to importing a car to {place}
              </SectionTitle>
              <div
                className={`grid grid-cols-1 gap-5 ${cardColumns(guides.length)}`}
              >
                {guides.map((post, i) => (
                  <Reveal
                    key={post.slug}
                    y={20}
                    delay={i * 0.05}
                    duration={0.5}
                  >
                    <Link
                      href={`${BLOG_BASE_PATH}/${post.slug}`}
                      className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-black/5 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.03)] transition-feedback hover:border-sapphire/20 hover:shadow-[0_20px_40px_rgba(0,0,0,0.07)]"
                    >
                      {/* biome-ignore lint/performance/noImgElement: static hero image, intentional <img> per site convention */}
                      <img
                        src={post.heroImage}
                        alt={post.heroAlt}
                        loading="lazy"
                        className="aspect-[2/1] w-full object-cover"
                      />
                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="text-lg font-bold group-hover:text-sapphire transition-colors mb-2">
                          {post.title}
                        </h3>
                        <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-zinc-600">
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
              {neighbours.length > 0 && (
                <p className="mt-10 text-center text-zinc-600">
                  Importing to another country nearby?{" "}
                  {neighbours.map((other, i) => (
                    <span key={other.slug}>
                      {i > 0 && (i === neighbours.length - 1 ? " or " : ", ")}
                      <Link
                        href={destinationPagePath(other)}
                        className="font-medium text-black underline decoration-black/20 underline-offset-4 hover:decoration-black"
                      >
                        {destinationHeading(other)}
                      </Link>
                    </span>
                  ))}
                  .
                </p>
              )}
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
