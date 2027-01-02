import { Home } from "lucide-react";
import Link from "next/link";
import MinimalHeader from "@/components/MinimalHeader";
import { heroPrimary } from "@/components/PageHero";

/** Any address that does not exist. Same words as the framework's own page. */
export default function NotFound() {
  return (
    <main className="min-h-screen bg-white font-sans text-black">
      <MinimalHeader />
      <div className="mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center px-6 pt-24 text-center">
        <p className="text-7xl font-bold tracking-tighter text-sapphire tabular-nums md:text-8xl">
          404
        </p>
        <h1 className="mt-4 mb-8 text-2xl font-bold tracking-tight text-balance md:text-3xl">
          This page could not be found.
        </h1>
        <Link href="/" className={heroPrimary}>
          <Home size={17} aria-hidden />
          Go home
        </Link>
      </div>
    </main>
  );
}
