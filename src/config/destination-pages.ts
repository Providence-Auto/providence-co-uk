// ─────────────────────────────────────────────────────────────────────────────
// Every "Import a car to <country>" page that exists. A country that is not
// here has no page: /import-cars-to/<country> answers 404. How to add one is at
// the top of src/config/destination-page.ts.
//
// The routes, the sitemap and the keyword registry all read this list.
// ─────────────────────────────────────────────────────────────────────────────

import {
  type DestinationPage,
  destinationIndexable,
  destinationOf,
} from "./destination-page";
import { IRELAND } from "./import-to-ireland";

export const DESTINATION_PAGES: DestinationPage[] = [IRELAND];

export function getDestinationPage(slug: string): DestinationPage | undefined {
  return DESTINATION_PAGES.find((page) => page.slug === slug);
}

/** Other indexed destinations in the same region, for the links at the foot. */
export function neighbouringPages(
  page: DestinationPage,
  pages: DestinationPage[] = DESTINATION_PAGES,
): DestinationPage[] {
  const { region } = destinationOf(page);
  return pages.filter(
    (other) =>
      other.slug !== page.slug &&
      destinationOf(other).region === region &&
      destinationIndexable(other),
  );
}
