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

// Zeekr's right-hand-drive brochure dated 20 August 2025, with the newer
// figures on its web page noted separately. Both read 31 December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        The Zeekr 7X has three grades that differ in more than power. The entry
        car uses another type of battery, the middle one has the longest range
        and most of the comfort, and only the top one rides on air.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>RWD:</Strong> 75 kWh LFP battery, 480 km, the fastest
            charging.
          </>,
          <>
            <Strong>Long Range RWD:</Strong> 100 kWh, 615 km, ventilated and
            massaging front seats.
          </>,
          <>
            <Strong>Performance AWD:</Strong> 475 kW, air suspension and Nappa
            leather.
          </>,
        ]}
      />

      <H2 id="short-answer">Which grade to choose</H2>

      <P>
        Choose the Long Range RWD for the best balance: 135 km more range than
        the entry car, with a head-up display and ventilated massage seats.
        Choose the RWD if your trips are short and you prefer an LFP battery.
        Choose the Performance AWD for air suspension, all-wheel drive and its
        3.8-second sprint.
      </P>

      <H2 id="table">The three grades side by side</H2>

      <Table
        head={["", "RWD", "Long Range RWD", "Performance AWD"]}
        rows={[
          ["Range (WLTP target)", "480 km", "615 km", "543 km"],
          ["Battery", "75 kWh LFP", "100 kWh NCM", "100 kWh NCM"],
          ["Power", "310 kW", "310 kW", "475 kW"],
          ["Torque", "440 Nm", "440 Nm", "710 Nm"],
          ["0–100 km/h", "About 6.0 s", "About 6.0 s", "About 3.8 s"],
          ["Peak DC charging", "450 kW", "420 kW", "420 kW"],
          [
            "Seats",
            "Soft PU, heated",
            "Soft PU, heated, ventilated, massage",
            "Nappa leather, heated, ventilated, massage",
          ],
          ["Sound system", "10 speakers", "21 speakers", "21 speakers"],
          ["Air suspension", "No", "No", "Yes"],
          ["Wheels", "19-inch", "19-inch", "21-inch"],
        ]}
        caption="Zeekr's right-hand-drive brochure, dated 20 August 2025. The ranges are the maker's WLTP targets."
      />

      <H2 id="chemistry">LFP or NCM: what it means for you</H2>

      <P>
        The two battery types age and charge differently. LFP cells are
        generally happy being charged to full often, which suits a driver who
        plugs in every night. NCM cells pack more energy into the same weight,
        and makers usually advise keeping them below full for daily use. The
        owner's handbook for the car has the final word on both.
      </P>

      <H2 id="comfort">Where the comfort steps are</H2>

      <UL>
        <LI>
          <Strong>From RWD to Long Range:</Strong> the head-up display,
          ventilation and massage in front, the 21-speaker system, a
          power-adjusted steering column and rear privacy glass.
        </LI>
        <LI>
          <Strong>From Long Range to Performance:</Strong> Nappa leather,
          automatic doors, air suspension and 21-inch wheels.
        </LI>
        <LI>
          <Strong>On all three:</Strong> heated seats, the 16-inch screen, seven
          airbags and a 22 kW AC charger.
        </LI>
      </UL>

      <H2 id="british">The European names for the same three cars</H2>

      <P>
        In mainland Europe, where the steering wheel is on the left, the three
        grades are called Core, Long Range and Privilege. The batteries are the
        same sizes. If a review talks about a Privilege, read it as the
        Performance AWD, but check the equipment, because option packs differ by
        country.
      </P>

      <H2 id="dates">Check the model year</H2>

      <P>
        Zeekr's website now shows newer figures than its brochure, including 627
        km for the Long Range and 3.7 seconds for the Performance. We have kept
        to the brochure here because it gives a complete, matching set. You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        with the model year stated on the quote, which settles the question for
        your car.
      </P>

      <Disclaimer>
        Figures are Zeekr's own, from its right-hand-drive brochure and website,
        read on 31 December 2026. Grades, names and equipment differ by market.
        Confirm the grade and its equipment list on the exact car before you
        commit.
      </Disclaimer>
    </>
  );
}
