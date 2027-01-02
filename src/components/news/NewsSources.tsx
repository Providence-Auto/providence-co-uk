import { ExternalLink } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { NewsSource } from "@/config/news";

// Outbound citation list rendered at the foot of every news article. News
// content makes factual claims about third parties, so the sources behind them
// are shown rather than left implicit.
export default function NewsSources({ sources }: { sources: NewsSource[] }) {
  if (sources.length === 0) return null;

  return (
    <Reveal
      y={20}
      duration={0.6}
      className="mt-14 rounded-[1.75rem] border border-black/8 bg-zinc-50 p-7 md:p-8"
    >
      <p className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-500 mb-5">
        Sources
      </p>
      <ul className="space-y-3">
        {sources.map((source) => (
          <li key={source.href} className="flex gap-3">
            <ExternalLink
              size={14}
              className="mt-1.5 shrink-0 text-zinc-500"
              aria-hidden="true"
            />
            <span className="text-base leading-relaxed text-zinc-600">
              <a
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-sapphire underline decoration-sapphire/30 hover:decoration-sapphire underline-offset-2 transition"
              >
                {source.label}
              </a>
              <span className="text-zinc-500"> &mdash; {source.publisher}</span>
            </span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
