import { Fragment } from "react";
import MinimalHeader from "@/components/MinimalHeader";
import { Reveal } from "@/components/Reveal";
import { HOME_TAGLINE } from "@/config/home";

const HEADLINE = ["World’s", "Largest", "Borderless", "Showroom."];

/**
 * The first screen: one car on a lit stage, with the words beside it on a wide
 * screen and above it on a phone. The stage lights come on as the page opens
 * (.pa-lights-now), by brightening the photo against the black behind it, so
 * nothing is ever laid over the car. The photo fades to the section's own black
 * inside the file, so it needs no gradient. On a laptop the headline also takes
 * its size from the height of the screen, so the button is always on it.
 */
export default function HomeHero() {
  return (
    <section className="pa-clip relative flex min-h-[min(900px,100svh)] w-full flex-col bg-lacquer text-white">
      {/* An <img> with a srcSet rather than a CSS background, so the preload
          scanner finds it in the HTML and a phone takes the 900px copy. */}
      <div className="pa-lights-now pointer-events-none absolute bottom-0 left-[-24.4vw] w-[132vw] md:left-[-12vw] md:w-[112vw] lg:right-[max(0px,calc((100vw-1800px)/2))] lg:left-auto lg:w-[min(76vw,63vw+130px,1240px)]">
        <img
          src="/home/hero-ghost-2400.webp"
          srcSet="/home/hero-ghost-900.webp 900w, /home/hero-ghost-1400.webp 1400w, /home/hero-ghost-2400.webp 2400w"
          sizes="(min-width: 1762px) 1240px, (min-width: 1024px) 74vw, (min-width: 768px) 112vw, 132vw"
          alt="A black Rolls-Royce Ghost under stage lights"
          width={2400}
          height={1739}
          fetchPriority="high"
          decoding="async"
          className="pa-scroll-approach h-auto w-full"
        />
      </div>

      <MinimalHeader />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-[92vw] sm:px-6 md:pt-36 md:pb-[70vw] lg:pt-[clamp(6.5rem,15svh,9rem)] lg:pb-10">
        <p className="text-[clamp(2.25rem,12vw,5.75rem)] leading-[0.96] font-bold tracking-[-0.04em] text-balance lg:max-w-[5em] lg:text-[clamp(3.75rem,min(6.4vw,11.5svh),6rem)]">
          {HEADLINE.map((word, i) => (
            <Fragment key={word}>
              {i > 0 && " "}
              <span
                className="pa-word"
                style={
                  { "--pa-word-delay": `${i * 70}ms` } as React.CSSProperties
                }
              >
                <span>{word}</span>
              </span>
            </Fragment>
          ))}
        </p>

        <Reveal
          immediate
          as="h1"
          y={15}
          delay={0.22}
          duration={0.8}
          className="mt-5 text-xl font-medium tracking-tight text-silver sm:text-2xl md:mt-7 md:text-3xl lg:text-2xl xl:text-3xl"
        >
          {/* The H1 since 2026-11-03: the offer stated as scope
              (seo-page-rules.md P-01), with the showroom line above it as a
              plain line. Business instruction 2026-10-09: "Import", "From" and
              "To" read in the accent colour, so the line says what the customer
              does — they import (writing-angle.md §10). Each phrase is kept on
              one line so a phone never strands "To" at the end of a line, away
              from "Any Port." */}
          {HOME_TAGLINE.map((phrase, i) => (
            <Fragment key={phrase.lead}>
              {i > 0 && " "}
              <span className="whitespace-nowrap lg:block">
                <span className={phrase.accent}>{phrase.lead}</span>{" "}
                {phrase.rest}
              </span>
            </Fragment>
          ))}
        </Reveal>

        <Reveal
          immediate
          y={12}
          delay={0.32}
          duration={0.8}
          className="mt-7 md:mt-9"
        >
          <a
            href="#pathway-section"
            className="pa-chrome transition-feedback inline-flex min-h-13 items-center rounded-full px-8 text-base font-semibold"
          >
            Begin Inquiry
          </a>
        </Reveal>
      </div>
    </section>
  );
}
