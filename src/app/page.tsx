import type { Metadata } from "next";
import GalleryPreview from "@/components/GalleryPreview";
import GlobalPartnersStrip from "@/components/GlobalPartnersStrip";
import HomeCountries from "@/components/home/HomeCountries";
import HomeHero from "@/components/home/HomeHero";
import HomeIntro from "@/components/home/HomeIntro";
import HomePaths from "@/components/home/HomePaths";
import HomeProof from "@/components/home/HomeProof";
import HomeSteps from "@/components/home/HomeSteps";
import HomeTiles from "@/components/home/HomeTiles";
import ToolDemos from "@/components/tool-demos/ToolDemos";
import WhatsAppCTA from "@/components/WhatsAppCTA";

// The home page (redesigned 2027-01-02, brand-position.md §11.3 Q28). Every
// section is a server component; only the header, the globe, the counters, the
// demos and the gallery strip ship JavaScript.
//
// The canonical is declared here because Search Console once listed the apex
// and www copies as "Duplicate without user-selected canonical". Everything
// else (description, Open Graph, the AutoDealer JSON-LD) is inherited from the
// root layout.
export const metadata: Metadata = {
  // The root default title is 73 characters; the home page states the offer
  // in under 60 (seo-page-rules.md T-01).
  title: { absolute: "Import Any Car, From Any Country | Providence Auto" },
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    // No overflow on <main> or on a wrapper: each section clips itself with
    // .pa-clip, which is what lets the scroll-linked motion follow the page.
    <main className="min-h-screen w-full bg-white font-sans text-black selection:bg-sapphire selection:text-white">
      <HomeHero />
      <HomeIntro />
      <HomeCountries />
      <HomeSteps />
      <ToolDemos
        cards={["inspection", "landed", "documents"]}
        background="bg-[linear-gradient(#e3e6e9,#f4f5f6)]"
        wide
      />
      <HomePaths />
      <HomeTiles />
      <section className="pa-clip bg-white pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <GalleryPreview featuredTag="luxury-cars" bleed />
        </div>
      </section>
      <HomeProof />
      <section className="bg-silver-mist pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <GlobalPartnersStrip className="pt-20 md:pt-28" />
          <WhatsAppCTA />
        </div>
      </section>
    </main>
  );
}
