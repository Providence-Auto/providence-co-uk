import type { NextConfig } from "next";
import { MERGED_CAR_PAGES } from "./src/config/merged-car-pages";

/** Hosts that must never be crawled or indexed. Regex, anchored ^...$ by Next. */
const NON_PROD_HOSTS = "(staging|dev)\\.providenceauto\\.co\\.uk";
/** The bare apex. Anchored, so it can never match www.* — no redirect loop. */
const APEX_HOST = "providenceauto\\.co\\.uk";

const nextConfig: NextConfig = {
  // Car-page heroes live in our R2 buckets; the stock list shows them as
  // thumbnails, resized. Keep in step with THUMBNAIL_HOSTS
  // (src/lib/stock-page.ts) — a test compares them.
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pub-0c6552f09f244121ac51914a1f782578.r2.dev",
      },
      {
        protocol: "https",
        hostname: "pub-0b9082b8ccc84944a2dd6677a33eb072.r2.dev",
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "32mb",
    },
  },
  async headers() {
    return [
      {
        // "/(.*)" matches "/" as well; "/:path*" does NOT.
        source: "/(.*)",
        has: [{ type: "host", value: NON_PROD_HOSTS }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        // The client KYC form is sent to customers by link and must never be
        // indexed, on any host. The page's own robots meta says the same.
        source: "/kyc",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        // Static imagery under public/ was being served with max-age=14400 —
        // four hours — so a returning visitor re-downloaded every logo, flag
        // and car photograph several times a day. PageSpeed booked it as
        // "Use efficient cache lifetimes".
        //
        // Thirty days rather than the usual year-and-immutable, and that is a
        // deliberate trade. These are STABLE filenames: /car_logo/audi-logo.webp
        // keeps its name when the mark is redrawn. `immutable` would be faster
        // and would also mean a replaced image never reaches anyone who had
        // already seen the old one, for a year, with no way to force it short
        // of renaming the file. Thirty days plus stale-while-revalidate keeps
        // essentially all of the performance, serves instantly from cache while
        // it revalidates in the background, and self-heals within a month.
        //
        // If a content-hashed naming convention is ever adopted for these
        // folders, this can safely become `max-age=31536000, immutable`.
        source:
          "/:path(car_logo|country|flags|home|affiliate|cars|about|import-cars)/:file*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/robots.txt",
          has: [{ type: "host", value: NON_PROD_HOSTS }],
          destination: "/robots-noindex.txt",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      // "/:path*" also matches the car page itself, with nothing after it.
      ...MERGED_CAR_PAGES.map(({ from, to }) => ({
        source: `/b2c/gallery/${from}/:path*`,
        destination: `/b2c/gallery/${to}/:path*`,
        permanent: true,
      })),
      // The Chinese-brand RHD page moved to its keyword on 2026-11-30
      // (src/config/chinese-cars.ts).
      {
        source: "/import-chinese-cars",
        destination: "/import-chinese-rhd-cars",
        permanent: true,
      },
      {
        source: "/campaigns/luxury-lhd-japan",
        destination: "/japanese-luxury-cars-lhd",
        permanent: true,
      },
      // The other two campaign slugs live on their own landing pages. Every
      // other /campaigns/* URL 404s (src/app/campaigns/[slug]/page.tsx).
      {
        source: "/campaigns/import-japanese-cars",
        destination: "/import-japanese-cars",
        permanent: true,
      },
      {
        source: "/campaigns/indian-manufactured-cars",
        destination: "/indian-manufactured-cars",
        permanent: true,
      },
      {
        source: "/source-cars-from/sri-lanka",
        destination: "/import-cars-from",
        permanent: true,
      },
      {
        // The country pages moved from /source-cars-from to the phrase buyers
        // search, /import-cars-from, on 2026-09-24. One hop each, so the
        // Sri Lanka rule above must stay first.
        source: "/source-cars-from",
        destination: "/import-cars-from",
        permanent: true,
      },
      {
        source: "/source-cars-from/:country",
        destination: "/import-cars-from/:country",
        permanent: true,
      },
      {
        // "/:path(.*)" matches "/" AND captures the path; "/:path*" misses "/".
        source: "/:path(.*)",
        has: [{ type: "host", value: APEX_HOST }],
        destination: "https://www.providenceauto.co.uk/:path",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
