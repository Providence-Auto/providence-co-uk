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

/** Files in /public/country/flat: the flag alone, without the caption baked into
    the older files in /public/country, which was black and lost on black. */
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
 * The Request step's car. Each paint is one photograph, the Ferrari 296 in
 * public/about, recoloured in the file: the red goes and the reflections stay.
 * `image` is the path without its size, as in -900.webp.
 */
export const REQUEST_PAINTS = [
  {
    name: "Red",
    swatch: "#b3101c",
    image: "/home/paint-red",
    alt: "A Ferrari 296 with a Providence Auto plate, in the colour chosen",
  },
  { name: "Black", swatch: "#111214", image: "/home/paint-black", alt: "" },
  { name: "Grey", swatch: "#666a71", image: "/home/paint-grey", alt: "" },
  { name: "Blue", swatch: "#1c3f9c", image: "/home/paint-blue", alt: "" },
] as const;

export const REQUEST_TRIM = {
  image: "/home/paint-trim.webp",
  alt: "The red leather cabin of a right-hand-drive Ferrari 296",
} as const;

// Stock photographs in public/home, all under the Unsplash licence (free for
// commercial use, no credit required), checked on each photo's page on
// 2027-01-02. Dealer and museum placards and the shipping line's name were
// removed from the files. The people in path-buyers are models: never present
// them as customers. Photo page = unsplash.com/photos/<id>.
//
//   hero-ghost-*     8jmbYiI7qa8   @akramhuseyn
//   path-buyers      mXo2EpTE7MY   @silverkblack
//   path-dealers     t4yzxOtDZgQ   @zerotake
//   export-yard      _Gfb0i7ECpk   @photoken123
//   shipping-dusk-*  xpnNMW5L-0c   @frontrowsociety_net
//   tile-luxury     3ARXqTfTy30   @hyundaimotorgroup   Genesis G90
//   tile-suv        w5HkSArtyow   @lukasparnican       Mercedes-Benz SUV
//   tile-electric   r3FdW7wwKqI   @hyundaimotorgroup   Genesis GV60
//   tile-bikes      HGCzmbaMGqo   @patrickian4         Triumph Thruxton
//   tile-cars       ko4wl3vRt5o   @esmeraldheqimaj     Porsche 911 Targa 4S
//
// export-yard-one is the orange car cut from export-yard, in register with it.
// paint-* are the Ferrari 296 photos already in public/about, recoloured, and
// tile-chinese is cut from public/cars/omoda-c9-shs/front-architecture.webp.

/**
 * "Import the car or bike you have in mind." — one tile per class page. `tag`
 * is a slug in vehicle-tags.ts, which owns the label and the address. Every
 * picture is 1200×800 with the vehicle centred and its wheels at 86% of the
 * height, so the six line up.
 */
export const HOME_TILES = [
  {
    tag: "luxury-cars",
    image: "/home/tile-luxury.webp",
    alt: "The front of a dark blue Genesis G90",
  },
  {
    tag: "suvs",
    image: "/home/tile-suv.webp",
    alt: "The front of a grey Mercedes-Benz SUV",
  },
  {
    tag: "electric-cars",
    image: "/home/tile-electric.webp",
    alt: "The front of a white Genesis GV60",
  },
  {
    tag: "bikes",
    image: "/home/tile-bikes.webp",
    alt: "A dark green Triumph Thruxton motorcycle",
  },
  {
    tag: "chinese-cars",
    image: "/home/tile-chinese.webp",
    alt: "A silver Omoda C9",
  },
  {
    tag: "cars",
    image: "/home/tile-cars.webp",
    alt: "The back of a white Porsche 911 Targa 4S",
  },
] as const;
