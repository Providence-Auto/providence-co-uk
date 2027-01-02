/**
 * What is in each photograph used at the top of a landing page, and which part
 * of it must stay in frame. Keyed by the image path, so a page config names
 * only the file. `alt` describes what is actually in the picture
 * (car-imagery-checklist.md); a country, a drive side or a trim the photo does
 * not show is never claimed here.
 */
export type HeroPhoto = {
  alt: string;
  /** CSS object-position. Default is the centre. */
  focus?: string;
};

export const INDIA_HERO_PHOTO =
  "https://images.unsplash.com/photo-1663852408695-f57f4d75a536?q=80&w=1800&auto=format&fit=cover";

export const HERO_PHOTOS: Record<string, HeroPhoto> = {
  "/import-cars/hero-land-cruiser.webp": {
    alt: "Toyota Land Cruiser 60 Series parked on desert rock",
    focus: "72% 60%",
  },
  "/source-cars/jazz-hero.webp": {
    alt: "White Honda Jazz parked on a brick-lined street",
    focus: "50% 60%",
  },
  "/source-cars/lc79-hero.webp": {
    alt: "Sand-coloured Toyota Land Cruiser 79 single-cab pickup",
    focus: "50% 65%",
  },
  "/source-cars/outlander-hero.webp": {
    alt: "White Mitsubishi Outlander parked outside a building",
  },
  "/source-cars/lc300-hero.webp": {
    alt: "White Toyota Land Cruiser 300 on a hillside",
  },
  "/source-cars/thar-hero.webp": {
    alt: "Black Mahindra Thar on wet ground",
    focus: "40% 60%",
  },
  "/source-cars/hilux-hero.webp": {
    alt: "Grey Toyota Hilux double-cab pickup with a roof box",
    focus: "50% 62%",
  },
  "/source-cars/qashqai-hero.webp": {
    alt: "Red Nissan Qashqai parked on gravel",
  },
  "/source-cars/blog/registering-an-imported-car-in-the-uk.webp": {
    alt: "Silver Toyota Vellfire parked on a road",
  },
  "/import-bikes/s-1000-rr-line-up.webp": {
    alt: "Four BMW S 1000 RR sports bikes in a white showroom",
    focus: "50% 60%",
  },
  "/stock/classic-car.webp": {
    alt: "White Porsche 911 GT3 in front of snow-covered mountains",
    focus: "50% 72%",
  },
  "/home/path-dealers.webp": {
    alt: "Two cars behind the glass of a dark showroom",
    focus: "50% 70%",
  },
  [INDIA_HERO_PHOTO]: {
    alt: "White Suzuki Swift under palm trees",
    focus: "50% 60%",
  },
};
