import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

const PATHS = [
  {
    title: "For Direct Buyers",
    body: "For 15 years we have supplied 200+ dealerships worldwide. Now you can import direct from the same markets they import from — and keep the margin a forecourt would have added.",
    cta: "Find My Dream Car",
    href: "/b2c",
    image: "/home/buyers-range-rover.webp",
    size: [1200, 625],
    alt: "A Range Rover Electric at dusk",
  },
  {
    title: "For Dealerships",
    body: "Import stock direct from our seven source countries, in the exact trims and specifications your customers ask for — and sell it without floor-planning it first.",
    cta: "Scale Your Dealership",
    href: "/b2b-inquiry",
    image: "/home/dealers-nissan-patrol.webp",
    size: [1200, 750],
    alt: "The front of a black Nissan Patrol",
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
      className="scroll-mt-16 bg-white px-5 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 md:gap-6">
        {PATHS.map((path, i) => (
          <Reveal key={path.href} y={24} delay={i * 0.09} duration={0.8}>
            <Link
              href={path.href}
              className="pa-lift pa-clip group relative flex min-h-[500px] flex-col justify-end rounded-[1.75rem] bg-lacquer p-7 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 md:min-h-[620px] md:rounded-[2.25rem] md:p-10"
            >
              <img
                src={path.image}
                alt={path.alt}
                width={path.size[0]}
                height={path.size[1]}
                loading="lazy"
                decoding="async"
                className="pa-scroll-settle absolute inset-x-0 top-0 h-[72%] w-full object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(transparent_22%,rgb(8_9_10/0.94)_60%,#08090a_72%)]"
              />
              <div className="relative">
                <h3 className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">
                  {path.title}
                </h3>
                <p className="mt-3 max-w-[32em] text-base leading-relaxed text-pretty text-zinc-300 md:text-lg">
                  {path.body}
                </p>
                <span className="pa-chrome mt-7 inline-flex min-h-13 items-center gap-3 rounded-full px-7 text-base font-semibold">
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
