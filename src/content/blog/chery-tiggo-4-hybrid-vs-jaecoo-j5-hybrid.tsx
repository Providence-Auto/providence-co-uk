import {
  Disclaimer,
  H2,
  InlineLink,
  KeyTakeaways,
  Lead,
  LI,
  P,
  Strong,
  Table,
  UL,
} from "@/components/blog/prose";

// Chery Tiggo 4: the maker's right-hand-drive model page, read 30 November
// 2026. Jaecoo J5 Hybrid: the maker's right-hand-drive model page and
// specification sheet, read 22 December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        If you want lower fuel bills but have nowhere to plug in a car, a full
        hybrid does the job without a cable. The Chery Tiggo 4 Hybrid and the
        Jaecoo J5 Hybrid are two small SUVs that do it, 50 mm apart in length.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Fuel use:</Strong> 5.3 L/100 km for the Jaecoo, 5.4 L/100 km
            for the Chery.
          </>,
          <>
            <Strong>Size:</Strong> 4,380 mm for the Jaecoo, 4,330 mm for the
            Chery.
          </>,
          <>
            <Strong>Charging:</Strong> neither needs it.
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict</H2>

      <P>
        Choose the Jaecoo J5 Hybrid if performance matters: its maker publishes
        165 kW of combined output and 7.9 seconds to 100 km/h. Choose the Chery
        Tiggo 4 Hybrid if you want the smaller car and a choice between two trim
        levels. On fuel and boot space there is almost nothing between them.
      </P>

      <H2 id="table">Side by side</H2>

      <Table
        head={["", "Chery Tiggo 4 Hybrid", "Jaecoo J5 Hybrid"]}
        rows={[
          [
            "Engine",
            "1.5-litre petrol",
            "1.5-litre turbo petrol, 105 kW / 215 Nm",
          ],
          ["Combined output", "Not found", "165 kW / 295 Nm"],
          [
            "Gearbox",
            "One-speed hybrid transmission",
            "Dedicated hybrid transmission",
          ],
          ["Fuel use, combined", "5.4 L/100 km", "5.3 L/100 km"],
          ["0–100 km/h", "Not found", "7.9 s"],
          ["Length", "4,330 mm", "4,380 mm"],
          ["Wheelbase", "2,604 mm", "2,620 mm"],
          ["Boot", "Up to 470 litres", "480 litres; 1,180 litres seats down"],
          ["Versions", "Hybrid Urban, Hybrid Ultimate", "One"],
        ]}
        caption={
          'Makers\' right-hand-drive figures, read on 30 November and 22 December 2026. "Not found" means the pages we read do not state it.'
        }
      />

      <H2 id="power">Why we do not print one power figure for the Chery</H2>

      <P>
        Chery's page lists 71 kW for the hybrid, which is the petrol engine by
        itself. The electric motor adds to that, and the page does not give a
        combined total. Setting 71 kW beside the Jaecoo's 165 kW would compare
        an engine with a whole system, so ask for the combined output before you
        judge.
      </P>

      <H2 id="who">Which one suits you</H2>

      <UL>
        <LI>
          <Strong>The quicker car:</Strong> Jaecoo J5 Hybrid.
        </LI>
        <LI>
          <Strong>Tight streets and parking:</Strong> Chery Tiggo 4 Hybrid, by
          50 mm.
        </LI>
        <LI>
          <Strong>You can charge at home:</Strong> look at a{" "}
          <InlineLink href="/blog/chinese-plug-in-hybrids-in-right-hand-drive">
            plug-in hybrid
          </InlineLink>{" "}
          instead.
        </LI>
      </UL>

      <P>
        You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        from either brand with the grade, the colour and the landed figure
        settled before anything is committed.
      </P>

      <Disclaimer>
        Figures are the makers' own, from Chery's right-hand-drive model page,
        read on 30 November 2026, and Jaecoo's model page and specification
        sheet, read on 22 December 2026. Specifications differ by market.
        Confirm the exact car before you commit.
      </Disclaimer>
    </>
  );
}
