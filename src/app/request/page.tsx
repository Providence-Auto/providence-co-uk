"use client";

import { Suspense } from "react";
import GradientMesh from "@/components/GradientMesh";
import MinimalHeader from "@/components/MinimalHeader";
import { Reveal } from "@/components/Reveal";
import RequestForm from "@/components/requestForm"; // Adjust path if necessary

export default function RequestCar() {
  return (
    <div className="min-h-screen bg-white text-black flex flex-col relative overflow-x-hidden font-sans selection:bg-black/10 selection:text-black">
      <GradientMesh />

      <MinimalHeader />

      <main className="flex-1 flex flex-col items-center justify-center relative z-10 w-full px-4 pt-28 pb-20">
        {/* Header Text */}
        <div className="mb-8 text-center">
          <Reveal
            immediate
            as="h2"
            y={20}
            delay={0.1}
            duration={0.8}
            className="pa-headline-gradient mb-3 text-4xl font-bold tracking-tighter md:text-5xl"
          >
            Create your inquiry.
          </Reveal>
          <Reveal
            immediate
            as="p"
            y={20}
            delay={0.2}
            duration={0.8}
            className="mx-auto max-w-xl text-lg text-zinc-600"
          >
            Tell us the exact specification you want, and we will price it rest.
          </Reveal>
        </div>

        {/* Main Form Component */}
        <div className="w-full max-w-3xl">
          <Suspense
            fallback={
              <div className="w-full max-w-3xl mx-auto h-[550px] flex items-center justify-center bg-white rounded-[2rem] border border-black/5 shadow-[0_40px_100px_rgba(0,0,0,0.08)] text-zinc-500">
                Loading form...
              </div>
            }
          >
            <RequestForm vehicleType="choose" />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
