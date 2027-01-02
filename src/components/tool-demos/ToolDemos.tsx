import { Reveal } from "@/components/Reveal";
import {
  DocumentPackDemo,
  InspectionDemo,
  LandedQuoteDemo,
  TrackingDemo,
} from "@/components/tool-demos/demos";
import {
  BIKE_LANDED_QUOTE,
  bikeToolDemoData,
  DOCUMENTS_STAMP,
  INSPECTION_STAMP,
  LANDED_QUOTE,
  TOOL_DEMO_TITLES,
  TOOL_DEMOS_HEADING,
  type ToolDemoKind,
  toolDemoData,
} from "@/config/tool-demos";

/**
 * "Anyone can promise. We show." — the tools section (landing-page-playbook.md
 * P3). A server component on purpose: it resolves the country registry here
 * and hands the client demos plain strings, so a page that shows it does not
 * ship every country's copy to the browser. Client pages take it as a prop.
 */
export default function ToolDemos({
  cards,
  source,
  background = "bg-[#FAFAFA]",
  vehicle = "car",
  wide = false,
}: {
  /** Which demos, in order. A motorcycle page never shows the inspection. */
  cards: ToolDemoKind[];
  /** A country page slug, for that country's documents and local check. */
  source?: string;
  /** The section's background, for a page whose neighbouring section is already grey. */
  background?: string;
  /**
   * "motorcycle" swaps in the bike quote and the rail without the inspection
   * pip, and drops any inspection card: no inspection standard is published
   * for a motorcycle (`business-context.md` §1).
   */
  vehicle?: "car" | "motorcycle";
  /**
   * The home page's wider column, with the heading on its left edge. From `lg`
   * it is also compact, so the heading and all three cards fit in one screen.
   */
  wide?: boolean;
}) {
  const isBike = vehicle === "motorcycle";
  const data = toolDemoData(source);
  const bikeData = isBike ? bikeToolDemoData() : null;
  const shown = isBike ? cards.filter((kind) => kind !== "inspection") : cards;

  const demo = (kind: ToolDemoKind) => {
    switch (kind) {
      case "inspection":
        return (
          <InspectionDemo {...data.inspection} stampLabel={INSPECTION_STAMP} />
        );
      case "landed":
        return (
          <LandedQuoteDemo quote={isBike ? BIKE_LANDED_QUOTE : LANDED_QUOTE} />
        );
      case "documents":
        return (
          <DocumentPackDemo
            documents={bikeData?.documents ?? data.documents}
            stampLabel={DOCUMENTS_STAMP}
          />
        );
      case "tracking":
        return <TrackingDemo stages={bikeData?.stages ?? data.stages} />;
    }
  };

  return (
    <section
      data-compact
      className={`relative z-10 border-y border-black/5 ${background} ${wide ? "px-5 py-24 sm:px-6 md:py-32 lg:py-24" : "px-6 py-16 md:py-20"}`}
    >
      <div
        className={`mx-auto ${wide ? "max-w-[77rem]" : shown.length === 4 ? "max-w-[88rem]" : "max-w-7xl"}`}
      >
        <Reveal
          y={30}
          duration={0.7}
          className={`${wide ? "mb-12 max-w-3xl md:mb-16 lg:mb-7 lg:max-w-none" : "mb-10 max-w-3xl mx-auto text-center lg:mb-8"}`}
        >
          {/* One sentence per line, so the break never splits the first. The
              home page has room for both on one line. */}
          <h2
            className={`font-bold tracking-tighter ${wide ? "text-4xl md:text-6xl" : "text-3xl md:text-5xl"}`}
          >
            <span className={`block text-zinc-500 ${wide ? "lg:inline" : ""}`}>
              {TOOL_DEMOS_HEADING.lead}
            </span>{" "}
            <span className={`block text-black ${wide ? "lg:inline" : ""}`}>
              {TOOL_DEMOS_HEADING.rest}
            </span>
          </h2>
        </Reveal>

        {/* The home page sets the three cards to one height, with the stamp at
            the foot of each; the landing pages do the same, four across. */}
        <div
          className={`grid grid-cols-1 gap-5 ${
            shown.length % 3 === 0
              ? "lg:grid-cols-3"
              : shown.length === 4
                ? "md:grid-cols-2 xl:grid-cols-4"
                : "md:grid-cols-2"
          }`}
        >
          {shown.map((kind, index) => (
            <Reveal
              key={kind}
              y={24}
              delay={index * 0.08}
              duration={0.6}
              className="flex flex-col rounded-[2rem] border border-black/5 bg-white p-6 shadow-[0_20px_40px_rgba(0,0,0,0.03)] md:p-8 lg:in-data-compact:p-5"
            >
              <h3 className="mb-6 text-xl font-bold tracking-tight text-balance text-black lg:in-data-compact:mb-3">
                {TOOL_DEMO_TITLES[kind]}
              </h3>
              <div className="grid flex-1">{demo(kind)}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
