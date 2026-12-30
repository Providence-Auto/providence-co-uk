import {
  ArrowRight,
  Award,
  Globe,
  MapPin,
  MessageCircle,
  UserRound,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { listPublishedProfiles } from "@/actions/sales-profile-actions";
import { getVehiclesForTag } from "@/actions/spec-actions";
import JsonLd from "@/components/JsonLd";
import MinimalHeader from "@/components/MinimalHeader";
import { Reveal } from "@/components/Reveal";
import SecondaryCTA from "@/components/SecondaryCTA";
import SectionRule from "@/components/SectionRule";
import { CHINESE_CARS_PATH, CHINESE_CARS_TAG } from "@/config/chinese-cars";
import { whatsappLink } from "@/config/contact";
import {
  COUNTRY_BASE_PATH,
  listSentence,
  SOURCE_COUNTRY_PAGES,
} from "@/config/countries";
import { DEALER_SOURCING_PATH } from "@/config/dealer-sourcing";
import { DESTINATIONS } from "@/config/destinations";
import {
  CONSULTATIONS,
  consultantsForCountry,
  destinationRows,
  LHD_CONSULTANT_SLUG,
  modelExamples,
  namedCountries,
  otherDestinations,
  TEAM_ANSWER,
  TEAM_DESCRIPTION,
  TEAM_FAQS,
  TEAM_H1,
  TEAM_KEYWORDS,
  TEAM_PATH,
  TEAM_REQUEST_HREF,
  TEAM_STEPS,
  TEAM_TAGS,
  TEAM_TITLE,
  TEAM_WHATSAPP_MESSAGE,
} from "@/config/team-page";
import {
  classPageIndexable,
  dossierMatchesTag,
  inSentence,
  resolveTag,
  TAG_BASE_PATH,
} from "@/config/vehicle-tags";
import { AUCTION_CARS_PATH } from "@/lib/listing-audience";
import {
  breadcrumbJsonLd,
  DEFAULT_OG_IMAGE,
  faqJsonLd,
  SITE_URL,
  serviceJsonLd,
} from "@/lib/seo";
import { BIKES_BASE_PATH } from "@/lib/vehicle-type";

// The page reads the published profiles and the live cars, so it renders per
// request. Under `revalidate` the build baked a copy with no database behind
// it, and the first visitor after every deploy — a crawler as easily as a
// customer — was served "profiles are being published shortly"
// (seo-page-rules.md T-12).
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: TEAM_TITLE },
  description: TEAM_DESCRIPTION,
  keywords: TEAM_KEYWORDS,
  alternates: { canonical: TEAM_PATH },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: `${SITE_URL}${TEAM_PATH}`,
    siteName: "Providence Auto",
    title: TEAM_TITLE,
    description: TEAM_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TEAM_TITLE,
    description: TEAM_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: { index: true, follow: true },
};

type VehicleTypeRow = {
  key: string;
  name: string;
  detail: ReactNode;
  href?: string;
  linkLabel?: string;
};

/**
 * The live class pages as rows. A class page with too few cars is `noindex`, so
 * it is not linked from here (T-53); a failed read simply drops the row.
 */
async function liveTypeRows(): Promise<VehicleTypeRow[]> {
  // Two reads for the whole table, not one per row: every retail car, then
  // sorted into its class pages by the same test those pages use.
  const [cars, bikes] = await Promise.all([
    getVehiclesForTag(resolveTag("cars")),
    getVehiclesForTag(resolveTag("bikes")),
  ]);
  const inTag = (slug: string) =>
    cars.data.filter((car) => dossierMatchesTag(car, resolveTag(slug), "car"));

  // The origin class picks its examples first, so the wider classes name other
  // cars; the page order is set below.
  const used = new Set<string>();
  const row = (
    key: string,
    name: string,
    href: string,
    vehicles: { make?: string | null; model?: string | null }[],
  ): VehicleTypeRow | null =>
    classPageIndexable(vehicles.length)
      ? {
          key,
          name,
          detail: `Including the ${listSentence(modelExamples(vehicles, used))}.`,
          href,
          linkLabel: `Import ${name.replace(/^[A-Z](?=[a-z])/, (c) =>
            key === CHINESE_CARS_TAG ? c : c.toLowerCase(),
          )}`,
        }
      : null;

  const chinese = row(
    CHINESE_CARS_TAG,
    "Chinese RHD cars",
    CHINESE_CARS_PATH,
    inTag(CHINESE_CARS_TAG),
  );
  const classes = TEAM_TAGS.map((slug) => {
    const label = inSentence(resolveTag(slug).label);
    return row(
      slug,
      label.charAt(0).toUpperCase() + label.slice(1),
      `${TAG_BASE_PATH}/${slug}`,
      inTag(slug),
    );
  });
  return [
    ...classes,
    chinese,
    row("bikes", "Motorcycles", BIKES_BASE_PATH, bikes.data),
  ].filter((r) => r !== null);
}

