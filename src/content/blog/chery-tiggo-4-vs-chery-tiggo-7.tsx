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

// Chery's right-hand-drive Tiggo 4, Tiggo 4 Hybrid, Tiggo 7 and Tiggo 7
// Super Hybrid pages and specification sheets, read 31 December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        Chery's two best-known right-hand-drive SUVs are one size apart. You
        might expect the smaller Tiggo 4 to use less fuel and the Tiggo 7 to
        feel stronger. In petrol form, neither is true.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Petrol engine:</Strong> the same 108 kW and 210 Nm in both.
          </>,
          <>
            <Strong>Without a plug:</Strong> Tiggo 4 Hybrid, 5.4 L/100 km.
          </>,
          <>
            <Strong>With a plug:</Strong> Tiggo 7 Super Hybrid, 93 km of
            electric range (NEDC).
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict</H2>

      <P>
        Choose the Chery Tiggo 4 for town parking, and take the hybrid if you
        want low fuel use without charging. Choose the Chery Tiggo 7 if you need
        more room or want a plug-in hybrid. Between the two petrol cars, the
        larger Tiggo 7 has the lower combined fuel figure.
      </P>

      <H2 id="table">Side by side</H2>

      <Table
        head={[
          "",
          "Tiggo 4 petrol",
          "Tiggo 4 Hybrid",
          "Tiggo 7 petrol",
          "Tiggo 7 Super Hybrid",
        ]}
        rows={[
          [
            "Fuel use, combined",
            "7.4 L/100 km",
            "5.4 L/100 km",
            "6.9 L/100 km",
            "1.4 L/100 km*",
          ],
          [
            "Gearbox",
            "CVT",
            "One-speed hybrid",
            "Six-speed dual-clutch",
            "One-speed hybrid",
          ],
          ["Plug needed", "No", "No", "No", "Yes, for the listed figure"],
          ["Electric range (NEDC)", "None", "Not a plug-in", "None", "93 km"],
          ["Fuel tank", "51 litres", "51 litres", "51 litres", "60 litres"],
          ["Length", "4,351 mm", "4,320 mm", "4,540 mm", "4,535 mm"],
          ["Unladen weight", "1,404 kg", "1,494 kg", "1,489 kg", "1,788 kg"],
          ["Airbags", "7", "7", "7", "8"],
          ["Seats", "5", "5", "5", "5"],
        ]}
        caption="Chery's right-hand-drive pages and specification sheets, read on 31 December 2026. *A laboratory figure that counts electric driving."
      />

      <H2 id="gearbox">Why the bigger petrol car uses less</H2>

      <P>
        The two petrol cars have the same engine and different gearboxes, which
        is the likeliest reason, though Chery does not explain it. The
        difference is 0.5 L/100 km. British cars differ again: press reports
        there list a 1.6-litre petrol Tiggo 7. It will not decide your choice,
        but it does remove one argument for picking the smaller car.
      </P>

      <H2 id="hybrid">Two hybrids that suit different homes</H2>

      <P>
        The Tiggo 4 Hybrid looks after itself and is at its best in traffic. The
        Tiggo 7 Super Hybrid is close to an electric car for the first part of
        each day, if you charge it. Both have a 150 kW electric motor. If you
        cannot charge at home, the smaller hybrid is the better match, even if
        you can afford the space.
      </P>

      <UL>
        <LI>
          <Strong>First SUV, town use:</Strong> Tiggo 4 Hybrid.
        </LI>
        <LI>
          <Strong>Family car without a charger:</Strong> Tiggo 7 petrol.
        </LI>
        <LI>
          <Strong>Family car with a charger:</Strong> Tiggo 7 Super Hybrid.
        </LI>
      </UL>

      <P>
        You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        from Chery in all four forms. Name the powertrain when you ask for a
        quote, because the model name alone covers cars that are taxed very
        differently.
      </P>

      <Disclaimer>
        Figures are the makers' own, from Chery's right-hand-drive pages and
        specification sheets, read on 31 December 2026. Specifications differ by
        market. Confirm the exact car before you commit.
      </Disclaimer>
    </>
  );
}
