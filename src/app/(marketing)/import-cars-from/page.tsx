import { ArrowRight, Building2, Globe2, Ship, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import MinimalHeader from "@/components/MinimalHeader";
import PreferredSourceCallout from "@/components/PreferredSourceCallout";
import { Reveal } from "@/components/Reveal";
import SectionRule from "@/components/SectionRule";
import {
  COUNTRY_BASE_PATH,
  SOURCE_COUNTRIES_SENTENCE,
  SOURCE_COUNTRY_PAGES,
} from "@/config/countries";

/** The source countries grouped by the region people search for. */
const SOURCE_REGIONS = [
  { name: "Asia", slugs: ["japan", "india", "thailand"] },
  { name: "Europe", slugs: ["united-kingdom"] },
  { name: "the Middle East", slugs: ["uae"] },
  { name: "Oceania", slugs: ["australia", "new-zealand"] },
].map((region) => ({
  ...region,
  countries: SOURCE_COUNTRY_PAGES.filter((c) => region.slugs.includes(c.slug)),
}));

// A source country left out of every region would vanish from the page.
if (
  SOURCE_REGIONS.flatMap((r) => r.countries).length !==
  SOURCE_COUNTRY_PAGES.length
) {
  throw new Error("import-cars-from: a source country has no region");
}

const SITE = "https://www.providenceauto.co.uk";
const TITLE = "Import Cars from 7 Countries | Providence Auto";
// 1200×630, self-hosted, so link previews never depend on a third-party CDN.
const OG_IMAGE = `${SITE}/source-cars/og/network.jpg`;
const DESCRIPTION = `Import a car from ${SOURCE_COUNTRIES_SENTENCE} through our own teams, with one landed price to your port.`;

// The direct answer to "which country should I import my car from?" — the
// question this page exists to rank for, answered before the table.
const CHOOSE_ANSWER =
  "Start from your own country's rules, then compare landed cost. Drive side and age limits rule some sources out; freight distance, duty and the car's price at source decide the rest. Tell us the car and we compare every country that can supply it, then quote the cheapest landed price.";

const PILLARS = [
  {
    icon: Building2,
    title: "Seven countries, not seven agents",
    desc: "Every country on this page has Providence staff in it. They find the car, inspect it, file the export paperwork and load the vessel. Nothing is subcontracted to an exporter you never speak to.",
  },
  {
    icon: Globe2,
    title: "We export from far beyond them",
    desc: "These seven countries are where we export from, with our own people on the ground. We search many more markets than these, and we add new ones as the volume justifies it.",
  },
  {
    icon: Users,
    title: "One team handles your car all the way to your port",
    desc: "The team that exports your vehicle stays with it. Inspection reports, photographs and shipping milestones come from the people who physically handled it.",
  },
  {
    icon: Ship,
    title: "One landed price, wherever it comes from",
    desc: "We compare the total landed cost across our source countries for the specification you want, then export from where it lands cheapest — and quote you a single all-in figure before you commit.",
  },
];

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "import cars from abroad",
    "import cars from overseas",
    "import cars from japan",
    "import cars from the uk",
    "import cars from dubai",
    "import cars from australia",
    "which country to import a car from",
  ],
  alternates: { canonical: COUNTRY_BASE_PATH },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: `${SITE}${COUNTRY_BASE_PATH}`,
    siteName: "Providence Auto",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "A classic Toyota Land Cruiser in a desert landscape",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: { index: true, follow: true },
};

/** Each region takes as many of the four columns as it has countries. */
const REGION_SPAN: Record<number, string> = {
  1: "lg:col-span-1",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
};
const REGION_COLUMNS: Record<number, string> = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
};

