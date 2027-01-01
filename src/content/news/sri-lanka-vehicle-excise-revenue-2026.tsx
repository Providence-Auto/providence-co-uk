import {
  Disclaimer,
  H2,
  InlineLink,
  Lead,
  P,
  Strong,
  Table,
} from "@/components/blog/prose";

export default function SriLankaVehicleExciseRevenue2026() {
  return (
    <>
      <Lead>
        Sri Lanka collected <Strong>Rs 411.1 billion</Strong> in excise duty on
        vehicles between January and October 2026, according to the Ministry of
        Finance. That is <Strong>Rs 61.6 billion</Strong>, or 18%, more than in
        the same ten months of 2025.
      </Lead>

      <H2 id="the-numbers">Vehicles are the largest part of Customs excise</H2>

      <Table
        head={["January to October", "2025", "2026"]}
        rows={[
          ["Excise duty on vehicles", "Rs 349.5 billion", "Rs 411.1 billion"],
          ["Change", "", "Up 18%"],
          ["Share of excise collected by Customs", "", "About 60%"],
        ]}
        caption={
          "Ministry of Finance figures, as reported by Ada Derana, Daily FT and Daily Mirror."
        }
      />

      <P>
        Excise is only one of the charges on a car. A 1,496cc hybrid at a CIF
        value of Rs 4.8 million pays Rs 5.86 million of excise under the 2027
        rates, out of a total of Rs 9.88 million.
      </P>

      <H2 id="the-slowdown">The ten months hide a weak finish</H2>

      <P>
        The total covers a strong first half. Spending on vehicle imports then
        fell every month from August, and November was 49.3% below the year
        before. The detail is in{" "}
        <InlineLink href="/latest-news/sri-lanka-vehicle-import-spending-november-2026">
          November’s import spending
        </InlineLink>
        . Fewer cars in late 2026 mean less excise in the months that follow.
      </P>

      <H2 id="why-it-matters">A tax this large is rarely cut in one step</H2>

      <P>
        Some buyers wait for a large tax cut. The government has just shown how
        it handles one: it ended the surcharge and raised excise at once,
        leaving a car’s total tax about 0.6% of CIF lower. See the two side by
        side in{" "}
        <InlineLink href="/sri-lanka-vehicle-tax-2026-vs-2027">
          the 2026 and 2027 comparison
        </InlineLink>
        .
      </P>

      <P>
        A smaller engine, or a newer electric car, will usually save more than
        waiting. The{" "}
        <InlineLink href="/sri-lanka-vehicle-import-tax-calculator">
          tax calculator
        </InlineLink>{" "}
        shows by how much, and{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>{" "}
        covers the rest.
      </P>

      <Disclaimer>
        Revenue figures are the ministry’s, as reported by the press. The hybrid
        example was calculated on 1 January 2027.
      </Disclaimer>
    </>
  );
}
