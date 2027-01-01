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

export default function SriLankaElectricCarRegistrationsShare() {
  return (
    <>
      <Lead>
        Electric models made up <Strong>76%</Strong> of the brand-new cars
        registered in Sri Lanka in <Strong>November 2026</Strong>, up from 66%
        in October, according to HNB Stockbrokers. The number of electric cars
        actually fell. Petrol and hybrid cars fell much faster.
      </Lead>

      <H2 id="the-share">The share rose while sales fell</H2>

      <Table
        head={["Brand-new cars, November against October", "Change"]}
        rows={[
          ["Electric", "Down 7.1%"],
          ["With an engine", "Down 42.9%"],
          ["All brand-new cars", "Down 19.9%, to 411"],
        ]}
        caption={
          "HNB Stockbrokers, as reported by Daily FT on 17 December 2026."
        }
      />

      <P>
        This is a small market. At 76%, it comes to roughly 310 electric cars in
        a month. Used imports outnumbered all brand-new cars by more than four
        to one.
      </P>

      <H2 id="the-tax">Motor power decides the tax</H2>

      <P>
        A small electric car is one of the cheapest new cars to bring in,
        because excise follows the motor and not the price. Up to 50kW, the
        fixed excise is at most Rs 905,000 in the car’s first year. It{" "}
        <InlineLink href="/latest-news/sri-lanka-electric-car-excise-duty-age">
          rises sharply after the first birthday
        </InlineLink>
        , which is one reason most are imported new.
      </P>

      <P>
        Compare an electric car with a hybrid in the{" "}
        <InlineLink href="/sri-lanka-vehicle-tax-comparison">
          vehicle tax comparison
        </InlineLink>
        .
      </P>

      <H2 id="before-you-buy">Three checks before choosing one</H2>

      <UL>
        <CheckLI>
          <Strong>Motor power.</Strong> A few kilowatts over a band moves the
          whole car to a higher rate.
        </CheckLI>
        <CheckLI>
          <Strong>Charging.</Strong> Work out where you will charge it, and how
          long that takes at home.
        </CheckLI>
        <CheckLI>
          <Strong>Support.</Strong> Ask who holds parts and honours the battery
          warranty in Sri Lanka.
        </CheckLI>
      </UL>

      <P>
        There is more in{" "}
        <InlineLink href="/blog/importing-hybrids-and-evs-to-sri-lanka">
          importing hybrids and EVs to Sri Lanka
        </InlineLink>
        . The import rules are in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        Registration figures are HNB Stockbrokers’ own count, as reported by the
        press. Prices are as reported in December 2026.
      </Disclaimer>
    </>
  );
}
