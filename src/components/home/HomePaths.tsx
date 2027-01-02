import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

const PATHS = [
  {
    title: "For Direct Buyers",
    body: "For 15 years we have supplied 200+ dealerships worldwide. Now you can import direct from the same markets they import from — and keep the margin a forecourt would have added.",
    cta: "Find My Dream Car",
    href: "/b2c",
    image: "/home/path-buyers.webp",
    size: [1300, 813],
    alt: "A couple beside their car, holding up the key",
  },
  {
    title: "For Dealerships",
    body: "Import stock direct from our seven source countries, in the exact trims and specifications your customers ask for — and sell it without floor-planning it first.",
    cta: "Scale Your Dealership",
    href: "/b2b-inquiry",
    image: "/home/path-dealers.webp",
    size: [1300, 812],
    alt: "A classic Mercedes-Benz and a white Bentley in a showroom at night",
  },
];

/**
 * The two ways in. `#pathway-section` is where every "Begin Inquiry" button on
 * the home page lands, so the id must stay here.
 */
export default function HomePaths() {
  return (
    <section
      id="pathway-section"
      className="scroll-mt-16 bg-white py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-6 md:grid-cols-2">
        {PATHS.map((path, i) => (
          <Reveal
            key={path.href}
            y={24}
            delay={i * 0.09}
            duration={0.8}
            className="h-full"
            style={
              { "--pa-lights-delay": `${i * 260}ms` } as React.CSSProperties
            }
          >
            <Link
              href={path.href}
              className="pa-lift pa-clip group flex h-full flex-col rounded-[1.75rem] bg-lacquer text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sapphire md:rounded-[2.25rem]"
            >
              {/* The picture keeps its own frame: no words or wash over it. */}
              <div className="pa-clip pa-lights aspect-[16/10]">
                <img
                  src={path.image}
                  alt={path.alt}
                  width={path.size[0]}
                  height={path.size[1]}
                  loading="lazy"
                  decoding="async"
                  className="pa-scroll-settle h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col items-start p-7 md:p-10">
                <h3 className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">
                  {path.title}
                </h3>
                <p className="mt-3 mb-8 max-w-[34em] text-base leading-relaxed text-pretty text-zinc-300 md:text-lg">
                  {path.body}
                </p>
                <span className="pa-chrome mt-auto inline-flex min-h-13 items-center gap-3 rounded-full px-7 text-base font-semibold">
                  {path.cta}
                  <ArrowRight
                    aria-hidden
                    className="transition-feedback size-4 group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
