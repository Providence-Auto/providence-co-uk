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

// Jaecoo's right-hand-drive J7 SHS page and model year 2027 specification
// sheet, read 31 December 2026. The page prints both 100 km and 106 km NEDC
// for the 2WD; the sheet prints 100 km (2WD) and 80 km (AWD).

export default function Body() {
  return (
    <>
      <Lead>
        Jaecoo gives both versions of the J7 SHS the same screens, seats,
        airbags and wheels. The only thing you are choosing is whether a second
        electric motor drives the back wheels, and the price of that motor is
        measured in range.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>EX+ 2WD:</Strong> 100 km of electric range, 1,794 kg.
          </>,
          <>
            <Strong>EX+ AWD:</Strong> 80 km of electric range, 1,923 kg, all
            four wheels driven.
          </>,
          <>
            <Strong>Equipment:</Strong> the same list on both.
          </>,
        ]}
      />

      <H2 id="short-answer">Which grade to choose</H2>

      <P>
        Choose the 2WD for normal roads. It is 129 kg lighter, goes further on
        electricity and uses less fuel, with nothing missing from the equipment.
        Choose the AWD if you regularly drive on mud, sand, snow or steep
        unsealed tracks, where a driven rear axle is worth losing a fifth of the
        electric range.
      </P>

      <H2 id="table">The two grades side by side</H2>

      <Table
        head={["", "EX+ 2WD", "EX+ AWD"]}
        rows={[
          ["Driven wheels", "Front", "All four"],
          [
            "Electric motors",
            "One: 150 kW / 310 Nm",
            "Two: 150 kW / 310 Nm front, 113 kW / 210 Nm rear",
          ],
          ["Electric range (NEDC)", "100 km", "80 km"],
          ["Fuel use, combined (NEDC)", "1.3 L/100 km", "1.9 L/100 km"],
          ["Electric energy use", "159 Wh/km", "184 Wh/km"],
          ["Unladen weight", "1,794 kg", "1,923 kg"],
          ["Towing, unbraked", "750 kg", "750 kg"],
          ["Equipment", "The full list", "The same list"],
        ]}
        caption="Jaecoo's right-hand-drive page and 2027 specification sheet, read on 31 December 2026. Ranges and fuel use are NEDC laboratory figures."
      />

      <H2 id="awd">How this all-wheel drive works</H2>

      <P>
        The AWD version puts a separate 113 kW motor on the rear axle, so the
        back wheels are driven electrically. The front wheels keep the same 150
        kW motor and petrol engine as the 2WD car. Because the rear axle depends
        on electricity, it is sensible to keep some charge in hand before a long
        climb on a loose surface.
      </P>

      <H2 id="numbers">The range figures you will see online</H2>

      <P>
        Jaecoo's own page prints two NEDC numbers for the 2WD, 100 km and 106
        km, and its 2027 sheet uses 100 km. The WLTP rating is 90 km. None is
        wrong, but mixing them makes one car look better than another. Our guide
        to{" "}
        <InlineLink href="/blog/nedc-vs-wltp-range-chinese-cars">
          NEDC and WLTP
        </InlineLink>{" "}
        explains the difference.
      </P>

      <H2 id="british">British cars offer a bigger battery</H2>

      <P>
        Jaecoo's UK site sells the car as the Jaecoo 7 SHS-P. The Luxury and
        Black Luxury have the smaller battery and 56 miles of WLTP range. A new
        Luxury+ grade carries 26.6 kWh, for 79 miles with front-wheel drive or
        70 miles with all-wheel drive, and Jaecoo says it reaches retailers
        early in 2027. So a British review that quotes 79 miles is not
        describing the cars in our table.
      </P>

      <H2 id="charging">Charging is the same on both</H2>

      <P>
        The sheet lists 6.6 kW on AC, which takes the battery from 25% to full
        in 160 minutes, and up to 40 kW on DC, from 30% to 80% in 20 minutes.
        You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        like this one in either form; name the drivetrain as well as the grade.
        Jaecoo's web page calls both versions EX+, and its newest sheet calls
        them Summit.
      </P>

      <Disclaimer>
        Figures are Jaecoo's own, from its right-hand-drive model page and 2027
        specification sheet, read on 31 December 2026. Grades, names and
        equipment differ by market. Confirm the grade and its equipment list on
        the exact car before you commit.
      </Disclaimer>
    </>
  );
}
