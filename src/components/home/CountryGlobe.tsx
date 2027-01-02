"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useState } from "react";
import DotGlobe from "@/components/DotGlobe";
import { Reveal } from "@/components/Reveal";
import { HOME_GLOBE_PALETTE } from "@/config/home";

/**
 * The country list drives the globe: rest on a country, or tab to it, and the
 * globe turns to face it and lights its routes. A tap follows the link, so on a
 * touch screen the globe simply turns and can be dragged.
 */
export default function CountryGlobe({
  countries,
  children,
}: {
  /** `slug` is also the place id in src/config/globe.ts. */
  countries: { slug: string; name: string; href: string }[];
  /** The heading, above the list. */
  children: ReactNode;
}) {
  const [focus, setFocus] = useState<string | null>(null);

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
      <div className="pa-scroll-grow mx-auto w-full max-w-[620px]">
        <DotGlobe palette={HOME_GLOBE_PALETTE} focus={focus} />
      </div>
      <div>
        {children}
        <ul
          className="pa-spotlight mt-8"
          onPointerLeave={() => setFocus(null)}
          onBlur={() => setFocus(null)}
        >
          {countries.map((country, i) => (
            <Reveal as="li" key={country.slug} y={12} delay={i * 0.05}>
              <Link
                href={country.href}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setFocus(country.slug);
                }}
                onFocus={() => setFocus(country.slug)}
                className="pa-spot group flex min-h-14 items-center justify-between gap-4 border-b border-white/15 text-xl font-medium tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapphire-light md:text-2xl"
              >
                <span className="pa-spot-light transition-feedback group-hover:translate-x-2">
                  {country.name}
                </span>
                <ArrowRight
                  aria-hidden
                  className="pa-spot-light transition-feedback size-5 text-steel group-hover:translate-x-1 group-hover:text-sapphire-light"
                />
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  );
}
