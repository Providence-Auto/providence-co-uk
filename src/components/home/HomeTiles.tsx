import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { HOME_TILES } from "@/config/home";
import { resolveTag, tagPath } from "@/config/vehicle-tags";

/**
 * One tile per class page, so a visitor can start from the kind of vehicle.
 * Six equal tiles: every photo is cut to one size with the wheels on one line,
 * and the label sits under the vehicle, never on it. The lights come on one
 * vehicle after another, and resting on one dims the rest.
 */
export default function HomeTiles() {
  return (
    <section className="bg-silver-mist py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal y={24} duration={0.8}>
          <h2 className="max-w-[13em] text-4xl leading-[1.04] font-bold tracking-[-0.035em] text-balance text-black md:text-6xl">
            Import the car or bike you have in mind.
          </h2>
        </Reveal>
        <div className="pa-spotlight mt-10 grid grid-cols-2 gap-3 md:mt-14 md:grid-cols-3 md:gap-5">
          {HOME_TILES.map((tile, i) => (
            <Reveal
              key={tile.tag}
              y={0}
              duration={0.4}
              className="pa-spot"
              style={
                { "--pa-lights-delay": `${i * 110}ms` } as React.CSSProperties
              }
            >
              <Link
                href={tagPath(tile.tag)}
                className="pa-clip group block rounded-[1.25rem] bg-lacquer text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sapphire md:rounded-[1.75rem]"
              >
                <span className="pa-lights block">
                  <img
                    src={tile.image}
                    alt={tile.alt}
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="pa-spot-light transition-feedback h-auto w-full group-hover:scale-[1.03]"
                  />
                </span>
                <span className="flex items-center justify-between gap-2 px-4 pt-1 pb-4 text-[0.9375rem] font-semibold md:px-7 md:pb-6 md:text-xl">
                  {resolveTag(tile.tag).label}
                  <ArrowRight
                    aria-hidden
                    className="transition-feedback size-4 shrink-0 text-silver group-hover:translate-x-1 group-hover:text-sapphire-light md:size-5"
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
