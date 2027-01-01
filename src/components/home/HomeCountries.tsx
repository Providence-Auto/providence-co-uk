import { ArrowRight } from "lucide-react";
import Link from "next/link";
import DotGlobe from "@/components/DotGlobe";
import LogoMarquee from "@/components/home/LogoMarquee";
import { Reveal } from "@/components/Reveal";
import { COUNTRY_BASE_PATH, SOURCE_COUNTRY_PAGES } from "@/config/countries";
import { FLAG_LOGOS, HOME_GLOBE_PALETTE } from "@/config/home";

/** The globe, and one link to each country we buy in. */
export default function HomeCountries() {
  return (
    <section className="pa-clip pa-lacquer relative py-20 text-white md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="pa-scroll-grow mx-auto w-full max-w-[620px]">
            <DotGlobe palette={HOME_GLOBE_PALETTE} />
          </div>
          <div>
            <Reveal y={24}>
              <h2 className="text-3xl leading-[1.06] font-bold tracking-[-0.035em] text-balance sm:text-4xl md:text-5xl">
                <Link
                  href={COUNTRY_BASE_PATH}
                  className="group underline-offset-8 hover:underline hover:decoration-1"
                >
                  Meet the seven countries behind every car
                  <ArrowRight
                    aria-hidden
                    className="transition-feedback ml-3 inline size-[0.7em] align-baseline text-steel group-hover:translate-x-1"
                  />
                </Link>
              </h2>
            </Reveal>
            <ul className="mt-8">
              {SOURCE_COUNTRY_PAGES.map((country, i) => (
                <Reveal as="li" key={country.slug} y={12} delay={i * 0.05}>
                  <Link
                    href={`${COUNTRY_BASE_PATH}/${country.slug}`}
                    className="group flex min-h-13 items-center justify-between gap-4 border-b border-white/15 text-lg font-medium text-silver transition-colors hover:border-white/40 hover:text-white"
                  >
                    {country.shortName}
                    <ArrowRight
                      aria-hidden
                      className="transition-feedback size-4 text-steel group-hover:translate-x-1 group-hover:text-white"
                    />
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
        <LogoMarquee
          base="/country"
          logos={FLAG_LOGOS}
          reverse
          className="mt-14 border-t border-white/15 md:mt-20"
        />
      </div>
    </section>
  );
}
