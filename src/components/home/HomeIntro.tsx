import LogoMarquee from "@/components/home/LogoMarquee";
import { Reveal } from "@/components/Reveal";
import { BRAND_LOGOS } from "@/config/home";

/** The marques and the opening paragraph, on silver. */
export default function HomeIntro() {
  return (
    <section className="bg-silver-mist pt-6 pb-20 md:pt-10 md:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <LogoMarquee
          base="/car_logo"
          logos={BRAND_LOGOS}
          className="border-b border-silver-line"
        />
        {/* `immediate` because PageSpeed has measured this paragraph as the
            page's Largest Contentful Paint element on mobile. A scroll reveal
            would hold it at opacity:0 until the runtime script reached it,
            which is what once put LCP at 20.2s. */}
        <Reveal immediate className="mt-14 md:mt-24">
          <p className="grid gap-6 text-lg leading-relaxed text-pretty text-zinc-600 md:text-xl md:leading-relaxed lg:grid-cols-[1.25fr_1fr] lg:gap-20">
            <span className="text-4xl leading-[1.04] font-bold tracking-[-0.035em] text-balance text-black md:text-6xl">
              Import your dream car anywhere in the world.
            </span>{" "}
            <span className="lg:pt-2">
              Whether you are a car enthusiast or a dealership wanting to scale
              up, you can now import the exact vehicle you want, direct from the
              most tax-efficient markets on earth — through our own teams in{" "}
              <span className="font-medium text-black">
                the UK, Japan, the UAE, India, Thailand, Australia and New
                Zealand
              </span>
              . We ship it to your port and support your clearance with the full
              document pack.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
