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

export default function SriLankaLorryExciseDuty2027() {
  return (
    <>
      <Lead>
        Sri Lanka’s <Strong>1 January 2027</Strong> excise order adds 10% to
        goods vehicles as well as cars, but only up to{" "}
        <Strong>five tonnes</Strong> gross weight. Diesel and petrol lorries
        above that are not in the schedule. Importers have warned of price rises
        of Rs 700,000 to Rs 800,000 on lorries.
      </Lead>

      <H2 id="the-rates">What small goods vehicles now pay</H2>

      <Table
        head={[
          "Goods vehicle up to 5 tonnes, no more than 4 years old",
          "Excise duty",
        ]}
        rows={[
          ["Separate cabin, load under 2,000kg", "Rs 724,350 and 10%"],
          ["Separate cabin, load of 2,000kg or more", "Rs 1,207,250 and 10%"],
          ["Some other body types", "Rs 5,432,650 and 10%"],
          [
            "Electric goods vehicle, by power",
            "Rs 18,100 to Rs 96,600 per kW and 10%",
          ],
        ]}
        caption={
          "Selected lines from Gazette Extraordinary 2521/43. Electric rates are for vehicles of up to five years. Check the full tariff code before relying on a line."
        }
      />

      <P>
        The body type matters more than the 10%. A vehicle that Customs puts in
        the “other” line pays over four times as much as a small truck.
      </P>

      <H2 id="the-claim">The warning does not fit the heaviest lorries</H2>

      <P>
        The Vehicle Importers’ Association of Lanka said the tax on lorries had
        increased by 10%, and linked it to the price rise. For a small truck, we
        can see where an increase comes from. For a lorry over five tonnes we
        could not find one in the gazette. We have not seen the association’s
        working.
      </P>

      <H2 id="what-to-do">Settle the tariff code first</H2>

      <UL>
        <CheckLI>
          Get the eight-digit tariff code from your clearing agent in writing.
        </CheckLI>
        <CheckLI>
          Confirm the gross weight, the load and the cabin layout on the
          specification sheet.
        </CheckLI>
        <CheckLI>
          Check the age. These vehicles have{" "}
          <InlineLink href="/sri-lanka-vehicle-age-limit-calculator">
            four years to the bill of lading date
          </InlineLink>
          , not three.
        </CheckLI>
      </UL>

      <P>
        A buyer can borrow up to 60% on a commercial vehicle, against 40% on a
        car. The{" "}
        <InlineLink href="/sri-lanka-vehicle-loan-calculator">
          loan calculator
        </InlineLink>{" "}
        shows both. Trade rules are in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules-for-dealers">
          the dealer guide
        </InlineLink>
        , and the whole picture is in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        Rates were read from the gazette on 1 January 2027. Classification
        decides which line applies. Confirm it with Sri Lanka Customs before you
        commit money.
      </Disclaimer>
    </>
  );
}
