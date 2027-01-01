import type { GlobePalette } from "@/components/DotGlobe";
import { GLOBE_ROUTES } from "@/config/globe";

/** The hero tagline, and the page's H1. `accent` colours the lead word. */
export const HOME_TAGLINE = [
  { lead: "Import", rest: "Any Car.", accent: "text-sky-300" },
  { lead: "From", rest: "Any Country.", accent: "text-indigo-300" },
  { lead: "To", rest: "Any Port.", accent: "text-violet-300" },
] as const;

/** Files in /public/car_logo. */
export const BRAND_LOGOS = [
  { src: "audi-logo.webp", alt: "Audi Logo" },
  { src: "bentley-logo.webp", alt: "Bentley Logo" },
  { src: "bmw-logo.webp", alt: "BMW Logo" },
  { src: "ferrari-logo.webp", alt: "Ferrari Logo" },
  { src: "genesis-logo.webp", alt: "Genesis Logo" },
  { src: "lamborghini-logo.webp", alt: "Lamborghini Logo" },
  { src: "land-rover-logo.webp", alt: "Land Rover Logo" },
  { src: "lexus-logo.webp", alt: "Lexus Logo" },
  { src: "lucid-motors-logo.webp", alt: "Lucid Motors Logo" },
  { src: "aston-martin-logo.webp", alt: "Aston Martin Logo" },
  { src: "rolls-royce-logo.webp", alt: "Rolls Royce Logo" },
  { src: "tesla-logo.webp", alt: "Tesla Logo" },
  { src: "volvo-logo.webp", alt: "Volvo Logo" },
  { src: "zeekr-logo.webp", alt: "Zeekr Logo" },
  { src: "mercedes-benz-logo.webp", alt: "Mercedes-Benz Logo" },
  { src: "polestar-logo.webp", alt: "Polestar Logo" },
  { src: "porsche-logo.webp", alt: "Porsche Logo" },
];

/** Files in /public/country. */
export const FLAG_LOGOS = [
  { src: "australia.webp", alt: "Australia" },
  { src: "bahamas.webp", alt: "Bahamas" },
  { src: "barbados.webp", alt: "Barbados" },
  { src: "cyprus.webp", alt: "Cyprus" },
  { src: "guyana.webp", alt: "Guyana" },
  { src: "hong-kong.webp", alt: "Hong Kong" },
  { src: "indonesia.webp", alt: "Indonesia" },
  { src: "ireland.webp", alt: "Ireland" },
  { src: "trinidad-and-tobago.webp", alt: "Trinidad and Tobago" },
  { src: "jamaica.webp", alt: "Jamaica" },
  { src: "sri-lanka.webp", alt: "Sri Lanka" },
  { src: "thailand.webp", alt: "Thailand" },
  { src: "uganda.webp", alt: "Uganda" },
  { src: "united-kingdom.webp", alt: "United Kingdom" },
  { src: "jersey.webp", alt: "Jersey" },
  { src: "kenya.webp", alt: "Kenya" },
  { src: "malaysia.webp", alt: "Malaysia" },
  { src: "maldives.webp", alt: "Maldives" },
  { src: "malta.webp", alt: "Malta" },
  { src: "new-zealand.webp", alt: "New Zealand" },
  { src: "zimbabwe.webp", alt: "Zimbabwe" },
];

// Silver, blue and violet routes, and exactly one in red: the UK to Kenya,
// which crosses the middle of the globe. Red is one line per screen.
const RED_ROUTE = GLOBE_ROUTES.findIndex(
  (r) => r.from === "united-kingdom" && r.to === "kenya",
);
const ROUTE_COLOURS = ["#38bdf8", "#a78bfa", "#d9dce0"];

/** GLOBE_PALETTE_DARK with silver for the pink and teal, and one red route. */
export const HOME_GLOBE_PALETTE: GlobePalette = {
  dot: "217, 220, 224",
  ocean: "rgba(24, 25, 29, 0.72)",
  limb: "rgba(158, 163, 171, 0.5)",
  source: "#38bdf8",
  hub: "#a78bfa",
  destination: "#d9dce0",
  arcs: GLOBE_ROUTES.map((_, i) =>
    i === RED_ROUTE ? "#e02639" : ROUTE_COLOURS[i % ROUTE_COLOURS.length],
  ),
};

/**
 * "Import the car or bike you have in mind." — one tile per class page. `tag`
 * is a slug in vehicle-tags.ts, which owns the label and the address.
 */
export const HOME_TILES = [
  {
    tag: "luxury-cars",
    image: "/home/tile-luxury.webp",
    alt: "A pale silver Bentley Torcal",
    wide: true,
  },
  {
    tag: "suvs",
    image: "/home/tile-suv.webp",
    alt: "A black Lexus LX in front of shipping containers",
    wide: false,
  },
  {
    tag: "electric-cars",
    image: "/home/tile-electric.webp",
    alt: "A Range Rover Electric plugged in at a charging station",
    wide: false,
  },
  {
    tag: "bikes",
    image: "/home/tile-bikes.webp",
    alt: "A row of BMW S 1000 RR motorcycles",
    wide: false,
  },
  {
    tag: "chinese-cars",
    image: "/home/tile-chinese.webp",
    alt: "A silver Omoda C9",
    wide: false,
  },
  {
    tag: "cars",
    image: "/home/tile-cars.webp",
    alt: "The bronze wheel and headlight of a Mercedes-AMG G 63",
    wide: true,
  },
] as const;
