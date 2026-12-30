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

// Geely's right-hand-drive EX5 pages and Omoda's right-hand-drive E5 page
// and specification sheet, read 31 December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        The Geely EX5 and the Omoda E5 are compact electric SUVs at the simpler
        end of the Chinese range. Neither is about speed. The choice comes down
        to range, charging time and how much the maker is willing to tell you.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Longer range:</Strong> Geely EX5, 450 to 475 km WLTP against
            430 km.
          </>,
          <>
            <Strong>Quicker charging stop:</Strong> Geely EX5, about 20 minutes
            against 28.
          </>,
          <>
            <Strong>Fuller published data:</Strong> Omoda E5, which states
            battery, power and size.
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict</H2>

      <P>
        Choose the Geely EX5 if you often drive long distances, because it goes
        further and spends less time at the charger. Choose the Omoda E5 if you
        want every figure confirmed before you import, or if you live somewhere
        cold and pick the EX grade with its heat pump.
      </P>

      <H2 id="table">Side by side</H2>

      <Table
        head={["", "Geely EX5", "Omoda E5"]}
        rows={[
          [
            "Range (WLTP)",
            "475 km (Complete), 450 km (Inspire)",
            "430 km (BX and EX)",
          ],
          ["Battery", "Not found for these grades", "58.9 kWh LFP"],
          ["Power", "160 kW (British press figure)", "150 kW"],
          ["0–100 km/h", "7.4 s", "7.6 s"],
          ["DC charging, 30–80%", "About 20 minutes", "28 minutes"],
          ["AC charging", "11 kW", "6.6 kW, or 10.3 kW on three-phase"],
          ["Centre screen", "15.4-inch", "Twin 12.3-inch screens"],
          ["Head-up display", "Inspire only", "Not found"],
          ["Length", "4,615 mm (British press figure)", "4,424 mm"],
        ]}
        caption={
          'Makers\' right-hand-drive pages, read on 31 December 2026. "Not found" means the pages we read do not state it.'
        }
      />

      <H2 id="missing">Why the missing figures matter</H2>

      <P>
        Geely's page for the Complete and the Inspire gives no battery capacity,
        motor power or length. Its UK site prints 68.4 kWh, but only for a
        British grade called the Ultra. That makes tax harder to work out where
        duty or registration depends on battery size or power. Ask for all three
        on the car's own documents.
      </P>

      <H2 id="who">Which one suits you</H2>

      <UL>
        <LI>
          <Strong>Regular long drives:</Strong> Geely EX5 Complete.
        </LI>
        <LI>
          <Strong>Long hours in the driver's seat:</Strong> Geely EX5 Inspire,
          with its massage seats and head-up display.
        </LI>
        <LI>
          <Strong>Cold winters:</Strong> Omoda E5 EX.
        </LI>
        <LI>
          <Strong>Tight streets, and a size you can check first:</Strong> Omoda
          E5.
        </LI>
      </UL>

      <P>
        Both can be imported in right-hand drive. You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        from either maker and see the two landed figures next to each other for
        your own port.
      </P>

      <Disclaimer>
        Figures are the makers' own, from Geely's and Omoda's right-hand-drive
        pages, read on 31 December 2026. Specifications differ by market.
        Confirm the exact car before you commit.
      </Disclaimer>
    </>
  );
}
