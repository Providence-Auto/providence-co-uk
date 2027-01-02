import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { HERO_PHOTOS } from "@/config/hero-photos";

/**
 * The opening of a landing page: the words on the left, one clean photograph on
 * the right, running off the edge of the screen. Nothing is laid over the
 * photo — no wash, no text, no colour (2027-01-02). On a phone the photo sits
 * under the words.
 *
 * On a laptop the whole opening fits under the header: the headline and the
 * photo both take their size from the height of the screen as well as its
 * width. The photo's description and its focal point live in
 * src/config/hero-photos.ts, so a page names only the file.
 */
export default function PageHero({
  title,
  intro,
  tagline,
  image,
  offset = false,
  compact = false,
  children,
}: {
  title: ReactNode;
  intro?: ReactNode;
  /** A short line above the title. */
  tagline?: ReactNode;
  image: string;
  /** Leaves room for a fixed banner under the header. */
  offset?: boolean;
  /** A page with a country picker in its opening: the words take less height. */
  compact?: boolean;
  /** Buttons, country picker, proof points. */
  children?: ReactNode;
}) {
  const photo = HERO_PHOTOS[image];
  return (
    <section
      className={`relative bg-white px-5 pb-12 sm:px-6 lg:grid lg:min-h-[min(100svh,56rem)] lg:grid-cols-[minmax(0,1fr)_54vw] lg:items-center lg:gap-[clamp(1.5rem,3vw,3.5rem)] lg:pr-0 lg:pb-8 lg:pl-[max(1.5rem,calc((100vw-80rem)/2))] ${
        offset ? "pt-40 lg:pt-36" : "pt-28 lg:pt-26"
      }`}
    >
      <div className="relative z-10">
        {tagline && (
          <Reveal
            immediate
            as="p"
            y={12}
            delay={0.05}
            className="mb-4 text-sm font-medium text-zinc-500"
          >
            {tagline}
          </Reveal>
        )}
        <Reveal
          immediate
          as="h1"
          y={20}
          delay={0.08}
          duration={0.8}
          className={`leading-[1] font-bold tracking-[-0.04em] text-balance text-lacquer ${
            compact
              ? "text-[clamp(2.25rem,9.5vw,3.5rem)] lg:text-[clamp(2.25rem,min(3.3vw,6.6svh),3.75rem)]"
              : "text-[clamp(2.5rem,10.5vw,4.25rem)] lg:text-[clamp(2.5rem,min(4.1vw,8.6svh),4.75rem)]"
          }`}
        >
          {title}
        </Reveal>
        {intro && (
          <Reveal
            immediate
            as="p"
            y={16}
            delay={0.18}
            duration={0.8}
            className={`max-w-xl text-pretty text-zinc-600 ${
              compact
                ? "mt-4 text-base leading-relaxed"
                : "mt-5 text-lg leading-relaxed lg:text-[clamp(1rem,1.2vw,1.1875rem)]"
            }`}
          >
            {intro}
          </Reveal>
        )}
        {children && (
          <Reveal immediate y={14} delay={0.26} duration={0.8} className={compact ? "mt-5" : "mt-7"}>
            {children}
          </Reveal>
        )}
      </div>

      <div className="pa-clip relative mt-10 aspect-[3/2] w-full rounded-[1.75rem] bg-silver lg:mt-0 lg:aspect-auto lg:h-[min(calc(100svh-8.5rem),40vw,46rem)] lg:rounded-r-none lg:rounded-l-[2.25rem]">
        <img
          src={image}
          alt={photo?.alt ?? ""}
          fetchPriority="high"
          decoding="async"
          className="pa-scroll-settle absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: photo?.focus ?? "center" }}
        />
      </div>
    </section>
  );
}

/** The two buttons an opening can carry. One primary, one quiet. */
export const heroPrimary =
  "pa-gloss transition-feedback group inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-8 text-base font-semibold text-white";
export const heroQuiet =
  "transition-feedback inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-7 text-base font-medium text-black hover:border-sapphire hover:text-sapphire active:scale-[0.97] active:duration-0";
