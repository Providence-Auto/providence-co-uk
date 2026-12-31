import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import {
  DESTINATION_PAGES,
  getDestinationPage,
} from "@/config/destination-pages";
import DestinationLanding from "./DestinationLanding";
import { destinationMetadata } from "./metadata";

// /import-cars-to/<country>. Only a country in DESTINATION_PAGES has a page;
// any other slug is a 404, including a market we ship to but have not written.

type Props = { params: Promise<{ destination: string }> };

export function generateStaticParams() {
  return DESTINATION_PAGES.filter((page) => !page.legacyPath).map((page) => ({
    destination: page.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getDestinationPage((await params).destination);
  return page ? destinationMetadata(page) : {};
}

export default async function ImportToDestinationPage({ params }: Props) {
  const page = getDestinationPage((await params).destination);
  if (!page) notFound();
  if (page.legacyPath) permanentRedirect(page.legacyPath);
  return <DestinationLanding page={page} />;
}
