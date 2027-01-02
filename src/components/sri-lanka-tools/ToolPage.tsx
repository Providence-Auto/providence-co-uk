import type { Metadata } from "next";
import Link from "next/link";
import BlogCTA from "@/components/blog/BlogCTA";
import Breadcrumbs from "@/components/blog/Breadcrumbs";
import { Disclaimer, H2, LI, OL } from "@/components/blog/prose";
import FAQSection from "@/components/faqSection";
import MinimalHeader from "@/components/MinimalHeader";
import NewsSources from "@/components/news/NewsSources";
import PreferredSourceCallout from "@/components/PreferredSourceCallout";
import { Reveal } from "@/components/Reveal";
import { ARTICLE_CTAS } from "@/config/article-ctas";
import {
  getSriLankaTool,
  SRI_LANKA_PILLAR_SLUG,
  SRI_LANKA_TOOLS,
  type SriLankaTool,
  type SriLankaToolId,
} from "@/config/sri-lanka-tools";
import ToolDetails from "./ToolDetails";
import { ToolWidget } from "./ToolWidget";

const SITE = "https://www.providenceauto.co.uk";

const ogImage = (tool: SriLankaTool) => ({
  url: `${SITE}/og${tool.path}.jpg`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: tool.name,
});

export function toolMetadata(id: SriLankaToolId): Metadata {
  const tool = getSriLankaTool(id);
  const image = ogImage(tool);
  return {
    title: { absolute: tool.seoTitle },
    description: tool.description,
    keywords: tool.keywords,
    alternates: { canonical: tool.path },
    openGraph: {
      type: "website",
      locale: "en_GB",
      url: `${SITE}${tool.path}`,
      siteName: "Providence Auto",
      title: tool.seoTitle,
      description: tool.description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: tool.seoTitle,
      description: tool.description,
      images: [image],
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
}

function structuredData(tool: SriLankaTool) {
  const url = `${SITE}${tool.path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: tool.name,
      url,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      description: tool.description,
      offers: { "@type": "Offer", price: "0", priceCurrency: "LKR" },
      featureList: tool.steps,
      provider: {
        "@type": "AutoDealer",
        name: "Providence Auto",
        url: `${SITE}/`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: tool.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "Home", item: `${SITE}/` },
        {
          name: "Sri Lanka vehicle import rules",
          item: `${SITE}/blog/${SRI_LANKA_PILLAR_SLUG}`,
        },
        { name: tool.name, item: url },
      ].map((crumb, i) => ({
        "@type": "ListItem",
        position: i + 1,
        ...crumb,
      })),
    },
  ];
}

/** One calculator's own page (seo-page-rules.md P-30/P-31). */
export default function ToolPage({ id }: { id: SriLankaToolId }) {
  const tool = getSriLankaTool(id);
  const cta = ARTICLE_CTAS.dealer;
  const others = SRI_LANKA_TOOLS.filter((t) => t.id !== id);

  return (
    <main className="min-h-screen bg-white font-sans text-black">
      {structuredData(tool).map((data) => (
        <script
          key={data["@type"]}
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must be inlined as a script tag for crawlers
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
      <div className="relative w-full overflow-hidden">
        <MinimalHeader />

        <header className="mx-auto max-w-6xl px-6 pt-28 pb-8 md:pt-32">
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                {
                  label: "Sri Lanka vehicle import rules",
                  href: `/blog/${SRI_LANKA_PILLAR_SLUG}`,
                },
                { label: tool.name },
              ]}
            />
          </div>
          <Reveal
            as="h1"
            immediate
            y={20}
            duration={0.8}
            className="mb-5 text-4xl font-bold leading-[1.1] tracking-tighter text-black md:text-5xl"
          >
            {tool.h1}
          </Reveal>
          <p className="max-w-4xl text-lg leading-relaxed text-pretty text-zinc-600">
            {tool.answer}
          </p>
          <p className="mt-4 text-sm text-zinc-500">
            Rates checked against the gazettes and directions on{" "}
            <time dateTime="2027-01-01">1 January 2027</time>.
          </p>
        </header>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ToolWidget id={id} />
        </div>

        <div className="@container mx-auto max-w-6xl px-6">
          <H2 id="how-it-works">How the sum is worked out, in order</H2>
          <OL>
            {tool.steps.map((step) => (
              <LI key={step}>{step}</LI>
            ))}
          </OL>
          <ToolDetails id={id} />
          <Disclaimer>
            This is an estimate for planning, not an assessment. Sri Lanka
            Customs, the Department of Motor Traffic and your lender decide the
            figures that apply to your vehicle, and a new gazette can change
            them without notice. Confirm with a licensed clearing agent before
            you commit money.
          </Disclaimer>
          <BlogCTA
            heading={cta.heading}
            body={cta.body}
            href={cta.href}
            label={cta.label}
            showCalculator={false}
          />
        </div>

        <FAQSection
          data={{
            title: "Questions about this calculation",
            subtitle: "What the figure includes, and where it stops.",
            categories: [{ category: "FAQ", items: tool.faqs }],
          }}
        />

        <div className="mx-auto max-w-6xl px-6 pb-20">
          <H2 id="more">Read the rules behind the figures</H2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                href: `/blog/${tool.guide.slug}`,
                label: tool.guide.label,
              },
              ...(tool.guide.slug === SRI_LANKA_PILLAR_SLUG
                ? []
                : [
                    {
                      href: `/blog/${SRI_LANKA_PILLAR_SLUG}`,
                      label: "Sri Lanka vehicle import rules: the full guide",
                    },
                  ]),
              ...others.map((t) => ({ href: t.path, label: t.name })),
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex min-h-12 items-center rounded-2xl border border-black/8 bg-white px-5 py-4 font-semibold text-black transition-feedback hover:border-sapphire"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <NewsSources sources={tool.sources} />
          <PreferredSourceCallout className="mt-14" />
        </div>
      </div>
    </main>
  );
}
