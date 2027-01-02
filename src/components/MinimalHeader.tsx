"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { scrollBehavior } from "@/lib/fluid";

export default function MinimalHeader() {
  const pathname = usePathname();
  const router = useRouter();

  const handleBeginInquiry = () => {
    // Home page: jump to the pathway-selection section (For Direct Buyers / For Dealerships)
    if (pathname === "/") {
      document
        .getElementById("pathway-section")
        ?.scrollIntoView({ behavior: scrollBehavior() });
      return;
    }

    // Any page with an embedded inquiry form: scroll directly to it
    const formEl = document.getElementById("inquiry-form");
    if (formEl) {
      formEl.scrollIntoView({ behavior: scrollBehavior() });
      return;
    }

    // No form on this page: navigate to /request, tagging the originating page
    // so the form can attribute the lead correctly.
    router.push(`/request?ref=${encodeURIComponent(pathname)}`);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div
        className={`mx-auto sm:px-6 ${pathname === "/" ? "max-w-7xl px-5" : "max-w-6xl px-4"}`}
      >
        <div className="mt-3 flex justify-between items-center rounded-2xl border border-white/15 bg-lacquer-soft/85 backdrop-blur-sm px-4 sm:px-5 py-2.5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)]">
          <Link href="/" className="flex items-center gap-0">
            <img
              src="/logo.png"
              width={44}
              alt="Providence Auto Logo"
              className="block"
            />

            <div className="flex flex-col justify-center">
              <span className="font-sans text-sm font-regular tracking-tight text-silver leading-none mb-0.5">
                Providence
              </span>
              <span className="font-sans text-sm font-regular tracking-tight text-silver leading-none">
                Auto
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={handleBeginInquiry}
            className="pa-chrome min-h-10 px-6 py-2 text-sm font-semibold rounded-full transition-feedback"
          >
            Begin Inquiry
          </button>
        </div>
      </div>
    </header>
  );
}
