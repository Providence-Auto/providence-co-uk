import LogoMarquee from "@/components/home/LogoMarquee";
import { Reveal } from "@/components/Reveal";
import { BRAND_LOGOS } from "@/config/home";

/** The marques and the opening paragraph, on silver. */
export default function HomeIntro() {
  return (
    <section className="pa-clip relative bg-silver-mist pt-6 pb-24 md:pt-10 md:pb-36">
      <img
        src="/home/metal-silver.webp"
        srcSet="/home/metal-silver-900.webp 900w, /home/metal-silver.webp 1600w"
        sizes="90vw"
        alt=""
        aria-hidden="true"
        width={1600}
        height={1000}
        loading="lazy"
        decoding="async"
        className="pa-scroll-drift pointer-events-none absolute right-[-22%] bottom-[-14%] h-auto w-[90%] max-w-none opacity-45"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <LogoMarquee
          base="/car_logo"
          logos={BRAND_LOGOS}
          className="border-b border-silver-line"
        />
        {/* `immediate` because PageSpeed has measured this paragraph as the
            page's Largest Contentful Paint element on mobile. A scroll reveal
            would hold it at opacity:0 until the runtime script reached it,
            which is what once put LCP at 20.2s. */}
        <Reveal immediate className="mt-16 md:mt-24">
          <p className="max-w-[30em] text-2xl leading-snug font-light tracking-[-0.015em] text-pretty text-zinc-600 md:text-4xl md:leading-[1.32]">
            <span className="font-medium text-black">
              Import your dream car anywhere in the world.
            </span>{" "}
            Whether you are a car enthusiast or a dealership wanting to scale
            up, you can now import the exact vehicle you want, direct from the
            most tax-efficient markets on earth — through our own teams in{" "}
            <span className="font-medium text-black">
              the UK, Japan, the UAE, India, Thailand, Australia and New Zealand
            </span>
            . We ship it to your port and support your clearance with the full
            document pack.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
