import {
  CheckLI,
  Disclaimer,
  H2,
  InlineLink,
  Lead,
  P,
  Strong,
  Table,
  UL,
} from "@/components/blog/prose";

export default function SriLankaNumberPlateBacklog() {
  return (
    <>
      <Lead>
        Sri Lanka had <Strong>958,651</Strong> vehicle number plates still to
        issue, a parliamentary committee heard in <Strong>October 2026</Strong>.
        They belong to applications made between 1 January 2025 and 9 March
        2026. Vehicles registered after that are in a separate and much faster
        queue.
      </Lead>

      <H2 id="two-queues">Your registration date decides the queue</H2>

      <Table
        head={["Applied or registered", "What officials said"]}
        rows={[
          ["1 January 2025 to 9 March 2026", "In the backlog of 958,651"],
          ["After 10 March 2026", "Plates within 14 days"],
        ]}
        caption={
          "As told to two parliamentary committees and reported by Newswire, LNW and The Island."
        }
      />

      <P>
        A car that clears Customs this month should be in the second group. The
        Commissioner General said the older plates could be finished in seven to
        eight months, if the present contractor is given the work.
      </P>

      <H2 id="the-probe">Parliament asked for an explanation</H2>

      <P>
        A sectoral oversight committee told officials to investigate and report
        within 45 days. It asked when the delays began, what caused them, and
        how the contracts were awarded. We have not found the finished report.
      </P>

      <P>
        The 2027 Budget put Rs 700 million towards digital registration. We
        cover that in{" "}
        <InlineLink href="/latest-news/sri-lanka-budget-2027-vehicles">
          what Budget 2027 did for vehicles
        </InlineLink>
        .
      </P>

      <H2 id="for-importers">Registration is the deadline that costs money</H2>

      <P>
        Do not confuse the two waits. A late plate is an inconvenience. A late
        registration costs 3% of the CIF value a month.
      </P>

      <UL>
        <CheckLI>Register first, and keep the dated receipt.</CheckLI>
        <CheckLI>
          Check your own deadline with the{" "}
          <InlineLink href="/sri-lanka-vehicle-registration-late-fee-calculator">
            late fee calculator
          </InlineLink>
          .
        </CheckLI>
        <CheckLI>
          If you are buying a car that is already registered, ask whether its
          plates have been issued.
        </CheckLI>
      </UL>

      <P>
        The papers to bring are in{" "}
        <InlineLink href="/blog/sri-lanka-car-import-documents-explained">
          Sri Lanka car import documents
        </InlineLink>
        . The rest is in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        The counts were given in October 2026 and will have changed since.
        Confirm the position with the Department of Motor Traffic.
      </Disclaimer>
    </>
  );
}
