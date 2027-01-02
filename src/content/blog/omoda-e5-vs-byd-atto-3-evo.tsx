import {
  Disclaimer,
  H2,
  InlineLink,
  KeyTakeaways,
  LI,
  Lead,
  P,
  Strong,
  Table,
  UL,
} from "@/components/blog/prose";

// Omoda's right-hand-drive E5 page and specification sheet, and BYD's
// right-hand-drive Atto 3 EVO page, read 31 December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        The Omoda E5 and the BYD Atto 3 EVO Dynamic look like twins on paper:
        similar batteries, the same power, the same driven wheels. Then BYD's
        Premium version arrives and changes the comparison completely.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Closest match:</Strong> Omoda E5 and Atto 3 EVO Dynamic, 10
            km apart on range.
          </>,
          <>
            <Strong>Longest range:</Strong> Atto 3 EVO Premium, up to 510 km
            WLTP.
          </>,
          <>
            <Strong>More boot space:</Strong> BYD, in both versions.
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict</H2>

      <P>
        Choose the Omoda E5 EX over the Atto 3 EVO Dynamic if you want a heat
        pump and a long equipment list. Choose the Dynamic if boot space matters
        more. If long trips are part of your week, choose the Atto 3 EVO
        Premium, which has the bigger battery and much quicker charging.
      </P>

      <H2 id="table">Side by side</H2>

      <Table
        head={["", "Omoda E5", "Atto 3 EVO Dynamic", "Atto 3 EVO Premium"]}
        rows={[
          ["Range (WLTP)", "430 km", "420 km", "Up to 510 km"],
          ["Battery", "58.9 kWh LFP", "60.48 kWh LFP", "74.88 kWh LFP"],
          ["Power", "150 kW", "150 kW", "230 kW"],
          ["Torque", "340 Nm", "310 Nm", "380 Nm"],
          ["Driven wheels", "Front", "Front", "Rear"],
          ["0–100 km/h", "7.6 s", "7.3 s", "5.5 s"],
          ["DC charging", "30–80% in 28 minutes", "Not found", "Up to 220 kW"],
          [
            "Boot",
            "300 litres to the cargo cover",
            "434 litres",
            "490 litres plus a 101-litre front boot",
          ],
          ["Length", "4,424 mm", "4,455 mm", "4,455 mm"],
        ]}
        caption={
          "Makers' right-hand-drive pages and Omoda's specification sheet, read on 31 December 2026. \"Not found\" means the pages we read do not state it. The boot figures may not be measured the same way."
        }
      />

      <H2 id="boot">Boot space is the clearest difference</H2>

      <P>
        Omoda's sheet gives 300 litres up to the cargo cover, which is small for
        an SUV. BYD claims 434 litres for the Dynamic and 490 for the Premium.
        Makers do not always measure to the same height, so treat the exact gap
        with care. If you carry a pushchair or stock for work, it is still large
        enough to notice.
      </P>

      <H2 id="equipment">Where the Omoda answers back</H2>

      <P>
        The E5 EX comes with a heat pump, an eight-speaker Sony system, power
        front seats and a power tailgate. BYD's strengths are the larger
        15.6-inch screen and, on the Premium, the 800-volt charging system. Both
        makers include a 360-degree camera, though on the Omoda it is limited to
        the EX.
      </P>

      <H2 id="who">Which one suits you</H2>

      <P>
        British versions are not the same. There, both Omoda grades have the
        heat pump and both Atto 3 EVO grades have the larger battery.
      </P>

      <UL>
        <LI>
          <Strong>Cold climate, mostly town:</Strong> Omoda E5 EX.
        </LI>
        <LI>
          <Strong>Family luggage on a smaller battery:</Strong> Atto 3 EVO
          Dynamic.
        </LI>
        <LI>
          <Strong>One car for town and long trips:</Strong> Atto 3 EVO Premium.
        </LI>
      </UL>

      <P>
        You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        from both makers. Ask for the landed figure on all three versions, since
        duty on an electric car often follows its value.
      </P>

      <Disclaimer>
        Figures are the makers' own, from Omoda's and BYD's right-hand-drive
        pages, read on 31 December 2026. Specifications differ by market.
        Confirm the exact car before you commit.
      </Disclaimer>
    </>
  );
}
