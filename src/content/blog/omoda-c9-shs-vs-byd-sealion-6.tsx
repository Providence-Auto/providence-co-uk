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

// Omoda C9 SHS specification sheets, read 22 and 31 December 2026; BYD's
// right-hand-drive Sealion 6 page, read 31 December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        Park the Omoda C9 SHS next to a BYD Sealion 6 and their bumpers line up
        exactly: both are 4,775 mm long. Underneath, one maker has chased speed
        and charging, and the other has kept things simple.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Quickest:</Strong> Omoda C9 SHS, 0–100 km/h in 4.9 seconds.
          </>,
          <>
            <Strong>Longest electric range:</Strong> Omoda C9 SHS, 169 km NEDC
            against 140 km.
          </>,
          <>
            <Strong>Choice of grades:</Strong> BYD, with three, including two
            that are front-wheel drive.
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict</H2>

      <P>
        Choose the Omoda C9 SHS if you want one fully equipped car with
        all-wheel drive, strong acceleration and useful fast charging. Choose
        the BYD Sealion 6 if you mainly want to commute on electricity from a
        home socket and would rather not carry a bigger battery and three motors
        to do it.
      </P>

      <H2 id="table">Side by side</H2>

      <Table
        head={["", "Omoda C9 SHS", "BYD Sealion 6"]}
        rows={[
          ["Grades", "One", "Essential, Dynamic Extended, Premium Extended"],
          ["Battery", "34 kWh NCM", "18.3 kWh or 26.6 kWh"],
          ["Electric range (NEDC)", "169 km", "92 / 140 / 128 km"],
          ["Driven wheels", "All four, three motors", "Front, front, all four"],
          ["0–100 km/h", "4.9 s", "8.5 / 8.9 / 5.5 s"],
          ["DC charging", "Up to 70 kW", "Up to 18 kW"],
          ["AC charging", "6.6 kW", "6.6 kW"],
          ["Fuel tank", "70 litres", "60 litres"],
          ["Length and wheelbase", "4,775 mm, 2,800 mm", "4,775 mm, 2,765 mm"],
          ["Seats", "5", "5"],
        ]}
        caption="Omoda's specification sheets, read on 22 and 31 December 2026, and BYD's right-hand-drive page, read on 31 December 2026."
      />

      <H2 id="charging">Fast charging changes how you use a plug-in hybrid</H2>

      <P>
        At 18 kW, a public charger is hardly worth a stop in the BYD: it is a
        car for charging where you sleep or work. At up to 70 kW, the Omoda can
        add a useful amount of electric driving during a coffee break. If you
        have no charger at home but do have a fast one near work, that points to
        the Omoda.
      </P>

      <H2 id="fuel">Petrol grade and tank size</H2>

      <P>
        Omoda specifies 95 RON petrol for the C9 and gives it a 70-litre tank.
        Check that 95 is sold on your regular routes before you import one. The
        sheet quotes a combined driving range of 1,100 km with both a full
        battery and a full tank.
      </P>

      <UL>
        <LI>
          <Strong>One flagship car, all-weather:</Strong> Omoda C9 SHS.
        </LI>
        <LI>
          <Strong>Electric commuting from home:</Strong> Sealion 6 Dynamic
          Extended.
        </LI>
        <LI>
          <Strong>All-wheel drive from BYD:</Strong> Sealion 6 Premium Extended.
        </LI>
      </UL>

      <P>
        You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        from both makers. The Omoda C9 is sold as the Omoda 9 in some markets,
        so match the powertrain, not just the badge, when you compare listings.
      </P>

      <Disclaimer>
        Figures are the makers' own, from Omoda's specification sheets and BYD's
        right-hand-drive page, read on 22 and 31 December 2026. Specifications
        differ by market. Confirm the exact car before you commit.
      </Disclaimer>
    </>
  );
}
