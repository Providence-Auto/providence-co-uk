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

export default function SriLankaUsedCarsFromJapanShare() {
  return (
    <>
      <Lead>
        About <Strong>98%</Strong> of the used cars registered in Sri Lanka in{" "}
        <Strong>November 2026</Strong> came from Japan, according to JB
        Securities. Used cars were 83% of all cars registered that month. In
        practice, the Sri Lankan car market is a market for nearly new Japanese
        cars.
      </Lead>

      <H2 id="the-brands">Small cars lead by a distance</H2>

      <Table
        head={["Used cars registered, November 2026", "Number"]}
        rows={[
          ["Suzuki", "818"],
          ["Toyota", "514"],
          ["Daihatsu", "350"],
          ["Nissan", "219"],
          ["All used cars", "1,978"],
        ]}
        caption={
          "JB Securities, as reported by Daily Mirror. SUVs are counted separately."
        }
      />

      <P>
        The order follows the tax. Cars of up to 1,000cc pay the lowest fixed
        excise, and Suzuki and Daihatsu specialise in them.
      </P>

      <H2 id="the-age">Three years is the limit that shapes the choice</H2>

      <P>
        A used car has to be three years old or less on the date of its bill of
        lading. Japan supplies many cars of that age. Check any car with the{" "}
        <InlineLink href="/sri-lanka-vehicle-age-limit-calculator">
          age limit calculator
        </InlineLink>
        , using the month it was built.
      </P>

      <H2 id="the-alternatives">The other 2% may grow</H2>

      <P>
        <InlineLink href="/latest-news/sri-lanka-vehicle-inspection-agencies-2027">
          Five more inspection agencies
        </InlineLink>{" "}
        were approved from 1 January 2027, and between them they cover the
        United Kingdom, Thailand, India, Australia, New Zealand and the UAE.
        That removes one obstacle for cars from those countries. Whether buyers
        use it will depend on price.
      </P>

      <UL>
        <CheckLI>Compare landed costs and not purchase prices.</CheckLI>
        <CheckLI>
          Ask for a battery test on any hybrid, wherever it comes from.
        </CheckLI>
        <CheckLI>
          Check that parts for that exact version are available locally.
        </CheckLI>
      </UL>

      <P>
        For a shortlist, read{" "}
        <InlineLink href="/blog/best-cars-to-import-to-sri-lanka">
          the best cars to import to Sri Lanka
        </InlineLink>
        . For the process, read{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        The share is JB Securities’ figure for one month. It covers cars, and
        the share for other vehicles may differ.
      </Disclaimer>
    </>
  );
}