const TEXT_LINK =
  "font-medium text-black underline decoration-black/25 underline-offset-4 hover:decoration-black";

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <Reveal y={24} duration={0.7} className="mb-10 text-center md:mb-12">
      <SectionRule />
      <h2 className="mx-auto max-w-4xl text-balance text-3xl font-bold tracking-tighter text-black md:text-5xl">
        {children}
      </h2>
    </Reveal>
  );
}

/**
 * A two-column table that stacks into one column on a phone, so a long country
 * name never squeezes its own explanation.
 */
function FactsTable({
  caption,
  head,
  rows,
}: {
  caption: string;
  head: [string, string];
  rows: { key: string; name: string; detail: ReactNode }[];
}) {
  return (
    <Reveal y={20} duration={0.6}>
      <table className="block w-full overflow-hidden rounded-[1.5rem] border border-black/5 bg-white text-left md:table">
        <caption className="sr-only">{caption}</caption>
        <thead className="sr-only md:not-sr-only md:table-header-group">
          <tr className="border-b border-black/5 bg-zinc-50">
            {head.map((label) => (
              <th
                key={label}
                scope="col"
                className="px-7 py-4 text-sm font-bold text-zinc-500"
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="block divide-y divide-black/5 md:table-row-group">
          {rows.map((row) => (
            <tr key={row.key} className="block align-top md:table-row">
              <th
                scope="row"
                className="block px-5 pt-5 text-base font-bold text-black md:table-cell md:w-1/3 md:px-7 md:py-5"
              >
                {row.name}
              </th>
              <td className="block px-5 pb-5 pt-1 text-base font-light leading-relaxed text-zinc-600 md:table-cell md:px-7 md:py-5">
                {row.detail}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Reveal>
  );
}

export default async function TeamIndexPage() {
  const [profiles, typeRows] = await Promise.all([
    listPublishedProfiles(),
    liveTypeRows(),
  ]);
  const members = profiles.map((m) => ({
    ...m,
    displayName: (m.displayName || "").trim(),
    sourcingCountries: namedCountries(m.sourcingCountries),
  }));
  const whatsapp = whatsappLink(TEAM_WHATSAPP_MESSAGE);
  const lhdConsultant = members.find((m) => m.slug === LHD_CONSULTANT_SLUG);

  const jumpLinks = [
    { href: "#consultation", label: "Free consultation" },
    { href: "#to", label: "Where it's going" },
    { href: "#from", label: "Where it's from" },
    { href: "#type", label: "Type of car" },
  ];

  const destinations = destinationRows().map((d) => ({
    key: d.slug,
    name: d.name,
    detail: (
      <>
        {d.checks} {d.arrives}
        {d.page && (
          <>
            {" "}
            <Link href={d.page.href} className={TEXT_LINK}>
              {d.page.label}
            </Link>
          </>
        )}
      </>
    ),
  }));

  const sources = SOURCE_COUNTRY_PAGES.map((c) => {
    const consultants = consultantsForCountry(members, c.shortName);
    return {
      key: c.slug,
      name: c.country.replace(/^the /, "The "),
      detail: (
        <>
          {c.facts.buyFrom}.{" "}
          {consultants.length > 0 && (
            <>
              Talk to{" "}
              {consultants.map((m, i) => (
                <span key={m.slug}>
                  {i > 0 && (i === consultants.length - 1 ? " or " : ", ")}
                  <Link href={`${TEAM_PATH}/${m.slug}`} className={TEXT_LINK}>
                    {m.displayName}
                  </Link>
                </span>
              ))}
              .{" "}
            </>
          )}
          <Link href={`${COUNTRY_BASE_PATH}/${c.slug}`} className={TEXT_LINK}>
            Import cars from {c.country}
          </Link>
        </>
      ),
    };
  });

  const types = [
    ...typeRows.map((row) => ({
      key: row.key,
      name: row.name,
      detail: (
        <>
          {row.detail}{" "}
          <Link href={row.href as string} className={TEXT_LINK}>
            {row.linkLabel}
          </Link>
        </>
      ),
    })),
    {
      key: "lhd",
      name: "Left-hand-drive luxury, sports and hyper cars",
      detail: (
        <>
          Exported from Japan to left-hand-drive countries, including the US and
          Canada.
          {lhdConsultant && (
            <>
              {" "}
              Your consultant is{" "}
              <Link
                href={`${TEAM_PATH}/${lhdConsultant.slug}`}
                className={TEXT_LINK}
              >
                {lhdConsultant.displayName}
              </Link>
              .
            </>
          )}{" "}
          <Link href="/japanese-luxury-cars-lhd" className={TEXT_LINK}>
            Import a left-hand-drive car from Japan
          </Link>
        </>
      ),
    },
    {
      key: "auction",
      name: "Japanese auction cars",
      detail: (
        <>
          You set the maximum bid, and we bid up to it at auction in Japan.{" "}
          <Link href={AUCTION_CARS_PATH} className={TEXT_LINK}>
            See the Japanese auction cars coming up
          </Link>
        </>
      ),
    },
    {
      key: "collectable",
      name: "Collectable and classic cars",
      detail: (
        <>
          Name the model, year and specification, and a consultant looks for it.{" "}
          <Link href={TEAM_REQUEST_HREF} className={TEXT_LINK}>
            Ask for a free consultation on a collectable car
          </Link>
        </>
      ),
    },
  ];

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Providence Auto car import consultants",
    itemListElement: members.map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Person",
        name: m.displayName,
        jobTitle: "Sales Consultant",
        url: `${SITE_URL}${TEAM_PATH}/${m.slug}`,
        worksFor: {
          "@type": "Organization",
          name: "Providence Auto",
          url: SITE_URL,
        },
      },
    })),
  };

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Our Sales Team", path: TEAM_PATH }]),
          serviceJsonLd({
            name: "Car import consultation",
            serviceType: "Car import consultant",
            path: TEAM_PATH,
            description: TEAM_ANSWER,
          }),
          faqJsonLd(TEAM_FAQS),
          ...(members.length > 0 ? [itemListSchema] : []),
        ]}
      />

      <main className="min-h-screen bg-white text-black font-sans">
        {/* The horizontal clip lives on this wrapper, not on <main>: on <main> it
            degrades iOS touch-scroll for any horizontal strip on the page
            (motion-interaction-rulebook.md §5.5). */}
        <div className="relative w-full overflow-hidden">
          <MinimalHeader />

          {/* ── HERO: the H1 and the direct answer ───── */}
          <section className="mx-auto max-w-5xl px-6 pb-16 pt-36 text-center md:pt-40">
            <Reveal
              as="h1"
              immediate
              y={20}
              duration={0.8}
              className="pa-headline-gradient mb-6 text-balance text-4xl font-bold leading-[1.05] tracking-tighter md:text-7xl"
            >
              {TEAM_H1}
            </Reveal>
            <Reveal
              as="p"
              immediate
              y={16}
              delay={0.1}
              duration={0.6}
              className="mx-auto max-w-3xl text-lg font-light text-zinc-600 md:text-2xl"
            >
              {TEAM_ANSWER}
            </Reveal>
            <Reveal
              immediate
              y={16}
              delay={0.18}
              duration={0.6}
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <Link
                href={TEAM_REQUEST_HREF}
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-black px-8 py-4 text-base font-bold text-white transition-colors hover:bg-sky-500"
              >
                Get a free consultation
                <ArrowRight
                  size={18}
                  className="transition-feedback group-hover:translate-x-1"
                />
              </Link>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-8 py-4 text-base font-medium text-black transition-colors hover:bg-black hover:text-white"
              >
                <MessageCircle size={18} />
                Ask on WhatsApp
              </a>
            </Reveal>
            <nav aria-label="On this page" className="mt-8">
              <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1">
                {jumpLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-sm font-medium text-zinc-600 underline decoration-black/15 underline-offset-4 hover:text-black hover:decoration-black"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </section>

          {/* ── THE CONSULTANTS ──────────────────────── */}
          <section id="consultants" className="scroll-mt-24 px-6 pb-24">
            <div className="mx-auto max-w-6xl">
              <SectionHeading>
                Choose the consultant you want to import with
              </SectionHeading>
              {members.length === 0 ? (
                <div className="mx-auto max-w-xl rounded-[2rem] border border-black/5 bg-[#FAFAFA] p-8 text-center md:p-12">
                  <p className="text-lg font-light text-zinc-600">
                    Our consultant profiles are being published shortly. In the
                    meantime, send us what you're looking for and we'll put the
                    right person on it.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {members.map((m, i) => (
                    <Reveal
                      as="div"
                      key={m.slug}
                      y={24}
                      delay={i * 0.05}
                      duration={0.5}
                    >
                      <Link
                        href={`${TEAM_PATH}/${m.slug}`}
                        className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-black/5 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.03)] transition-feedback hover:-translate-y-1 hover:border-sky-500/20 hover:shadow-[0_24px_50px_rgba(0,0,0,0.08)]"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
                          {m.photoUrl ? (
                            // biome-ignore lint/performance/noImgElement: R2-hosted portrait, no next/image loader configured
                            <img
                              src={m.photoUrl}
                              alt={`${m.displayName}, sales consultant at Providence Auto`}
                              loading="lazy"
                              className="absolute inset-0 h-full w-full object-cover transition-feedback group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-zinc-300">
                              <UserRound size={56} />
                            </div>
                          )}
                        </div>

                        <div className="flex flex-1 flex-col p-6">
                          <h3 className="mb-1 text-xl font-bold tracking-tight">
                            {m.displayName}
                          </h3>
                          <p className="flex-1 text-sm font-light leading-relaxed text-zinc-600">
                            {m.tagline || m.headline}
                          </p>

                          {/* Quick facts, one box each — same treatment as the
                              profile page hero. */}
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {m.yearsExperience ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-black/5 px-2.5 py-1 text-[11px] font-semibold">
                                <Award size={11} className="text-sky-500" />
                                {m.yearsExperience}+ yrs
                              </span>
                            ) : null}
                            {m.languages.length > 0 && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-black/5 px-2.5 py-1 text-[11px] font-semibold">
                                <Globe size={11} className="text-sky-500" />
                                {m.languages.join(" · ")}
                              </span>
                            )}
                            {m.sourcingCountries.map((c) => (
                              <span
                                key={c.country}
                                className="inline-flex items-center gap-1 rounded-full bg-black/5 px-2.5 py-1 text-[11px] font-semibold"
                              >
                                {c.flag ? (
                                  <span className="leading-none">{c.flag}</span>
                                ) : (
                                  <MapPin size={11} className="text-sky-500" />
                                )}
                                {c.country}
                              </span>
                            ))}
                          </div>

                          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-sky-700">
                            Work with {m.displayName.split(" ")[0]}
                            <ArrowRight
                              size={14}
                              className="transition-feedback group-hover:translate-x-1"
                            />
                          </span>
                        </div>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* ── FREE CONSULTATION ────────────────────── */}
          <section
            id="consultation"
            className="scroll-mt-24 border-t border-black/5 bg-[#FAFAFA] px-6 py-20 md:py-28"
          >
            <div className="mx-auto max-w-6xl">
              <SectionHeading>Start with a free consultation</SectionHeading>
              <ul className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                {CONSULTATIONS.map((c, i) => (
                  <Reveal
                    as="li"
                    key={c.title}
                    y={20}
                    delay={i * 0.05}
                    duration={0.5}
                    className="rounded-[1.75rem] border border-black/5 bg-white p-7 md:p-8"
                  >
                    <h3 className="mb-3 text-xl font-bold tracking-tight text-black">
                      {c.title}
                    </h3>
                    <p className="text-base font-light leading-relaxed text-zinc-600">
                      {c.body}
                    </p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>

          {/* ── TO A COUNTRY ─────────────────────────── */}
          <section id="to" className="scroll-mt-24 px-6 py-20 md:py-28">
            <div className="mx-auto max-w-5xl">
              <SectionHeading>
                Import a car to your country with its rules checked first
              </SectionHeading>
              <FactsTable
                caption="What a consultant checks first, by destination country"
                head={["Importing to", "What your consultant checks first"]}
                rows={destinations}
              />
              <p className="mt-8 text-center text-base font-light leading-relaxed text-zinc-600">
                We ship to {DESTINATIONS.length} countries. The others are{" "}
                {listSentence(otherDestinations().map((d) => d.name))}.
              </p>
            </div>
          </section>

          {/* ── FROM A COUNTRY ───────────────────────── */}
          <section
            id="from"
            className="scroll-mt-24 border-y border-black/5 bg-[#FAFAFA] px-6 py-20 md:py-28"
          >
            <div className="mx-auto max-w-5xl">
              <SectionHeading>
                Import a car from seven countries, with our own team in each
              </SectionHeading>
              <FactsTable
                caption="Where we find the car, by source country"
                head={["Importing from", "Where we find your car"]}
                rows={sources}
              />
            </div>
          </section>

          {/* ── BY TYPE OF CAR ───────────────────────── */}
          <section id="type" className="scroll-mt-24 px-6 py-20 md:py-28">
            <div className="mx-auto max-w-5xl">
              <SectionHeading>
                Import the type of car you're looking for
              </SectionHeading>
              <FactsTable
                caption="Types of car you can import"
                head={["Type of car", "What you can import"]}
                rows={types}
              />
            </div>
          </section>

          {/* ── STEPS ────────────────────────────────── */}
          <section className="bg-black px-6 py-20 text-white md:py-28">
            <div className="mx-auto max-w-4xl">
              <Reveal y={24} duration={0.7} className="mb-12 text-center">
                <SectionRule />
                <h2 className="text-balance text-3xl font-bold tracking-tighter md:text-5xl">
                  Your consultant stays with you through five steps
                </h2>
              </Reveal>
              <ol className="space-y-4">
                {TEAM_STEPS.map((step, index) => (
                  <Reveal
                    as="li"
                    key={step.title}
                    y={20}
                    delay={index * 0.05}
                    duration={0.5}
                    className="flex gap-5 rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 md:gap-7 md:p-8"
                  >
                    <span
                      aria-hidden="true"
                      className="w-10 shrink-0 text-3xl font-bold tracking-tighter text-white/25 md:w-12 md:text-4xl"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="mb-2 text-lg font-bold tracking-tight md:text-xl">
                        {step.title}
                      </h3>
                      <p className="text-base font-light leading-relaxed text-white/70">
                        {step.desc}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </section>

          {/* ── FAQ ──────────────────────────────────── */}
          <section id="faq" className="scroll-mt-24 px-6 py-20 md:py-28">
            <div className="mx-auto max-w-3xl">
              <SectionHeading>
                Questions to ask before you choose a car import consultant
              </SectionHeading>
              <div className="divide-y divide-black/5">
                {TEAM_FAQS.map((item) => (
                  <div key={item.q} className="py-7">
                    <h3 className="mb-3 text-lg font-bold tracking-tight text-black md:text-xl">
                      {item.q}
                    </h3>
                    <p className="text-base font-light leading-relaxed text-zinc-600">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── PRIMARY CTA ──────────────────────────── */}
          <section className="px-6 pb-12">
            <Reveal
              y={24}
              duration={0.6}
              className="mx-auto max-w-5xl rounded-[2rem] bg-black px-6 py-14 text-center text-white md:rounded-[2.5rem] md:px-12 md:py-20"
            >
              <h2 className="mb-5 text-balance text-3xl font-bold tracking-tighter md:text-5xl">
                Tell us the car, and talk to a consultant for free
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg font-light text-white/70">
                Send the car and the country it's going to. One named consultant
                replies, and you deal with them directly from there.
              </p>
              <Link
                href={TEAM_REQUEST_HREF}
                className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-black transition-colors hover:bg-sky-500 hover:text-white"
              >
                Get a free consultation
                <ArrowRight
                  size={18}
                  className="transition-feedback group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          </section>

          {/* ── SECONDARY CTA ────────────────────────── */}
          <div className="mx-auto max-w-5xl px-6 pb-24">
            <SecondaryCTA
              title="Importing stock for a dealership? Send a dealer inquiry."
              body="Dealerships and vehicle brokers go straight to our B2B sales team."
              action={
                <Link
                  href={DEALER_SOURCING_PATH}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-bold text-black transition-colors hover:bg-black hover:text-white"
                >
                  Send a dealer inquiry
                  <ArrowRight size={16} />
                </Link>
              }
            />
          </div>
        </div>
      </main>
    </>
  );
}
