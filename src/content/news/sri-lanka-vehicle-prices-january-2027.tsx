import {
  Disclaimer,
  H2,
  InlineLink,
  Lead,
  P,
  Strong,
  Table,
} from "@/components/blog/prose";

export default function SriLankaVehiclePricesJanuary2027() {
  return (
    <>
      <Lead>
        Two groups of Sri Lankan importers gave opposite answers this week on
        what the <Strong>1 January 2027</Strong> tax change does to car prices.
        On our calculation, the change itself is worth about{" "}
        <Strong>Rs 29,000</Strong> on a Rs 4.8 million hybrid. That is too small
        to support either forecast by itself.
      </Lead>

      <H2 id="the-claims">What each side said</H2>

      <Table
        head={["Who", "What they expect"]}
        rows={[
          [
            "Indika Sampath Merinchige, Vehicle Importers’ Association of Lanka",
            "Burden largely unchanged. Small cars could rise Rs 200,000 to 300,000 and larger ones Rs 500,000 or more as demand recovers",
          ],
          [
            "The same association, in a second report",
            "A Vezel up Rs 150,000 to 200,000, and lorries up Rs 700,000 to 800,000",
          ],
          [
            "Ali Global Lanka",
            "A Yaris or Roomy about Rs 200,000 cheaper, and a Vezel about Rs 400,000 cheaper",
          ],
        ]}
        caption={
          "Reported by Newswire, Asian Mirror and Ada Derana on 31 December 2026 and 1 January 2027."
        }
      />

      <H2 id="the-tax">What the arithmetic supports</H2>

      <P>
        The surcharge that ended was worth 15% of the CIF value. The excise that
        was added is worth about 14.5%. A hybrid at Rs 4.8 million therefore
        pays <Strong>Rs 28,920 less</Strong> than in December. A Rs 400,000 cut
        does not come from this, and neither does a Rs 200,000 rise.
      </P>

      <P>
        Check any model with the{" "}
        <InlineLink href="/sri-lanka-vehicle-tax-2026-vs-2027">
          2026 and 2027 tax comparison
        </InlineLink>
        .
      </P>

      <H2 id="what-else">The rupee moves the price more than this gazette</H2>

      <P>
        The rupee ended 2026 at about 334 to the US dollar, against about 309.50
        a year earlier. Customs also converts each car at its own weekly rate. A
        5% move in the yen adds roughly Rs 442,000 to the landed cost of a
        hybrid valued at 2.4 million yen, as we set out in{" "}
        <InlineLink href="/latest-news/sri-lanka-customs-exchange-rate-vehicles">
          how the Customs exchange rate moves the tax
        </InlineLink>
        .
      </P>

      <P>
        A buyer comparing quotes should ask for the CIF value, the exchange rate
        and the tax as separate lines. The rules behind each are in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        The price forecasts belong to the importers quoted and are not ours. Our
        tax figures were calculated on 1 January 2027 and are not a quote.
      </Disclaimer>
    </>
  );
}
