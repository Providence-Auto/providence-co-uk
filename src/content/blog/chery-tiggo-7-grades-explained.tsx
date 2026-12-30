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

// Chery's right-hand-drive Tiggo 7 and Tiggo 7 Super Hybrid pages and model
// year 2026 specification sheets, read 31 December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        The Chery Tiggo 7 comes as a petrol car and as a plug-in hybrid called
        the Super Hybrid, each in Urban and Ultimate grades. The two ladders are
        not level: the hybrid starts higher up.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Petrol:</Strong> 108 kW, 6.9 L/100 km, 51-litre tank.
          </>,
          <>
            <Strong>Super Hybrid:</Strong> a 150 kW motor and 93 km of electric
            range (NEDC).
          </>,
          <>
            <Strong>Ultimate:</Strong> the sunroof, 360-degree camera and power
            tailgate on both.
          </>,
        ]}
      />

      <H2 id="short-answer">Which grade to choose</H2>

      <P>
        Choose the Super Hybrid Urban if you can charge at home. It covers most
        daily driving on electricity and already has synthetic leather and a
        power driver's seat. Choose the petrol car if you have nowhere to plug
        in. Move up to an Ultimate for the sunroof, ventilated seats and
        360-degree camera.
      </P>

      <H2 id="table">All four versions side by side</H2>

      <Table
        head={[
          "",
          "Urban",
          "Ultimate",
          "Super Hybrid Urban",
          "Super Hybrid Ultimate",
        ]}
        rows={[
          [
            "Powertrain",
            "1.5-litre turbo petrol",
            "1.5-litre turbo petrol",
            "Plug-in hybrid",
            "Plug-in hybrid",
          ],
          [
            "Fuel use, combined",
            "6.9 L/100 km",
            "6.9 L/100 km",
            "1.4 L/100 km*",
            "1.4 L/100 km*",
          ],
          ["Electric range (NEDC)", "None", "None", "93 km", "93 km"],
          [
            "Seat material",
            "Cloth",
            "Synthetic leather",
            "Synthetic leather",
            "Synthetic leather",
          ],
          ["Driver's seat", "Manual", "Power", "Power", "Power with memory"],
          ["Heated, ventilated front seats", "No", "Yes", "No", "Yes"],
          ["Panoramic sunroof", "No", "Yes", "No", "Yes"],
          ["360-degree camera", "No", "Yes", "No", "Yes"],
          ["Airbags", "7", "7", "8", "8"],
        ]}
        caption="Chery's right-hand-drive pages and 2026 specification sheets, read on 31 December 2026. *A laboratory figure that counts electric driving. Expect more once the battery is low."
      />

      <H2 id="ladder">
        The entry hybrid is better equipped than the entry petrol
      </H2>

      <P>
        In the petrol Urban you sit on cloth and adjust the seat by hand. The
        Super Hybrid Urban has synthetic leather, a six-way power driver's seat
        and an eighth airbag. So compare the petrol Ultimate with the Super
        Hybrid Urban as well as Urban with Urban: that pairing is a choice
        between comfort features and electric driving.
      </P>

      <H2 id="weight">What the battery adds in weight</H2>

      <P>
        Chery lists the petrol car at 1,489 kg and the Super Hybrid at 1,788 kg
        unladen, a difference of 299 kg. You carry that weight on every trip,
        charged or not. If you will rarely plug in, the hybrid still works, but
        you are giving up much of the reason to choose it.
      </P>

      <H2 id="british">British versions use a different petrol engine</H2>

      <P>
        In the UK the grades are called Aspire and Summit, and the petrol Tiggo
        7 has a 1.6-litre engine with a seven-speed gearbox, according to
        British press reports. The cars in our table have the 1.5-litre. That
        matters in any country that taxes by engine size, so read the capacity
        on the paperwork and not in a review.
      </P>

      <P>
        When you know which powertrain suits you, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        with the grade fixed on the quote. Ask how your country taxes a plug-in
        hybrid first, since it is often in a different band from a petrol car.
      </P>

      <Disclaimer>
        Figures are Chery's own, from its right-hand-drive model pages and
        specification sheets, read on 31 December 2026. Grades, names and
        equipment differ by market. Confirm the grade and its equipment list on
        the exact car before you commit.
      </Disclaimer>
    </>
  );
}
