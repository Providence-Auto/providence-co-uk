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

// J7 SHS figures from Omoda Jaecoo New Zealand; Sealion 6 figures from BYD
// Australia's brochure (version 02.02) and model page; read 30 November 2026.

export default function Body() {
  return (
    <>
      <Lead>
        The Jaecoo J7 SHS and the BYD Sealion 6 are two of the plug-in hybrid
        SUVs Chinese makers sell in right-hand drive, one in New Zealand and one
        in Australia. Both pair a 1.5-litre petrol engine with electric drive;
        both offer an all-wheel-drive version. Here they are on the figures
        their makers publish.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            Longer electric range on paper: the <Strong>Sealion 6</Strong>, up
            to 140 km NEDC against the J7 SHS's 100 km.
          </>,
          <>
            Both offer <Strong>all-wheel drive</Strong> with a second, rear
            motor.
          </>,
          <>
            Both are plug-in hybrids, so neither pays the{" "}
            <Strong>EU's extra duty</Strong> on Chinese battery-electric cars.
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict in one line</H2>
      <P>
        On the makers' figures, the Sealion 6 goes further on electricity and
        offers more power in its all-wheel-drive form; the J7 SHS comes with the
        head-up display, Sony audio and panoramic roof on both of its New
        Zealand grades.
      </P>

      <H2 id="table">Side by side</H2>
      <Table
        head={["", "Jaecoo J7 SHS (New Zealand)", "BYD Sealion 6 (Australia)"]}
        rows={[
          [
            "Grades",
            "EX+ 2WD, EX+ AWD",
            "Essential, Dynamic Extended, Premium Extended",
          ],
          [
            "Engine",
            "1.5L turbo petrol",
            "1.5L (Essential, Dynamic) or 1.5L turbo (Premium)",
          ],
          [
            "Electric drive",
            "150 kW front motor; AWD adds a 113 kW rear motor",
            "Front motor; Premium adds a rear motor",
          ],
          [
            "Combined output",
            "Not stated by Jaecoo NZ",
            "160 kW (FWD), 253 kW (Premium Extended)",
          ],
          [
            "Electric range",
            "100 km NEDC (2WD), 80 km (AWD)",
            "92 km, 140 km, 128 km NEDC by grade",
          ],
          [
            "Consumption",
            "1.3 L/100 km (2WD), 1.9 (AWD), NEDC",
            "0.8–1.1 L/100 km, ADR 81/02",
          ],
          [
            "Screens",
            "14.8-inch touch screen, 10.25-inch cluster",
            "12.8- or 15.6-inch rotating screen, 12.3-inch cluster",
          ],
        ]}
        caption="Omoda Jaecoo NZ; BYD Australia. Read 30 November 2026."
      />

      <H2 id="range">Electric range</H2>
      <P>
        Both makers quote electric range on the NEDC cycle, so the figures
        compare directly: up to 140 km for the Sealion 6 Dynamic Extended on its
        26.6 kWh battery, 100 km for the J7 SHS EX+ 2WD. As laboratory figures,
        they rank the two cars rather than predict a day's driving.
      </P>

      <H2 id="awd">All-wheel drive</H2>
      <P>
        The J7 SHS EX+ AWD adds a 113 kW, 210 Nm rear motor to the 150 kW, 310
        Nm front one. The Sealion 6 Premium Extended pairs a 1.5-litre turbo
        with front and rear motors for 253 kW combined, and reaches 100 km/h in
        5.5 seconds; it also adds Mud and Sand terrain modes to Snow.
      </P>

      <H2 id="source">Where each one comes from</H2>
      <P>
        The J7 SHS here is New Zealand's specification and the Sealion 6
        Australia's, and each is exported new from that market. For the other
        plug-in hybrids on the same route, see{" "}
        <InlineLink href="/blog/chinese-plug-in-hybrids-in-right-hand-drive">
          Chinese plug-in hybrids in right-hand drive
        </InlineLink>
        ; to bring either one in, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        with the landed figure agreed first.
      </P>

      <Disclaimer>
        Figures from Omoda Jaecoo New Zealand and BYD Australia, read 30
        November 2026. Specifications change by model year; confirm the exact
        car's before you commit.
      </Disclaimer>
    </>
  );
}
