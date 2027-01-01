import { Fragment } from "react";
import MinimalHeader from "@/components/MinimalHeader";
import { Reveal } from "@/components/Reveal";
import { HOME_TAGLINE } from "@/config/home";

/**
 * The first screen: black, with the R8 shown properly (it sat under a white
 * wash until 2027-01-02) and the metal shape behind it. Both move with the
 * scroll — see .pa-scroll-approach and .pa-scroll-sweep in globals.css.
 */
export default function HomeHero() {
  return (
    <section className="pa-clip relative flex min-h-[min(980px,112svh)] w-full flex-col bg-lacquer text-white">
      {/* alt="" on both images: one is a shape, the other sits behind the
          headline and is not what the page is about. */}
      <img
        src="/home/metal-dark.webp"
        srcSet="/home/metal-dark-900.webp 900w, /home/metal-dark.webp 1600w"
        sizes="(min-width: 768px) 86vw, 760px"
        alt=""
        aria-hidden="true"
        width={1600}
        height={1000}
        decoding="async"
        className="pa-scroll-sweep pointer-events-none absolute top-[2%] right-[-6%] h-auto w-[86%] max-w-none min-w-[760px] opacity-50 md:top-[-6%] md:opacity-95"
      />

      {/* An <img> with a srcSet rather than a CSS background, so the preload
          scanner finds it in the HTML and a phone takes the 1080px copy. */}
      <Reveal
        immediate
        y={0}
        scale={1.05}
        duration={1.5}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] md:h-[60%]"
      >
        <img
          src="/home/hero-1920.webp"
          srcSet="/home/hero-1080.webp 1080w, /home/hero-1920.webp 1920w"
          sizes="100vw"
          alt=""
          aria-hidden="true"
          width={1920}
          height={1282}
          fetchPriority="high"
          decoding="async"
          className="pa-scroll-approach h-full w-full object-cover object-[50%_78%] [mask-image:linear-gradient(transparent_2%,rgba(0,0,0,.28)_24%,#000_52%)]"
        />
      </Reveal>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-lacquer to-transparent"
      />

      <MinimalHeader />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-32 sm:px-6 md:pt-40">
        <Reveal
          immediate
          as="p"
          y={20}
          delay={0.1}
          duration={1}
          className="max-w-[9.5em] text-[clamp(2.75rem,8.2vw,6rem)] leading-[0.96] font-bold tracking-[-0.04em] text-balance"
        >
          World’s Largest Borderless Showroom.
        </Reveal>

        <Reveal
          immediate
          as="h1"
          y={15}
          delay={0.22}
          duration={0.8}
          className="mt-6 text-xl font-medium tracking-tight text-silver sm:text-2xl md:mt-8 md:text-3xl"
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
              <span className="whitespace-nowrap">
                <span className={phrase.accent}>{phrase.lead}</span>{" "}
                {phrase.rest}
              </span>
            </Fragment>
          ))}
        </Reveal>

        <Reveal immediate y={12} delay={0.32} duration={0.8} className="mt-8">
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
