import {
  Disclaimer,
  H2,
  InlineLink,
  KeyTakeaways,
  Lead,
  LI,
  P,
  Strong,
  UL,
} from "@/components/blog/prose";

// The duty was read through the UK Trade Tariff API on 30 November 2026 and
// again on 31 December 2026. Correction, 31 December 2026: a new electric car
// is commodity 8703 80 10 10; the page cited 8703 80 10 90 (same 10% rate).

export default function Body() {
  return (
    <>
      <Lead>
        Several Chinese brands, Jaecoo among them, sell new in the UK already,
        so importing one is a narrower decision than it is elsewhere: it makes
        sense for a model, grade or specification the UK doesn't offer. Here is
        what a Chinese electric car from Australia or New Zealand pays at a UK
        port, and what it needs before it can be registered.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            The UK charges <Strong>10% third-country duty</Strong> on
            battery-electric passenger cars, with{" "}
            <Strong>no preferential rate for China</Strong>.
          </>,
          <>
            The Trade Tariff showed{" "}
            <Strong>no China-specific extra duty</Strong> on electric cars,
            unlike the EU.
          </>,
          <>
            A car built for Australia has no GB type approval, so plan for{" "}
            <Strong>approval before registration</Strong>.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>
      <P>
        A Chinese electric car imported into the UK pays 10% customs duty and
        import VAT, and needs approval before it can be registered if it was
        built for another market. There was no additional UK duty on Chinese
        electric cars when the tariff was checked on 30 November 2026.
      </P>

      <H2 id="duty">The duty on a China-built car</H2>
      <P>
        The UK Trade Tariff classifies a new battery-electric passenger car
        under 8703 80 10 and sets its third-country duty at 10%, for every
        origin ("ERGA OMNES"). There is no preferential rate for China, so a
        Chinese EV pays the full 10% — whether it was bought in China, Australia
        or New Zealand, because duty follows where the car was made. Import VAT
        is charged on top.
      </P>
      <P>
        The European Union charges an extra countervailing duty on Chinese
        battery-electric cars; the UK, when checked, did not. That is the main
        difference between bringing one into Britain and into Ireland — see{" "}
        <InlineLink href="/blog/importing-a-chinese-electric-car-to-ireland">
          importing a Chinese electric car to Ireland
        </InlineLink>
        .
      </P>

      <H2 id="approval">Approval for a car built for Australia</H2>
      <P>
        An imported car generally needs approval before it can be registered in
        Great Britain. A Chinese EV built for Australia is built to Australian
        Design Rules, not to GB type approval, so expect it to need individual
        approval before the DVLA will register it. Our guide{" "}
        <InlineLink href="/blog/do-i-need-an-iva-test">
          do I need an IVA test?
        </InlineLink>{" "}
        explains the routes.
      </P>

      <H2 id="when">When it makes sense</H2>
      <UL>
        <LI>
          <Strong>A model or grade not sold in the UK</Strong>, such as a
          right-hand-drive specification only offered in Australia or New
          Zealand.
        </LI>
        <LI>
          <Strong>A specification you cannot get here</Strong>, where the duty,
          VAT and approval still leave the landed figure worthwhile.
        </LI>
      </UL>
      <P>
        Where it does, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        with the UK duty and VAT worked into the landed figure first.
      </P>

      <Disclaimer>
        The duty was read on the UK Trade Tariff (commodity 8703 80 10 10, new
        battery-electric cars) on 31 December 2026. Approval rules are set by
        the DVSA and DVLA; confirm the route for your exact car, and the import
        VAT on it, before you commit.
      </Disclaimer>
    </>
  );
}