export default function ImportCarsFromPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Import cars from",
        item: `${SITE}${COUNTRY_BASE_PATH}`,
      },
    ],
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Providence Auto",
    url: `${SITE}/`,
    logo: `${SITE}/logo.png`,
    description: `Vehicle import group with its own teams in ${SOURCE_COUNTRIES_SENTENCE}. Buyers import cars from those countries to their own port, inspected before payment, on one landed price.`,
    areaServed: "Worldwide",
    subOrganization: SOURCE_COUNTRY_PAGES.map((c) => ({
      "@type": "LocalBusiness",
      name: `Providence Auto ${c.shortName}`,
      url: `${SITE}${COUNTRY_BASE_PATH}/${c.slug}`,
      areaServed: c.region,
    })),
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Countries you can import cars from with Providence Auto",
    itemListElement: SOURCE_COUNTRY_PAGES.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `Import cars from ${c.country}`,
      url: `${SITE}${COUNTRY_BASE_PATH}/${c.slug}`,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Which country should I import my car from?",
        acceptedAnswer: { "@type": "Answer", text: CHOOSE_ANSWER },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must be inlined as a script tag for crawlers
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must be inlined as a script tag for crawlers
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must be inlined as a script tag for crawlers
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must be inlined as a script tag for crawlers
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="min-h-screen bg-white text-black font-sans">
        {/* The horizontal clip lives on this wrapper, not on <main>: on <main> it
            degrades iOS touch-scroll for any horizontal strip on the page
            (motion-interaction-rulebook.md §5.5). */}
        <div className="relative w-full overflow-hidden">
          <MinimalHeader />

          {/* ── HERO ─────────────────────────────────── */}
          <section className="mx-auto max-w-4xl px-6 pt-32 pb-10 text-center">
            <Reveal
              as="h1"
              immediate
              y={20}
              duration={0.8}
              className="pa-headline-gradient mb-5 text-4xl leading-[1.02] font-bold tracking-tighter text-balance md:text-6xl"
            >
              Import cars from seven countries, through our own teams
            </Reveal>
            <Reveal
              immediate
              as="p"
              y={16}
              delay={0.1}
              duration={0.6}
              className="mx-auto max-w-3xl text-lg leading-relaxed text-zinc-600 md:text-xl"
            >
              You can import a car from{" "}
              <span className="text-black font-medium">
                {SOURCE_COUNTRIES_SENTENCE}
              </span>
              , with our own people in each one to find it, inspect it before
              your money moves and ship it to your port — on one all-in landed
              price quoted before you commit.
            </Reveal>
          </section>

          {/* ── COUNTRY GRID, BY REGION ────────────────
              One H2 per region carrying the region query ("import cars from
              Asia"), each country an H3 under it (seo-page-rules.md P-07). */}
          <div className="mx-auto grid max-w-7xl gap-x-5 gap-y-10 px-6 lg:grid-cols-4">
            {SOURCE_REGIONS.map((region) => (
              <section
                key={region.name}
                className={
                  REGION_SPAN[region.countries.length] ?? "lg:col-span-4"
                }
              >
                <h2 className="mb-4 text-xl font-bold tracking-tight text-black">
                  Import cars from {region.name}
                </h2>
                <div
                  className={`grid gap-5 ${REGION_COLUMNS[region.countries.length] ?? "sm:grid-cols-2"}`}
                >
                  {region.countries.map((c, i) => (
                    <Reveal
                      as="div"
                      key={c.slug}
                      y={24}
                      delay={i * 0.05}
                      duration={0.5}
                    >
                      <Link
                        href={`${COUNTRY_BASE_PATH}/${c.slug}`}
                        className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-black/5 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.03)] transition-feedback hover:border-sapphire/20 hover:shadow-[0_24px_50px_rgba(0,0,0,0.08)] hover:-translate-y-1"
                      >
                        <div className="aspect-[16/10] overflow-hidden bg-zinc-100">
                          {/* biome-ignore lint/performance/noImgElement: static hero image, intentional <img> per site convention */}
                          <img
                            src={c.hero.backgroundImage}
                            alt={c.hero.imageAlt}
                            loading="lazy"
                            className="h-full w-full object-cover transition-feedback group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="flex flex-1 flex-col p-5">
                          <h3 className="mb-1.5 text-xl font-bold tracking-tight text-black">
                            {c.shortName}
                          </h3>
                          <p className="flex-1 text-[0.9375rem] leading-relaxed text-zinc-600">
                            {c.cardBlurb}
                          </p>
                          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-sapphire">
                            Import cars from {c.country}
                            <ArrowRight
                              size={14}
                              className="group-hover:translate-x-1 transition-feedback"
                            />
                          </span>
                        </div>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* ── WHICH COUNTRY: the direct answer + the comparison table ── */}
          <section className="mt-4 px-6 py-16 md:py-20">
            <div className="max-w-6xl mx-auto">
              <Reveal
                y={24}
                duration={0.7}
                className="text-center mb-10 max-w-3xl mx-auto"
              >
                <SectionRule />
                <h2 className="text-balance text-3xl md:text-5xl font-bold tracking-tighter text-black mb-5">
                  Which country should you import your car from?
                </h2>
                <p className="text-lg text-zinc-500">{CHOOSE_ANSWER}</p>
              </Reveal>

              {/* A plain div, not <Reveal>: a transformed ancestor breaks
                touch scrolling on iOS for the horizontal scroller inside. */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] overflow-hidden rounded-[1.5rem] border border-black/5 bg-white text-left text-sm">
                  <caption className="sr-only">
                    The seven countries you can import cars from, compared
                  </caption>
                  <thead className="bg-[#FAFAFA] text-sm font-semibold text-zinc-600">
                    <tr>
                      <th scope="col" className="px-5 py-3">
                        Country
                      </th>
                      <th scope="col" className="px-5 py-3">
                        Drive side
                      </th>
                      <th scope="col" className="px-5 py-3">
                        Export ports
                      </th>
                      <th scope="col" className="px-5 py-3">
                        Typical sea transit
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5">
                    {SOURCE_COUNTRY_PAGES.map((c) => (
                      <tr key={c.slug} className="align-top">
                        <th scope="row" className="px-5 py-3 font-bold">
                          <Link
                            href={`${COUNTRY_BASE_PATH}/${c.slug}`}
                            className="text-black hover:text-sapphire transition-colors"
                          >
                            {c.shortName}
                          </Link>
                        </th>
                        <td className="px-5 py-3 text-zinc-600">
                          {c.facts.steering}
                        </td>
                        <td className="px-5 py-3 text-zinc-600">
                          {c.logistics.ports.join(", ")}
                        </td>
                        <td className="px-5 py-3 text-zinc-600">
                          {c.logistics.transit}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* ── HOW THE NETWORK WORKS ────────────────── */}
          <section className="py-16 md:py-20 px-6 bg-[#FAFAFA] border-y border-black/5">
            <div className="max-w-6xl mx-auto">
              <Reveal
                y={30}
                duration={0.7}
                className="text-center mb-14 max-w-3xl mx-auto"
              >
                <SectionRule />
                <h2 className="text-balance text-3xl md:text-5xl font-bold tracking-tighter text-black mb-5">
                  People on the ground beat an inbox.
                </h2>
                <p className="text-lg text-zinc-500">
                  Almost everything that goes wrong with a vehicle import goes
                  wrong in the source country, thousands of miles from the
                  buyer. So that is where we put our people.
                </p>
              </Reveal>

              <div className="grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
                {PILLARS.map((pillar, i) => (
                  <Reveal
                    key={pillar.title}
                    y={24}
                    delay={(i % 2) * 0.08}
                    duration={0.5}
                    className="border-t border-black/15 pt-5"
                  >
                    <pillar.icon
                      aria-hidden
                      strokeWidth={1.75}
                      className="mb-4 h-6 w-6 text-sapphire"
                    />
                    <h3 className="mb-2 text-lg leading-snug font-bold tracking-tight text-black">
                      {pillar.title}
                    </h3>
                    <p className="text-[0.9375rem] leading-relaxed text-zinc-600">
                      {pillar.desc}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* ── CTA ──────────────────────────────────── */}
          <section className="py-16 md:py-20 px-6 text-center max-w-3xl mx-auto">
            <Reveal y={24} duration={0.7}>
              <SectionRule />
              <h2 className="text-balance text-3xl md:text-5xl font-bold tracking-tighter text-black mb-5">
                Not sure which country is the cheapest to import from?
              </h2>
              <p className="text-lg text-zinc-500 mb-8">
                Tell us the car. We will compare the landed cost from every
                country that can supply it and come back with one all-in figure
                — before you commit anything.
              </p>
              <Link
                href="/request"
                className="group inline-flex items-center justify-center gap-2 px-10 py-5 text-lg font-bold text-white pa-gloss rounded-full transition-feedback hover:scale-[1.03] shadow-[0_10px_40px_rgba(0,0,0,0.1)]"
              >
                Start your inquiry
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-feedback"
                />
              </Link>
            </Reveal>
          </section>

          {/* ── PREFERRED SOURCE ─────────────────────────── */}
          <section className="px-6 pb-20 max-w-4xl mx-auto">
            <PreferredSourceCallout />
          </section>
        </div>
      </main>
    </>
  );
}
