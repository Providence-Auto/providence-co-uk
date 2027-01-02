"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Gauge, Globe2, ShieldCheck } from "lucide-react";
import { Suspense, useMemo, useState } from "react";
import FAQSection from "@/components/faqSection";
import GalleryPreview from "@/components/GalleryPreview";
import GlobalPartnersStrip from "@/components/GlobalPartnersStrip";
import MinimalHeader from "@/components/MinimalHeader";
import PageHero, { heroPrimary } from "@/components/PageHero";
import PreferredSourceCallout from "@/components/PreferredSourceCallout";
import ValueProps from "@/components/ValueProps";
import { Reveal } from "@/components/Reveal";
import RequestForm from "@/components/requestForm";
import { lhdCampaignConfig } from "@/config/landing-pages";
import { scrollBehavior, springTransition } from "@/lib/fluid";

// Vehicles are surfaced by their search tag, which mirrors this page's URL
// slug so the gallery stays scoped to this campaign's stock.
const CAMPAIGN_TAG = "japanese-luxury-cars-lhd";

// Luxury marques offered on this page. `make` must match a value in the request
// form's CAR_MAKES list so the prefill lands on a valid option. `image` is a
// representative vehicle shot (Unsplash license — free for commercial use, no
// attribution) served through the shared IMG helper for sizing/optimisation.
const IMG = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=900&q=75&auto=format&fit=crop`;

const BRANDS: { name: string; make: string; image: string }[] = [
  {
    name: "Rolls-Royce",
    make: "Rolls-Royce",
    image: IMG("1625510872834-7db6c4273870"),
  },
  {
    name: "Bentley",
    make: "Bentley",
    image: "/stock/bentley.webp",
  },
  {
    name: "Ferrari",
    make: "Ferrari",
    image: IMG("1614200187524-dc4b892acf16"),
  },
  {
    name: "Lamborghini",
    make: "Lamborghini",
    image: IMG("1596125099792-3917bf2d8095"),
  },
  {
    name: "Aston Martin",
    make: "Aston Martin",
    image: IMG("1608340821332-3a73fadd890c"),
  },
  {
    name: "McLaren",
    make: "McLaren",
    image: IMG("1617335692042-7a3779b8e050"),
  },
  {
    name: "Bugatti",
    make: "Bugatti",
    image: IMG("1698669632639-76229771a1a9"),
  },
  {
    name: "Porsche",
    make: "Porsche",
    image: IMG("1611651338412-8403fa6e3599"),
  },
  {
    name: "Mercedes-Benz",
    make: "Mercedes-Benz",
    image: IMG("1623013438264-d176fb91ee99"),
  },
  {
    name: "Maserati",
    make: "Maserati",
    image: IMG("1593055368921-0c6b357303ef"),
  },
  {
    name: "Cadillac",
    make: "Cadillac",
    image: IMG("1735620731955-b047a7122892"),
  },
];

export default function LhdLuxuryLanding() {
  const config = lhdCampaignConfig;

  // Brand-card → form prefill. Kept minimal (make only) so the buyer still
  // picks their exact model in the form. The memo means the form's prefill
  // effect only fires when a different brand is actually chosen.
  const [selectedMake, setSelectedMake] = useState("");
  const [showNotice, setShowNotice] = useState(false);

  const prefill = useMemo(
    () => (selectedMake ? { make: selectedMake } : undefined),
    [selectedMake],
  );

  const handleBrandSelect = (brand: (typeof BRANDS)[number]) => {
    setSelectedMake(brand.make);
    setShowNotice(true);
    setTimeout(() => setShowNotice(false), 7000);
    document
      .getElementById("inquiry")
      ?.scrollIntoView({ behavior: scrollBehavior() });
  };

  return (
    <main className="min-h-screen bg-white text-black selection:bg-black/10 selection:text-black font-sans">
      {/* The horizontal clip lives on this wrapper, not on <main>: on <main> it
          degrades iOS touch-scroll for any horizontal strip on the page
          (motion-interaction-rulebook.md §5.5). */}
      <div className="relative w-full overflow-hidden">
        <MinimalHeader />

        {/* ── HERO ─────────────────────────────────────── */}
        <PageHero
          tagline={config.hero.tagline}
          title={config.hero.title}
          intro={config.hero.subtitle}
          image={config.hero.backgroundImage}
        >
          {/* Trust signals — quick, scannable proof for AEO + humans */}
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-zinc-600">
            <li className="flex items-center gap-2">
              <ShieldCheck
                size={16}
                className="text-sapphire"
                aria-hidden="true"
              />
              Genuine factory LHD
            </li>
            <li className="flex items-center gap-2">
              <Gauge size={16} className="text-sapphire" aria-hidden="true" />
              Grade-verified auctions
            </li>
            <li className="flex items-center gap-2">
              <Globe2 size={16} className="text-sapphire" aria-hidden="true" />
              Landed worldwide
            </li>
          </ul>
          <a href="#brands" className={`${heroPrimary} mt-7`}>
            Choose Your Marque
            <ArrowRight
              size={18}
              className="transition-feedback group-hover:translate-x-1"
            />
          </a>
        </PageHero>

        {/* ── BRAND CARDS ──────────────────────────────── */}
        <section
          id="brands"
          className="py-16 md:py-24 px-6 bg-white relative z-10 border-t border-black/5 scroll-mt-24"
        >
          <div className="max-w-[1400px] mx-auto">
            <Reveal
              y={30}
              duration={0.7}
              className="text-center mb-14 md:mb-20 max-w-3xl mx-auto"
            >
              <p className="text-sm font-medium text-zinc-500 mb-4">
                Select a brand to begin
              </p>
              <h2 className="text-balance text-3xl md:text-5xl font-bold tracking-tighter text-black mb-5">
                Left-hand drive, from the world's finest marques.
              </h2>
              <p className="text-lg text-zinc-500">
                Tap any brand and we'll open your inquiry with it pre-selected —
                then just tell us the model and spec you're after.
              </p>
            </Reveal>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 lg:grid-cols-4 xl:grid-cols-6">
              {BRANDS.map((brand, index) => (
                <Reveal
                  key={brand.name}
                  y={20}
                  delay={(index % 6) * 0.05}
                  duration={0.5}
                >
                  <button
                    type="button"
                    onClick={() => handleBrandSelect(brand)}
                    aria-label={`Enquire about a left-hand drive ${brand.name}`}
                    className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[1.25rem] border border-black/8 bg-white text-left transition-feedback hover:-translate-y-1 hover:shadow-[0_24px_40px_-24px_rgba(0,0,0,0.4)]"
                  >
                    <img
                      src={brand.image}
                      alt={`${brand.name} luxury car`}
                      loading="lazy"
                      className="aspect-[4/3] w-full bg-zinc-900 object-cover"
                    />
                    <span className="flex flex-1 items-center justify-between gap-2 px-4 py-3.5">
                      <span className="text-base leading-tight font-bold tracking-tight text-black">
                        {brand.name}
                      </span>
                      <ArrowRight
                        size={16}
                        aria-hidden
                        className="shrink-0 text-sapphire transition-feedback group-hover:translate-x-1"
                      />
                    </span>
                  </button>
                </Reveal>
              ))}
              <Reveal y={20} delay={0.25} duration={0.5}>
                <p className="flex h-full flex-col justify-center rounded-[1.25rem] border border-dashed border-black/25 bg-zinc-50 p-4 text-sm leading-relaxed text-zinc-600">
                  <span>
                    Don't see your marque?{" "}
                    <a
                      href="#inquiry"
                      className="font-semibold text-sapphire underline decoration-sapphire/40 underline-offset-4 hover:decoration-sapphire"
                    >
                      Tell us what you're after
                    </a>{" "}
                    — if it exists in left-hand drive, we'll find it.
                  </span>
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Live inventory scoped to this campaign's tag (mirrors the URL slug).
                Home-page gallery styling, filtered to Japanese luxury LHD stock. */}
        <div className="px-6 md:px-8 bg-white relative z-10 border-t border-black/5">
          <div className="max-w-[1400px] mx-auto">
            <GalleryPreview
              tags={[CAMPAIGN_TAG]}
              eyebrow="In Stock"
              title="Japanese Luxury LHD Cars"
              subtitle="Genuine factory left-hand drive luxury cars exported from Japan and ready to commission — each found to your exact specification."
            />
          </div>
        </div>

        {/* ── MANIFESTO / INTRO ────────────────────────── */}
        <section className="py-16 md:py-20 px-6 bg-white border-y border-black/5 relative z-10 overflow-hidden">
          <div className="max-w-5xl mx-auto text-center">
            <Reveal
              as="p"
              className="text-2xl md:text-4xl lg:text-[2.75rem] font-medium text-balance tracking-tight leading-tight text-zinc-500"
            >
              {config.intro.text.replace(config.intro.highlight, "")}{" "}
              <span className="text-black">{config.intro.highlight}</span>
            </Reveal>
          </div>
        </section>

        {/* ── VALUE PROPS ──────────────────────────────── */}
        <ValueProps
          title={config.valueProps.title}
          features={config.valueProps.features}
          image={{
            src: config.valueProps.containerImage,
            alt: "A Mercedes-Benz G-Class loaded onto a transporter — Providence Auto global logistics for left-hand drive luxury imports",
          }}
        />

        {/* ── INQUIRY FORM + FAQ ───────────────────────── */}
        <section
          id="inquiry"
          className="py-16 md:py-24 px-6 relative flex flex-col justify-center items-center bg-zinc-50 border-t border-black/5 z-10 overflow-hidden scroll-mt-20"
        >
          <Reveal
            y={40}
            duration={1}
            className="relative z-10 text-center max-w-4xl mx-auto mb-10"
          >
            <h2 className="text-balance text-4xl md:text-5xl font-bold tracking-tighter text-black mb-6">
              Tell us exactly what you want.
            </h2>
            <p className="text-xl md:text-2xl text-zinc-500 max-w-2xl mx-auto">
              Your dream in{" "}
              <span className="text-black font-medium">left-hand drive</span> —
              we'll find the exact spec in Japan and come back with a full
              landed-cost quote before you commit.
            </p>
          </Reveal>

          {/* Prefill notice */}
          <AnimatePresence>
            {showNotice && selectedMake && (
              <motion.div
                key="prefill-notice"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={springTransition()}
                className="w-full max-w-3xl mx-auto mb-4 px-6 py-3 bg-sapphire/10 border border-sapphire/20 rounded-2xl text-sapphire text-sm font-medium text-center relative z-20"
              >
                Inquiry pre-filled with <strong>{selectedMake}</strong>. Now
                pick your model and spec below.
              </motion.div>
            )}
          </AnimatePresence>

          <div className="w-full relative z-20">
            <Suspense
              fallback={
                <div className="w-full max-w-3xl mx-auto h-[550px] flex items-center justify-center bg-white rounded-[2rem] border border-black/5 text-zinc-500">
                  Loading form...
                </div>
              }
            >
              <RequestForm key={selectedMake} prefill={prefill} />
            </Suspense>
          </div>

          <div className="mt-24 w-full relative z-20">
            <FAQSection data={config.faqs} />
          </div>
        </section>

        {/* ── PARTNERS / AFFILIATES ────────────────────── */}
        <section className="py-16 md:py-24 px-6 bg-white">
          <GlobalPartnersStrip className="mt-0" />
        </section>

        {/* ── PREFERRED SOURCE ─────────────────────────── */}
        <section className="px-6 pb-20 max-w-4xl mx-auto">
          <PreferredSourceCallout />
        </section>

        <style jsx global>{`
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .hide-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
      </div>
    </main>
  );
}
