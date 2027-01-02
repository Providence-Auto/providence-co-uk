import { ArrowRight } from "lucide-react";
import Link from "next/link";
import CountryGlobe from "@/components/home/CountryGlobe";
import LogoMarquee from "@/components/home/LogoMarquee";
import { Reveal } from "@/components/Reveal";
import { COUNTRY_BASE_PATH, SOURCE_COUNTRY_PAGES } from "@/config/countries";
import { FLAG_LOGOS } from "@/config/home";

/** The globe, and one link to each country we buy in. */
export default function HomeCountries() {
  return (
    <section className="pa-clip pa-lacquer relative py-20 text-white md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        {/* Plain strings only: the country registry stays on the server. */}
        <CountryGlobe
          countries={SOURCE_COUNTRY_PAGES.map((country) => ({
            slug: country.slug,
            name: country.shortName,
            href: `${COUNTRY_BASE_PATH}/${country.slug}`,
          }))}
        >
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
        </CountryGlobe>
        <LogoMarquee
          base="/country/flat"
          logos={FLAG_LOGOS}
          reverse
          named
          className="mt-14 border-t border-white/15 md:mt-20"
        />
      </div>
    </section>
  );
}
