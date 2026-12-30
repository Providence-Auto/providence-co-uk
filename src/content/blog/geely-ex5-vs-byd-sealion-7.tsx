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

// Geely's right-hand-drive EX5 pages, and BYD's right-hand-drive Sealion 7
// page and brochure, read 31 December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        These two are not direct rivals. The BYD Sealion 7 is a powerful SUV
        with an all-wheel-drive version, and the Geely EX5 is a simpler family
        car. They end up on the same shortlist because their range is almost
        identical.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Range:</Strong> a draw, 475 km against 482 km WLTP at best.
          </>,
          <>
            <Strong>Performance and all-wheel drive:</Strong> BYD only.
          </>,
          <>
            <Strong>Simplicity:</Strong> Geely, with one acceleration figure and
            two trim levels.
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict</H2>

      <P>
        Choose the Geely EX5 if you want an easy electric family car and range
        is your main measure, because the BYD adds almost none. Choose the BYD
        Sealion 7 if you will use its extra power, its all-wheel drive or its
        leather cabin, and have room to park a car 4,830 mm long.
      </P>

      <H2 id="table">Side by side</H2>

      <Table
        head={["", "Geely EX5", "BYD Sealion 7"]}
        rows={[
          ["Versions", "Complete, Inspire", "Premium (RWD), Performance (AWD)"],
          ["Range (WLTP)", "475 / 450 km", "482 / 456 km"],
          ["Battery", "Not found for these grades", "82.56 kWh Blade Battery"],
          ["Power", "Not found for these grades", "230 kW / 390 kW"],
          ["0–100 km/h", "7.4 s", "6.7 s / 4.5 s"],
          ["Peak DC charging", "100 kW", "150 kW"],
          ["AC charging", "11 kW", "11 kW"],
          ["Boot", "Not found", "500 litres plus a 58-litre front boot"],
          ["Length", "Not found", "4,830 mm"],
          [
            "Seats",
            "Heated; massage on the Inspire",
            "Leather, heated and ventilated in front",
          ],
        ]}
        caption={
          'Makers\' right-hand-drive pages, read on 31 December 2026. "Not found" means the pages we read do not state it.'
        }
      />

      <H2 id="efficiency">Two routes to the same range</H2>

      <P>
        The BYD needs 82.56 kWh and a car weighing more than two tonnes to reach
        482 km. The Geely gets within 7 km of it, though the maker does not say
        from what size of battery. A car that needs less energy costs less to
        charge for the same distance. Ask for the EX5's energy use figure if
        running costs decide it for you. Be careful with British reviews: BYD
        sells a Sealion 7 Excellence there with a 91.3 kWh battery and a longer
        range than either car in this table.
      </P>

      <H2 id="who">Which one suits you</H2>

      <UL>
        <LI>
          <Strong>School runs and commuting:</Strong> Geely EX5 Complete.
        </LI>
        <LI>
          <Strong>Steep, wet or loose roads:</Strong> BYD Sealion 7 Performance.
        </LI>
        <LI>
          <Strong>Comfort on long drives:</Strong> BYD Sealion 7 Premium for its
          ventilated seats, or the EX5 Inspire for massage.
        </LI>
        <LI>
          <Strong>A small driveway:</Strong> measure for the BYD's 4,830 mm
          first.
        </LI>
      </UL>

      <P>
        You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        from either maker. Compare the landed figures as well as the
        specifications, because duty usually follows the value of the car.
      </P>

      <Disclaimer>
        Figures are the makers' own, from Geely's and BYD's right-hand-drive
        pages, read on 31 December 2026. Specifications differ by market.
        Confirm the exact car before you commit.
      </Disclaimer>
    </>
  );
}
