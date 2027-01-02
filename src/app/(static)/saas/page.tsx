"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Globe, LayoutDashboard, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import MinimalHeader from "@/components/MinimalHeader";
import { Reveal } from "@/components/Reveal";
import { springTransition } from "@/lib/fluid";

export default function SaaSSignup() {
  const [activeTab, setActiveTab] = useState(0);

  const features = [
    {
      title: "Global Access Integration",
      desc: "Embed our global stock directly onto your website.",
      icon: <Globe className="w-6 h-6" />,
      // Clean, bright image of a modern global workspace/digital network
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
    },
    {
      title: "Automated Fulfillment",
      desc: "Customers request a car, you make the commission, the system handles the sourcing and shipping automatically.",
      icon: <RefreshCw className="w-6 h-6" />,
      // Premium logistics/shipping aesthetic
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2000&auto=format&fit=crop",
    },
    {
      title: "Real-Time Dashboard",
      desc: "Track every vehicle's journey across the ocean, manage customer requests, and see your margins in one beautiful interface.",
      icon: <LayoutDashboard className="w-6 h-6" />,
      // Clean analytics/dashboard aesthetic
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-black relative font-sans selection:bg-black/10 selection:text-black">
      {/* The horizontal clip lives on this wrapper, not on <main>: on <main> it
          degrades iOS touch-scroll for any horizontal strip on the page
          (motion-interaction-rulebook.md §5.5). */}
      <div className="relative w-full overflow-hidden">
        {/* Gradient mesh background (hero band) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[760px] z-0 overflow-hidden"
        >
          <div className="pa-mesh absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-white" />
        </div>

        <MinimalHeader />

        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-32 pb-16">
          {/* === HERO SECTION === */}
          <div className="mb-14 max-w-4xl text-center mx-auto">
            <Reveal immediate y={30} scale={0.95} delay={0.1} duration={1}>
              <h1 className="pa-headline-gradient mb-5 text-4xl leading-[1.02] font-bold tracking-tighter md:text-6xl">
                The Dealer Platform
                <br />
                for Imported Stock.
              </h1>
            </Reveal>

            <Reveal
              immediate
              as="p"
              y={20}
              delay={0.3}
              duration={0.8}
              className="mb-4 text-xl font-medium tracking-tight text-black md:text-2xl"
            >
              Transform your website into a borderless lot.
            </Reveal>

            <Reveal
              immediate
              as="p"
              y={20}
              delay={0.4}
              duration={0.8}
              className="mx-auto max-w-2xl text-lg text-zinc-600"
            >
              The ultimate B2B sourcing software. Fulfill customer inquiries
              faster, manage global orders seamlessly, and leverage AI to find
              the perfect vehicles.
            </Reveal>
          </div>

          {/* === THE PROBLEM === */}
          <Reveal
            y={40}
            duration={0.8}
            className="mx-auto mb-20 max-w-4xl rounded-[2rem] border border-black/8 bg-white p-8 text-center md:p-12"
          >
            <h2 className="mb-3 text-sm font-medium text-zinc-600">
              The Bottleneck
            </h2>
            <h3 className="mb-4 text-3xl font-bold tracking-tighter text-black md:text-4xl">
              Manual sourcing doesn't scale.
            </h3>
            <p className="text-lg text-zinc-600 leading-relaxed">
              Tracking shipments on spreadsheets, checking dozens of
              international sites, and manually calculating import taxes is a
              barrier to your growth. It's time to let software do the heavy
              lifting.
            </p>
          </Reveal>

          {/* === INTERACTIVE TABS (THE SOLUTION) === */}
          <div className="mb-20">
            <Reveal y={40} duration={0.8} className="mb-10 text-center">
              <h2 className="mb-3 text-sm font-medium text-zinc-600">
                The Solution
              </h2>
              <h3 className="text-4xl md:text-5xl font-bold tracking-tighter text-black">
                Your New Unfair Advantage.
              </h3>
            </Reveal>

            <div className="grid lg:grid-cols-2 gap-12 items-center bg-zinc-50 border border-black/5 rounded-[2rem] p-5 md:p-7">
              {/* Tabs List */}
              <div className="space-y-4 flex flex-col justify-center h-full">
                {features.map((feature, idx) => (
                  <Reveal
                    key={idx}
                    x={-20}
                    y={0}
                    delay={idx * 0.1}
                    duration={0.5}
                  >
                    <button
                      onClick={() => setActiveTab(idx)}
                      className={`w-full text-left cursor-pointer rounded-[1.5rem] p-5 md:p-6 transition-feedback relative overflow-hidden ${
                        activeTab === idx
                          ? "border border-black/8 bg-white shadow-[0_16px_30px_-20px_rgba(0,0,0,0.3)]"
                          : "border border-transparent hover:bg-white/60"
                      }`}
                    >
                      <div className="relative z-10 flex items-center gap-5 mb-3">
                        <div
                          className={`p-3 rounded-2xl transition-colors duration-300 ${activeTab === idx ? "bg-black text-white" : "bg-black/10 text-black"}`}
                        >
                          {feature.icon}
                        </div>
                        <h4 className="text-xl font-bold tracking-tight text-black">
                          {feature.title}
                        </h4>
                      </div>
                      <p className="pl-[4rem] text-base leading-relaxed text-zinc-600 relative z-10">
                        {feature.desc}
                      </p>
                    </button>
                  </Reveal>
                ))}
              </div>

              {/* Visual Display (Crossfading Images) */}
              <div className="relative h-[300px] w-full overflow-hidden rounded-[1.5rem] bg-zinc-100 lg:h-[460px]">
                {/* Both images sit absolute in the frame, so they cross-fade in place:
                  no mode, nothing waits on the exit (rule book §5.4). */}
                <AnimatePresence initial={false}>
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={springTransition()}
                    className="absolute inset-0"
                  >
                    <img
                      src={features[activeTab].image}
                      alt={features[activeTab].title}
                      className="h-full w-full object-cover object-center"
                      height="600px"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* === THE FOMO & FINAL CTA === */}
          <Reveal
            y={40}
            scale={0.95}
            duration={1}
            className="text-center max-w-4xl mx-auto border-t pt-16 border-black/5"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black tracking-tight">
              Don't get left behind.
            </h2>
            <p className="text-lg text-zinc-600 mb-12 max-w-2xl mx-auto">
              Technology is moving fast. Dealerships using our SaaS tool are
              fulfilling orders in days, while traditional dealers spend weeks
              making calls. Stop artificially capping your revenue.
            </p>

            <Link
              href="/signup"
              className="group inline-flex items-center justify-center gap-3 pa-gloss text-white min-h-13 rounded-full px-9 text-base font-semibold transition-feedback"
            >
              Apply to join — it&apos;s free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-feedback" />
            </Link>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
