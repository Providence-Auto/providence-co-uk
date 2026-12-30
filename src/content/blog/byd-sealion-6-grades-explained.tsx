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

// BYD's right-hand-drive model page, read 31 December 2026, and brochure
// version 02.02, read 30 November 2026.

export default function Body() {
  return (
    <>
      <Lead>
        The BYD Sealion 6 is a plug-in hybrid SUV sold in three grades. The
        names suggest a simple ladder, but the best grade for saving fuel is the
        one in the middle.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Essential:</Strong> the smaller battery, 92 km of electric
            range.
          </>,
          <>
            <Strong>Dynamic Extended:</Strong> the longest electric range, 140
            km, and the lowest fuel figure.
          </>,
          <>
            <Strong>Premium Extended:</Strong> the turbo engine, all-wheel drive
            and 253 kW.
          </>,
        ]}
      />

      <H2 id="short-answer">Which grade to choose</H2>

      <P>
        Choose the Dynamic Extended if you can charge at home, because it drives
        furthest on electricity and has the larger screen and the ventilated
        seats. Choose the Premium Extended for all-wheel drive and quick
        acceleration. Choose the Essential if your daily distance fits
        comfortably inside a 92 km rating.
      </P>

      <H2 id="table">The three grades side by side</H2>

      <Table
        head={["", "Essential", "Dynamic Extended", "Premium Extended"]}
        rows={[
          ["Battery", "18.3 kWh", "26.6 kWh", "26.6 kWh"],
          ["Electric range (NEDC)", "92 km", "140 km", "128 km"],
          [
            "Charge used in that test",
            "100% down to 25%",
            "100% down to 20%",
            "100% down to 20%",
          ],
          ["Driven wheels", "Front", "Front", "All four"],
          ["Petrol engine", "1.5-litre", "1.5-litre", "1.5-litre turbo"],
          ["Combined power", "160 kW", "160 kW", "253 kW"],
          ["0–100 km/h", "8.5 s", "8.9 s", "5.5 s"],
          [
            "Fuel use, battery charged",
            "1.1 L/100 km",
            "0.8 L/100 km",
            "1.1 L/100 km",
          ],
          ["Terrain modes", "Snow", "Snow", "Mud, sand and snow"],
          ["Centre screen", "12.8-inch", "15.6-inch", "15.6-inch"],
        ]}
        caption="BYD's right-hand-drive model page, read on 31 December 2026. Electric ranges are NEDC laboratory figures."
      />

      <H2 id="range">The range figures are not measured the same way</H2>

      <P>
        BYD's page says the Essential's 92 km uses the battery from full down to
        25%, while the Extended grades run from full down to 20%. The larger
        battery is therefore helped twice: it holds more, and the test uses more
        of it. The Dynamic Extended still goes much further, 48 km on paper, but
        do not treat the two numbers as a pure comparison of batteries.
      </P>

      <H2 id="equipment">What the middle grade adds</H2>

      <P>
        The Dynamic Extended brings the 15.6-inch screen, heated and ventilated
        front seats, a head-up display and the 360-degree camera. The Premium
        Extended adds the 10-speaker Infinity sound and the off-road modes. All
        three share the 60-litre tank, the 425-litre boot and the same charging
        rates: 6.6 kW on AC and 18 kW on DC. At those speeds a home socket
        matters more than a public fast charger.
      </P>

      <H2 id="british">In Britain it has another name</H2>

      <P>
        BYD sells this car in the UK as the Seal U DM-i. The length and
        wheelbase are the same, 4,775 mm and 2,765 mm, but the grade names are
        not. When you compare a British listing with this page, match the
        battery size and the driven wheels and ignore the badge.
      </P>

      <H2 id="names">Watch for the grade that is no longer listed</H2>

      <P>
        BYD's page still carries figures for a fourth car, a Premium with the
        18.3 kWh battery, 238 kW and 81 km of electric range. It is missing from
        the current choice of three. If a listing says Premium and nothing more,
        ask for the battery size. You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        with the grade and the battery both written on the quote.
      </P>

      <Disclaimer>
        Figures are BYD's own, from its right-hand-drive model page and
        brochure, read on 30 November and 31 December 2026. Grades, names and
        equipment differ by market. Confirm the grade and its equipment list on
        the exact car before you commit.
      </Disclaimer>
    </>
  );
}
