import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { getSriLankaTool, type SriLankaToolId } from "@/config/sri-lanka-tools";
import { AgeCalculator, LateFeeCalculator, LoanCalculator } from "./rule-tools";
import { RegimeComparison, TaxCalculator, TaxComparison } from "./tax-tools";

const WIDGETS: Record<SriLankaToolId, () => React.ReactNode> = {
  tax: TaxCalculator,
  compare: TaxComparison,
  regime: RegimeComparison,
  age: AgeCalculator,
  "late-fee": LateFeeCalculator,
  loan: LoanCalculator,
};

export function ToolWidget({ id }: { id: SriLankaToolId }) {
  const Widget = WIDGETS[id];
  return <Widget />;
}

/**
 * The same widget inside an article, with a link to its own page, where the
 * working and the full rate tables are.
 */
export function ToolEmbed({ id }: { id: SriLankaToolId }) {
  const tool = getSriLankaTool(id);
  return (
    <div className="my-10">
      <ToolWidget id={id} />
      <p className="mt-3 px-1 text-sm font-light text-zinc-500">
        Estimates on the rates checked on 1 January 2027.{" "}
        <Link
          href={tool.path}
          className="inline-flex items-center gap-1 font-medium text-sky-600 underline decoration-sky-600/30 underline-offset-2 transition hover:decoration-sky-600"
        >
          See the working on the {tool.name} page
          <ArrowRight size={13} aria-hidden />
        </Link>
      </p>
    </div>
  );
}
