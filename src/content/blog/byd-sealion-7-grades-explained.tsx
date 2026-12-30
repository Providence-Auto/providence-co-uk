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

// BYD's right-hand-drive model page and brochure version 01.0D, read 31
// December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        The BYD Sealion 7 comes in two grades with the same body, the same
        battery and nearly the same equipment. What separates them is a second
        motor, and what that motor costs you in range.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Premium:</Strong> rear-wheel drive, 230 kW, 482 km WLTP.
          </>,
          <>
            <Strong>Performance:</Strong> all-wheel drive, 390 kW, 456 km WLTP.
          </>,
          <>
            <Strong>Shared:</Strong> the 82.56 kWh battery, 150 kW charging and
            most of the equipment.
          </>,
        ]}
      />

      <H2 id="short-answer">Which grade to choose</H2>

      <P>
        Choose the Premium unless you need all-wheel drive. It goes further on
        the same battery, weighs less and already has the leather, the glass
        roof and the premium sound. Choose the Performance for wet or steep
        roads, for its 4.5-second sprint, or for heated rear seats in a cold
        climate.
      </P>

      <H2 id="table">The two grades side by side</H2>

      <Table
        head={["", "Premium", "Performance"]}
        rows={[
          ["Range (WLTP)", "482 km", "456 km"],
          ["Battery", "82.56 kWh Blade Battery", "82.56 kWh Blade Battery"],
          ["Driven wheels", "Rear", "All four"],
          ["Power", "230 kW", "390 kW"],
          ["Torque", "380 Nm", "690 Nm"],
          ["0–100 km/h", "6.7 s", "4.5 s"],
          ["Peak DC charging", "150 kW", "150 kW"],
          ["AC charging", "11 kW", "11 kW"],
          ["Kerb weight", "2,225 kg", "2,340 kg"],
          ["Wheels", "19-inch", "20-inch"],
          [
            "Boot",
            "500 litres plus a 58-litre front boot",
            "500 litres plus a 58-litre front boot",
          ],
        ]}
        caption="BYD's right-hand-drive model page and brochure, read on 31 December 2026."
      />

      <H2 id="range">Why the faster car goes less far</H2>

      <P>
        Both grades carry the same energy. The Performance spends more of it
        because it weighs 115 kg more, turns a second motor and rides on 20-inch
        wheels. The gap is 26 km on the WLTP test, so it should not decide the
        matter unless you regularly drive close to the limit.
      </P>

      <H2 id="equipment">What the Performance adds inside</H2>

      <UL>
        <LI>A heated steering wheel.</LI>
        <LI>
          Heated rear seats. Both grades have heated and ventilated seats in
          front.
        </LI>
        <LI>Painted front brake calipers and 20-inch wheels.</LI>
      </UL>

      <H2 id="british">British grades add a bigger battery</H2>

      <P>
        In the UK the Sealion 7 is sold as Comfort, Design AWD and Excellence
        AWD. The first two line up closely with the Premium and the Performance
        here. The Excellence is a different car underneath: a 91.3 kWh battery,
        charging at up to 230 kW and about 312 miles of WLTP range in press
        reports. If you see that figure in a review, it does not describe the
        cars in our table.
      </P>

      <H2 id="tyres">Check the tyre sizes too</H2>

      <P>
        Tyres are worth a thought before you import. The Premium uses different
        widths front and rear, 235/50 R19 and 255/45 R19, while the Performance
        uses 245/45 R20 all round. Check which sizes are stocked where you live.
        When you have picked a grade, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        with that grade named on the quote.
      </P>

      <Disclaimer>
        Figures are BYD's own, from its right-hand-drive model page and
        brochure, read on 31 December 2026. Grades, names and equipment differ
        by market. Confirm the grade and its equipment list on the exact car
        before you commit.
      </Disclaimer>
    </>
  );
}
