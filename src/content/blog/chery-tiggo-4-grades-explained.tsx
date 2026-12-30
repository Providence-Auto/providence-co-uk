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

// Chery's right-hand-drive Tiggo 4 and Tiggo 4 Hybrid pages and model year
// 2027 specification sheets, read 31 December 2026; petrol grade lists read
// 30 November 2026.

export default function Body() {
  return (
    <>
      <Lead>
        Chery sells the right-hand-drive Tiggo 4 in four versions, but there are
        only two decisions to make: petrol or hybrid, then Urban or Ultimate.
        Take them in that order, because the first one changes your fuel bill
        for as long as you own the car.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Petrol:</Strong> 1.5-litre turbo, 7.4 L/100 km.
          </>,
          <>
            <Strong>Hybrid:</Strong> no plug, 5.4 L/100 km.
          </>,
          <>
            <Strong>Ultimate over Urban:</Strong> leather, camera, sunroof and
            heated seats, on either engine.
          </>,
        ]}
      />

      <H2 id="short-answer">Which grade to choose</H2>

      <P>
        Choose the hybrid if most of your driving is in town, because that is
        where it saves the most fuel. Choose the petrol if you drive mainly on
        open roads or prefer a conventional petrol car. Then pick the Ultimate
        if the 360-degree camera and heated seats matter to you.
      </P>

      <H2 id="table">All four versions side by side</H2>

      <Table
        head={["", "Urban", "Ultimate", "Hybrid Urban", "Hybrid Ultimate"]}
        rows={[
          [
            "Engine",
            "1.5-litre turbo petrol",
            "1.5-litre turbo petrol",
            "1.5-litre petrol hybrid",
            "1.5-litre petrol hybrid",
          ],
          [
            "Fuel use, combined",
            "7.4 L/100 km",
            "7.4 L/100 km",
            "5.4 L/100 km",
            "5.4 L/100 km",
          ],
          [
            "Gearbox",
            "CVT",
            "CVT",
            "One-speed hybrid (DHT)",
            "One-speed hybrid (DHT)",
          ],
          [
            "Seat material",
            "Cloth",
            "Synthetic leather",
            "Cloth",
            "Synthetic leather",
          ],
          ["Wheels", "17-inch", "18-inch", "17-inch", "17-inch"],
          ["360-degree camera", "No", "Yes", "No", "Yes"],
          ["Sunroof", "No", "Yes", "No", "Yes"],
          ["Speakers", "4", "6", "4", "6"],
        ]}
        caption="Chery's right-hand-drive model pages and 2027 specification sheets, read on 30 November and 31 December 2026."
      />

      <H2 id="town">The hybrid saves most in town</H2>

      <P>
        Chery's specification sheet rates the hybrid at 4.1 L/100 km on the
        urban part of the test and 6.2 L/100 km outside town. The petrol car is
        thirstiest in town, at 9.6 L/100 km. A hybrid recovers energy each time
        you brake, so stop-start traffic suits it and a steady motorway does
        not.
      </P>

      <H2 id="boot">Check the boot figure you are quoted</H2>

      <P>
        Chery's hybrid page says up to 470 litres. Its own 2027 specification
        sheet says 430 litres measured to the roof and 310 litres to the top of
        the seats. The petrol car's sheet gives 460 and 340 litres on the same
        basis. Compare seat-height figures with seat-height figures, or the
        hybrid will look roomier than it is.
      </P>

      <H2 id="wheels">One small trap in the hybrid Ultimate</H2>

      <P>
        The petrol Ultimate moves up to 18-inch wheels, but the 2027 hybrid
        sheet lists 17-inch wheels for both grades. The hybrid Urban carries a
        tyre repair kit and the Ultimate a temporary spare. On rough roads, far
        from a tyre shop, that spare may matter more than the sunroof.
      </P>

      <H2 id="british">In Britain the grades are Aspire and Summit</H2>

      <P>
        UK press reports list the Tiggo 4 there as a hybrid only, in Aspire and
        Summit grades. They play the same roles as Urban and Ultimate, but the
        equipment is not identical. Compare the two lists line by line if you
        are choosing between cars from different markets.
      </P>

      <P>
        You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        in either form. Ask for the powertrain and the grade to be named on the
        quote, because duty in some countries depends on whether the car is a
        hybrid.
      </P>

      <Disclaimer>
        Figures are Chery's own, from its right-hand-drive model pages and
        specification sheets, read on 30 November and 31 December 2026. Grades,
        names and equipment differ by market. Confirm the grade and its
        equipment list on the exact car before you commit.
      </Disclaimer>
    </>
  );
}
