import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import GradientMesh from "@/components/GradientMesh";

/** The account pages' field and button, the same as on the sign-in page. */
export const authFieldClass =
  "h-13 rounded-xl border-black/15 bg-white px-4 text-base text-black shadow-none transition-[border-color,box-shadow] placeholder:text-zinc-500 hover:border-black/35 focus-visible:border-sapphire focus-visible:ring-4 focus-visible:ring-sapphire/15 md:text-base";
export const authButtonClass =
  "pa-gloss flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-full font-semibold transition-feedback disabled:cursor-default disabled:opacity-70";

/** One card on the site's light background, for every account page. */
export function AuthLayout({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle?: React.ReactNode;
}) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-4 py-24 font-sans text-black">
      <GradientMesh />
      <Link
        href="/"
        className="absolute top-8 left-8 z-20 flex items-center gap-2 font-medium text-zinc-600 transition-colors hover:text-black"
      >
        <ArrowLeft size={18} />
        <span>Back to Home</span>
      </Link>
      <div className="relative z-10 w-full max-w-[440px] rounded-[2rem] border border-black/8 bg-white p-8 shadow-[0_24px_50px_-28px_rgba(0,0,0,0.28)] sm:p-10">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          {subtitle && (
            <p className="mt-2 text-sm text-balance text-zinc-600">
              {subtitle}
            </p>
          )}
        </div>
        {children}
      </div>
    </main>
  );
}
