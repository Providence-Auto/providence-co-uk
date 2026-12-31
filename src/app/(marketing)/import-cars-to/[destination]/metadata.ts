import type { Metadata } from "next";
import {
  type DestinationPage,
  destinationHeading,
  destinationIndexable,
  destinationOf,
  destinationPagePath,
} from "@/config/destination-page";

const SITE = "https://www.providenceauto.co.uk";

/** A page short of its sourced facts is `noindex, follow` (P-08, T-65). */
export function destinationMetadata(page: DestinationPage): Metadata {
  const path = destinationPagePath(page);
  const { title, description, keywords } = page.meta;
  const image = `${SITE}${page.hero.ogImage}`;
  const index = destinationIndexable(page);

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_GB",
      url: `${SITE}${path}`,
      siteName: "Providence Auto",
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: page.hero.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: {
      index,
      follow: true,
      googleBot: {
        index,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
  };
}

/** Built from the entry the page renders, so the two cannot disagree (T-42). */
export function destinationSchemas(page: DestinationPage) {
  const url = `${SITE}${destinationPagePath(page)}`;
  const name = destinationHeading(page);

  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name,
      serviceType: "Vehicle import: sourcing, inspection, export and shipping",
      description: page.answer,
      url,
      areaServed: { "@type": "Country", name: destinationOf(page).name },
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
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      url,
      // The day the page's rules were last checked (T-85).
      dateModified: page.checked,
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];
}
