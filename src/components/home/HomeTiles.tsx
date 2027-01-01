import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { HOME_TILES } from "@/config/home";
import { resolveTag, tagPath } from "@/config/vehicle-tags";

/** One tile per class page, so a visitor can start from the kind of vehicle. */
export default function HomeTiles() {
  return (
    <section className="bg-silver-mist px-5 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal y={24} duration={0.8}>
          <h2 className="max-w-[13em] text-4xl leading-[1.04] font-bold tracking-[-0.035em] text-balance text-black md:text-6xl">
            Import the car or bike you have in mind.
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-3 md:mt-14 md:grid-cols-4 md:gap-5">
          {HOME_TILES.map((tile, i) => (
            <Reveal
              key={tile.tag}
              y={20}
              delay={(i % 3) * 0.08}
              className={tile.wide ? "col-span-2" : ""}
            >
              <Link
                href={tagPath(tile.tag)}
                className="pa-lift pa-clip group relative block h-44 rounded-[1.5rem] bg-silver focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 sm:h-60 md:h-72 md:rounded-[1.75rem]"
              >
                <img
                  src={tile.image}
                  alt={tile.alt}
                  loading="lazy"
                  decoding="async"
                  className="pa-scroll-settle h-full w-full object-cover"
                />
                <span className="pa-silver absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold text-black md:bottom-4 md:left-4 md:px-5 md:py-2.5 md:text-base">
                  {resolveTag(tile.tag).label}
                  <ArrowRight
                    aria-hidden
                    className="transition-feedback size-4 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
