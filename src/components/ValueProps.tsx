import type { ElementType } from "react";
import { Reveal } from "@/components/Reveal";

/**
 * The four reasons, beside one photograph: one screen on a laptop, where each
 * page used to stack four tall rows against an 800px picture. Without a
 * photograph the four sit in a row. Plain columns under a rule, not cards: the
 * text is the content, and a box round each one only made the section longer.
 */
export default function ValueProps({
  title,
  intro,
  features,
  image,
}: {
  title: string;
  intro?: string;
  features: { icon?: ElementType; title: string; desc: string }[];
  image?: { src: string; alt: string };
}) {
  const items = (
    <div
      className={`grid gap-x-10 gap-y-9 sm:grid-cols-2 ${image ? "" : "lg:grid-cols-4"}`}
    >
      {features.map((feature, index) => (
        <Reveal
          key={feature.title}
          y={20}
          delay={index * 0.06}
          duration={0.5}
          className="border-t border-black/15 pt-5"
        >
          {feature.icon ? (
            <feature.icon
              aria-hidden
              className="mb-4 h-6 w-6 text-sapphire"
              strokeWidth={1.75}
            />
          ) : null}
          <h3 className="mb-2 text-lg leading-snug font-bold tracking-tight text-balance text-black">
            {feature.title}
          </h3>
          <p className="text-[0.9375rem] leading-relaxed text-zinc-600">
            {feature.desc}
          </p>
        </Reveal>
      ))}
    </div>
  );

  return (
    <section className="relative z-10 border-y border-black/5 bg-white px-6 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <Reveal
          y={24}
          duration={0.6}
          className={`mb-10 max-w-3xl md:mb-12 ${image ? "" : "mx-auto text-center"}`}
        >
          <h2 className="text-3xl font-bold tracking-tighter text-balance text-black md:text-5xl">
            {title}
          </h2>
          {intro ? (
            <p className="mt-4 text-lg leading-relaxed text-zinc-600">
              {intro}
            </p>
          ) : null}
        </Reveal>

        {image ? (
          <div className="grid items-stretch gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            {items}
            <Reveal
              y={0}
              duration={0.6}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-zinc-200 lg:aspect-auto lg:min-h-[24rem]"
            >
              {/* biome-ignore lint/performance/noImgElement: static photograph, per site convention */}
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </Reveal>
          </div>
        ) : (
          items
        )}
      </div>
    </section>
  );
}
