"use client";

import { Globe, Layers, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import FAQSection from "@/components/faqSection";
import GradientMesh from "@/components/GradientMesh";
import MinimalHeader from "@/components/MinimalHeader";
import PageHero, { heroPrimary, heroQuiet } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { B2B_FAQS } from "@/config/b2b-faqs";

export default function B2BLanding() {
  return (
    <main className="min-h-screen bg-white text-black selection:bg-black/10 selection:text-black font-sans">
      {/* The horizontal clip lives on this wrapper, not on <main>: on <main> it
          degrades iOS touch-scroll for any horizontal strip on the page
          (motion-interaction-rulebook.md §5.5). */}
      <div className="relative w-full overflow-hidden">
        <MinimalHeader />

        {/* SECTION 1: The Hero */}
        <PageHero
          title={<>Car Sourcing for Dealers. Inventory on Demand.</>}
          intro="Scale your lot without the overhead."
          image="/home/path-dealers.webp"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/b2b-inquiry" className={heroPrimary}>
              Send a Sourcing Inquiry
            </Link>
            <Link href="/saas" className={heroQuiet}>
              Apply for the Platform
            </Link>
          </div>
        </PageHero>

        {/* SECTION 2: The Cinematic Statement */}
        <section className="py-16 md:py-20 px-6 bg-zinc-50 relative border-y border-black/5">
          <div className="max-w-5xl mx-auto text-center">
            <Reveal
              as="p"
              y={40}
              scale={0.98}
              duration={1}
              className="text-2xl md:text-4xl lg:text-[2.75rem] font-medium text-balance tracking-tight leading-tight text-zinc-500"
            >
              We act as your{" "}
              <span className="text-black">Virtual Warehouse</span>, giving your
              dealership the inventory power of a global conglomerate. Import
              direct from <span className="text-black">seven countries</span> —
              with{" "}
              <span className="text-black">
                our own team in every one of them
              </span>{" "}
              — to find the exact trims your customers are begging for.
            </Reveal>
          </div>
        </section>

        {/* SECTION 4: The Bento Box (Uniform Grid) */}
        <section className="py-24 px-6 max-w-7xl mx-auto bg-white relative z-10">
          <Reveal
            y={40}
            duration={0.8}
            className="mb-16 text-center lg:text-left"
          >
            <h2 className="text-balance text-4xl md:text-5xl font-bold tracking-tighter text-black">
              Your Power Advantages.
            </h2>
          </Reveal>

          {/* One row on a laptop. */}
          <div className="grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {/* Uniform Item 1 */}
            <Reveal
              y={40}
              duration={0.8}
              className="border-t border-black/15 pt-5"
            >
              <Globe
                aria-hidden
                strokeWidth={1.75}
                className="mb-4 h-6 w-6 text-sapphire"
              />
              <h3 className="mb-2 text-lg font-bold tracking-tight text-black">
                Sell Beyond Your Lot
              </h3>
              <p className="text-base leading-relaxed text-zinc-600">
                You sell cars you don't physically have. Borderless inventory.
              </p>
            </Reveal>

            {/* Uniform Item 2 */}
            <Reveal
              y={40}
              duration={0.8}
              className="border-t border-black/15 pt-5"
            >
              <ShieldCheck
                aria-hidden
                strokeWidth={1.75}
                className="mb-4 h-6 w-6 text-sapphire"
              />
              <h3 className="mb-2 text-lg font-bold tracking-tight text-black">
                The Hard Part, Prepared
              </h3>
              <p className="text-base leading-relaxed text-zinc-600">
                Bill of Lading, HS codes and marine cover — prepared, filed and
                explained.
              </p>
            </Reveal>

            {/* Uniform Item 3 */}
            <Reveal
              y={40}
              duration={0.8}
              className="border-t border-black/15 pt-5"
            >
              <Layers
                aria-hidden
                strokeWidth={1.75}
                className="mb-4 h-6 w-6 text-sapphire"
              />
              <h3 className="mb-2 text-lg font-bold tracking-tight text-black">
                Virtual Warehouse
              </h3>
              <p className="text-base leading-relaxed text-zinc-600">
                Your custom-branded dashboard keeps everything tracked.
              </p>
            </Reveal>

            {/* Uniform Item 4 */}
            <Reveal
              y={40}
              duration={0.8}
              className="border-t border-black/15 pt-5"
            >
              <Zap
                aria-hidden
                strokeWidth={1.75}
                className="mb-4 h-6 w-6 text-sapphire"
              />
              <h3 className="mb-2 text-lg font-bold tracking-tight text-black">
                Teams On The Ground
              </h3>
              <p className="text-base leading-relaxed text-zinc-600">
                Our own people in seven source countries — our buyers inspect
                every unit in person.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Dealer FAQ: answers in the HTML, read by the FAQPage in layout.tsx. */}
        <FAQSection data={B2B_FAQS} />

        {/* SECTION 5: Final Call to Action */}
        <section className="relative py-32 px-6 flex justify-center border-t border-black/5 bg-zinc-50 overflow-hidden">
          <GradientMesh fade={false} />
          <Reveal y={40} scale={0.95} duration={1} className="relative z-10">
            <Link href="/saas" className="group flex flex-col items-center">
              <p className="text-zinc-500 font-medium mb-4 group-hover:text-black transition-colors">
                Ready to scale?
              </p>
              <h2 className="pa-headline-gradient text-4xl md:text-6xl font-bold tracking-tighter flex items-center gap-4">
                Join the Network
                <span className="bg-black text-white rounded-full p-3 group-hover:rotate-45 group-hover:scale-[1.03] transition-feedback shadow-md">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </h2>
            </Link>
          </Reveal>
        </section>
      </div>
    </main>
  );
}
