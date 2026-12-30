import {
  Disclaimer,
  H2,
  InlineLink,
  KeyTakeaways,
  Lead,
  P,
  Strong,
  Table,
} from "@/components/blog/prose";

// Figures from BYD Australia, Chery Australia and Omoda Jaecoo New Zealand,
// read 30 November 2026; the EU rule from Regulation (EU) 2024/2754.

export default function Body() {
  return (
    <>
      <Lead>
        Chinese makers have put plug-in hybrids at the centre of their
        right-hand-drive ranges: a turbo petrol engine, one or more electric
        motors and a battery big enough for most daily driving on electricity.
        Here are five sold new in Australia or New Zealand, with the figures
        each maker publishes.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            Jaecoo NZ quotes up to <Strong>169 km</Strong> of electric range
            (NEDC) for the seven-seat J8 SHS.
          </>,
          <>
            Electric ranges are quoted on <Strong>different test cycles</Strong>{" "}
            — compare NEDC with NEDC.
          </>,
          <>
            A plug-in hybrid is <Strong>outside the EU's extra duty</Strong> on
            Chinese battery-electric cars.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>
      <P>
        The Chinese plug-in hybrids you can import in right-hand drive include
        the BYD Shark 6 and Sealion 6, the Jaecoo J7 SHS and J8 SHS, and the
        Chery Tiggo 7 Super Hybrid, all sold new in Australia or New Zealand.
      </P>

      <H2 id="models">The models, side by side</H2>
      <Table
        head={[
          "Model",
          "Body",
          "Output",
          "Battery",
          "Electric range",
          "Market",
        ]}
        rows={[
          [
            "BYD Shark 6",
            "Dual-cab ute, AWD",
            "321–350 kW combined",
            "29.6 kWh",
            "100 km NEDC (1.5L)",
            "Australia",
          ],
          [
            "BYD Sealion 6",
            "SUV, FWD or AWD",
            "160–253 kW combined",
            "18.3 / 26.6 kWh",
            "Up to 140 km NEDC",
            "Australia",
          ],
          [
            "Jaecoo J7 SHS",
            "SUV, 2WD or AWD",
            "150 kW motor (+113 kW rear on AWD)",
            "18.4 kWh",
            "100 km NEDC (2WD), 80 km (AWD)",
            "New Zealand",
          ],
          [
            "Jaecoo J8 SHS",
            "Seven-seat SUV, AWD",
            "315 kW combined",
            "34 kWh",
            "Up to 169 km NEDC",
            "New Zealand",
          ],
          [
            "Chery Tiggo 7 Super Hybrid",
            "SUV",
            "150 kW motor",
            "18.4 kWh",
            "93 km NEDC",
            "Australia",
          ],
        ]}
        caption="Each maker's Australian or New Zealand site or brochure, read 30 November 2026; the two Jaecoos re-read 31 December 2026."
      />

      <H2 id="cycles">NEDC, WLTP and what the range means</H2>
      <P>
        Electric range is measured in a laboratory on a named test cycle. The
        figures above are NEDC, the older cycle, which tends to give higher
        numbers than WLTP for the same car. Compare one NEDC figure with
        another, and treat both as a comparison between cars rather than a
        promise of distance on the road.
      </P>

      <H2 id="duty">Why a hybrid can pay less duty than an EV</H2>
      <P>
        In the European Union — Ireland included — the countervailing duty on
        Chinese cars covers vehicles "propelled solely by one or more electric
        motors" (Regulation (EU) 2024/2754). A plug-in hybrid has an engine as
        well, so it pays the normal customs duty, VAT and VRT, without the extra
        17.0%–35.3%. Elsewhere, ask how your country taxes a plug-in hybrid
        against a petrol car or an EV; many treat them differently. To compare
        two of these head to head, see{" "}
        <InlineLink href="/blog/jaecoo-j7-shs-vs-byd-sealion-6">
          Jaecoo J7 SHS vs BYD Sealion 6
        </InlineLink>
        ; to bring one in, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        with the landed figure agreed first.
      </P>

      <Disclaimer>
        Figures from BYD Australia, Chery Australia and Omoda Jaecoo New
        Zealand, and the EU rule from Regulation (EU) 2024/2754, read 30
        November 2026. Ranges are laboratory figures. Confirm your own country's
        duty on a plug-in hybrid before you commit.
      </Disclaimer>
    </>
  );
}
