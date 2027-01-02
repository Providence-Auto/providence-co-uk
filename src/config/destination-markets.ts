import { OFFICE_COUNTRY_NAMES } from "@/config/countries";

/**
 * The destination markets we ship to, by region — the canonical list
 * (business-context.md §3). /about-us prints it and the home page counts it, so
 * a country added here can't leave a stale number on either page.
 *
 * Region grouping per the news-editorial-playbook.md destination-market
 * definition. Every country here has a marker in src/config/globe.ts —
 * destinations that are also source countries sit under their source/hub
 * marker — so add one there when adding one here, and update the hand-typed
 * /b2c hero stat.
 */
export const DESTINATION_REGIONS = [
  {
    region: "Europe",
    countries: [
      "Ireland",
      "United Kingdom",
      "Germany",
      "Malta",
      "Cyprus",
      "Jersey",
    ],
  },
  {
    region: "Africa",
    countries: [
      "Kenya",
      "Uganda",
      "Zimbabwe",
      "Botswana",
      "Zambia",
      "South Africa",
      "Tanzania",
      "Mauritius",
      "Seychelles",
    ],
  },
  {
    region: "Caribbean",
    countries: [
      "Jamaica",
      "Trinidad & Tobago",
      "Grenada",
      "Barbados",
      "Guyana",
      "Bahamas",
    ],
  },
  {
    region: "Asia-Pacific",
    countries: [
      "Australia",
      "New Zealand",
      "Hong Kong",
      "Malaysia",
      "Indonesia",
      "Thailand",
      "Pakistan",
      "Bangladesh",
      "Nepal",
      "India",
      "Singapore",
      "Fiji",
      "Sri Lanka",
    ],
  },
];

export const DESTINATION_COUNT = DESTINATION_REGIONS.reduce(
  (n, r) => n + r.countries.length,
  0,
);

/** The four headline figures, on /about-us and the home page. */
export const COMPANY_FIGURES: {
  value: number;
  suffix?: string;
  label: string;
}[] = [
  { value: 15, suffix: "+", label: "Years trading history" },
  { value: OFFICE_COUNTRY_NAMES.length, label: "Countries with our own teams" },
  { value: 200, suffix: "+", label: "Dealership clients globally" },
  { value: DESTINATION_COUNT, label: "Destination markets served" },
];
