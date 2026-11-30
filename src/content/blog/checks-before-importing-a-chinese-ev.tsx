import {
  Disclaimer,
  H2,
  InlineLink,
  KeyTakeaways,
  Lead,
  LI,
  OL,
  P,
  Strong,
} from "@/components/blog/prose";

// Charging sockets from BYD Australia's Sealion 7 and Shark 6 brochures; the
// EU duty from Regulation (EU) 2024/2754; read 30 November 2026.

export default function Body() {
  return (
    <>
      <Lead>
        A Chinese electric car bought new in Australia or New Zealand is a
        current factory car in right-hand drive. What needs checking is how it
        will live in your country: whether it can be registered, charged,
        serviced and covered there, and what it pays on the way in.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            Check <Strong>approval and registration</Strong> first.
          </>,
          <>
            Match the <Strong>charging sockets</Strong> to your network.
          </>,
          <>
            Read the <Strong>warranty terms</Strong> for the market of sale.
          </>,
          <>
            Confirm the <Strong>duty on a China-built EV</Strong> where you
            live.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>
      <P>
        Before importing a Chinese EV, check that your country will register it,
        that its charging sockets match your chargers, how the warranty applies
        outside the country of sale, who can service it locally, and the duty
        your country charges a China-built electric car.
      </P>

      <H2 id="checklist">The six checks</H2>
      <OL>
        <LI>
          <Strong>Registration and approval.</Strong> A car built for Australia
          is built to Australian rules. Find out what your country needs before
          it will register it.
        </LI>
        <LI>
          <Strong>Charging sockets.</Strong> BYD Australia lists a CCS2 socket
          for DC charging and Type 2 for AC on the Sealion 7 and Shark 6. Check
          the exact car's sockets against your home charger and public network.
        </LI>
        <LI>
          <Strong>The warranty.</Strong> A manufacturer's warranty is written
          for the market the car was sold in. Read the terms, and ask the
          brand's distributor in your country whether it will honour them.
        </LI>
        <LI>
          <Strong>Servicing and parts.</Strong> Ask whether the brand has a
          dealer or service partner where you live, and whether it will work on
          a car it did not sell.
        </LI>
        <LI>
          <Strong>Connected services.</Strong> Apps, maps and over-the-air
          updates are set up by market. Ask whether they will work in your
          country.
        </LI>
        <LI>
          <Strong>The duty on a China-built EV.</Strong> Your country's rate for
          a China-built electric car applies. In the EU, Ireland included, that
          adds a countervailing duty of 17.0% to 35.3% by maker (Regulation (EU)
          2024/2754).
        </LI>
      </OL>

      <H2 id="after">After it lands</H2>
      <P>
        The import entry, duty, VAT or GST and registration are made in your
        name. Keep the export documents, the bill of lading and the build and
        battery details together: the customs entry and the registration both
        need them. Our{" "}
        <InlineLink href="/blog/how-to-import-a-chinese-rhd-car">
          guide to importing a Chinese RHD car
        </InlineLink>{" "}
        sets out the order of the steps. When the checks are done, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import a Chinese RHD car
        </InlineLink>{" "}
        with the landed figure agreed before you commit.
      </P>

      <Disclaimer>
        Charging sockets from BYD Australia's brochures and the EU duty from
        Regulation (EU) 2024/2754, read 30 November 2026. Warranty, servicing
        and connected-service terms are set by each manufacturer and its
        distributors; confirm them for your exact car.
      </Disclaimer>
    </>
  );
}
