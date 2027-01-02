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

// Omoda's right-hand-drive E5 page and model year 2025 specification sheet,
// read 31 December 2026. The sheet prints 155 kW and 288 Nm where the page
// prints 150 kW and 340 Nm; the page's figures are used.

export default function Body() {
  return (
    <>
      <Lead>
        The Omoda E5 is a compact electric SUV in two grades, BX and EX. They
        share the battery, the motor and the range. The list of extras on the EX
        is long, but one item near the bottom of the specification sheet matters
        most in a cold country.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Same on both:</Strong> 58.9 kWh, 430 km WLTP, 150 kW.
          </>,
          <>
            <Strong>Only on the EX:</Strong> a heat pump, power seats, a sunroof
            and Sony sound.
          </>,
          <>
            <Strong>Only on the BX:</Strong> a storage compartment under the
            bonnet.
          </>,
        ]}
      />

      <H2 id="short-answer">Which grade to choose</H2>

      <P>
        Choose the EX if your winters are cold, because its heat pump protects
        range when the heater is on, and you also gain the camera and the power
        seats. Choose the BX in a warm climate if you want the same battery and
        performance in a simpler car. Both carry a full-size spare wheel.
      </P>

      <H2 id="table">The two grades side by side</H2>

      <Table
        head={["", "BX", "EX"]}
        rows={[
          ["Range (WLTP)", "430 km", "430 km"],
          ["Battery", "58.9 kWh LFP", "58.9 kWh LFP"],
          ["Heat pump", "No", "Yes"],
          ["Front storage compartment", "Yes", "No"],
          [
            "Seat material",
            "Fabric with synthetic-leather bolsters",
            "Synthetic leather",
          ],
          ["Front seats", "Manual", "Power"],
          ["360-degree camera", "No", "Yes"],
          ["Sound system", "Not named", "Sony, 8 speakers"],
          ["Power tailgate", "No", "Yes"],
          ["Power sunroof", "No", "Yes"],
        ]}
        caption="Omoda's right-hand-drive page and specification sheet, read on 31 December 2026."
      />

      <H2 id="heat-pump">Why the heat pump matters</H2>

      <P>
        A petrol car heats its cabin with waste heat from the engine. An
        electric car has little to spare, so warmth comes from the battery. A
        heat pump moves heat instead of making it, and uses less energy to do
        so. In a country with cold winters, or a highland town with cold
        mornings, it is worth having. In a coastal tropical city it will do very
        little.
      </P>

      <H2 id="ex">What else the EX adds</H2>

      <UL>
        <LI>A 360-degree camera and an eight-speaker Sony sound system.</LI>
        <LI>
          Synthetic leather in place of the BX's fabric seats with leather-look
          bolsters.
        </LI>
        <LI>
          A six-way power driver's seat and a four-way power passenger seat.
        </LI>
        <LI>A power tailgate and a power sunroof with a retractable shade.</LI>
        <LI>Privacy glass for the second row and puddle lamps.</LI>
      </UL>

      <H2 id="british">In Britain both grades have the heat pump</H2>

      <P>
        Omoda's UK site lists the E5 as Knight and Noble, with the same 58.9 kWh
        battery and a 270-mile WLTP range. There the heat pump is fitted to
        both, and the Noble adds the massage seat, the wider camera view and
        remote parking. So the advice above applies to the BX and the EX, not to
        every E5 you will see advertised.
      </P>

      <H2 id="figures">A mismatch to clear up before you commit</H2>

      <P>
        Omoda's web page lists 150 kW and 340 Nm for the E5, while its
        downloadable sheet for the 2025 model gives different motor figures. The
        battery and range agree in both. If your country taxes by motor power,
        ask for the figure on the car's own certificate. You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        in either grade with those details confirmed on the quote.
      </P>

      <Disclaimer>
        Figures are Omoda's own, from its right-hand-drive model page and
        specification sheet, read on 31 December 2026. Grades, names and
        equipment differ by market. Confirm the grade and its equipment list on
        the exact car before you commit.
      </Disclaimer>
    </>
  );
}
