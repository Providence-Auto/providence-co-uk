import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedProfileBySlug } from "@/actions/sales-profile-actions";
import JsonLd from "@/components/JsonLd";
import TeamProfileClient from "@/components/TeamProfileClient";
import { consultantDescription, namedCountries } from "@/config/team-page";
import { ogImage } from "@/lib/og-image";
import { breadcrumbJsonLd, DEFAULT_OG_IMAGE } from "@/lib/seo";

const SITE = "https://www.providenceauto.co.uk";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const res = await getPublishedProfileBySlug(slug);

  if (!res.success || !res.data) {
    return {
      title: "Consultant Not Found | Providence Auto",
      description: "The requested sales consultant page could not be located.",
      robots: { index: false, follow: true },
    };
  }

  const p = res.data.profile;
  const name = p.displayName?.trim() || "Sales Consultant";
  const title = `${name} — Sales Consultant | Providence Auto`;
  const description = consultantDescription(p);
  const image = p.photoUrl
    ? await ogImage(p.photoUrl, `${name}, sales consultant at Providence Auto`)
    : DEFAULT_OG_IMAGE;
  const url = `${SITE}/team/${p.slug}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/team/${p.slug}` },
    openGraph: {
      type: "profile",
      url,
      siteName: "Providence Auto",
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
    robots: { index: true, follow: true },
  };
}

export default async function TeamProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const res = await getPublishedProfileBySlug(slug);

  if (!res.success || !res.data) {
    notFound();
  }

  const { profile, featuredVehicles } = res.data;

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.displayName?.trim() || "Sales Consultant",
    jobTitle: "Sales Consultant",
    worksFor: {
      "@type": "Organization",
      name: "Providence Auto",
      url: `${SITE}/`,
    },
    url: `${SITE}/team/${profile.slug}`,
    image: profile.photoUrl || undefined,
    knowsLanguage: profile.languages || undefined,
    sameAs: Object.values(profile.socialLinks).length
      ? Object.values(profile.socialLinks)
      : undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must be inlined for crawlers
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Our Sales Team", path: "/team" },
          {
            name: profile.displayName?.trim() || "Sales Consultant",
            path: `/team/${profile.slug}`,
          },
        ])}
      />
      <TeamProfileClient
        profile={{
          ...profile,
          // A blank row left in the editor would render as an empty badge.
          sourcingCountries: namedCountries(profile.sourcingCountries),
        }}
        vehicles={featuredVehicles}
      />
    </>
  );
}
