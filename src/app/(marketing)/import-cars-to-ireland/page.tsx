import { IRELAND } from "@/config/import-to-ireland";
import DestinationLanding from "../import-cars-to/[destination]/DestinationLanding";
import { destinationMetadata } from "../import-cars-to/[destination]/metadata";

// Ireland's page keeps the address it had before the /import-cars-to family
// existed: a live URL is never renamed (seo-page-rules.md T-21). Everything
// else about it is the shared template.
export const metadata = destinationMetadata(IRELAND);

export default function ImportCarsToIrelandPage() {
  return <DestinationLanding page={IRELAND} />;
}
