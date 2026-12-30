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

// Geely's right-hand-drive EX5 model and build pages, read 31 December 2026.
// Neither gives battery size or motor power. UK grades from
// geelyauto.co.uk/models/geely-ex5, read the same day.

export default function Body() {
  return (
    <>
      <Lead>
        The Geely EX5 has two grades, and the usual rule applies backwards:
        paying attention only to the equipment list leads you to the car that
        travels less far. Here is what separates the Complete from the Inspire.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Complete:</Strong> 475 km WLTP on 18-inch wheels.
          </>,
          <>
            <Strong>Inspire:</Strong> 450 km WLTP, with a head-up display, 16
            speakers and massage seats.
          </>,
          <>
            <Strong>The same on both:</Strong> charging speed, safety equipment
            and the 15.4-inch screen.
          </>,
        ]}
      />

      <H2 id="short-answer">Which grade to choose</H2>

      <P>
        Choose the Complete if range comes first. It covers 25 km more on the
        WLTP test and still has heated power seats, the surround-view camera and
        the full safety list. Choose the Inspire if you spend long hours in the
        car and want the head-up display, the better sound and the massage
        seats.
      </P>

      <H2 id="table">The two grades side by side</H2>

      <Table
        head={["", "Complete", "Inspire"]}
        rows={[
          ["Range (WLTP)", "475 km", "450 km"],
          ["Wheels", "18-inch", "19-inch"],
          ["Head-up display", "No", "13.8-inch"],
          ["Sound system", "Not named", "Flyme Sound, 16 speakers"],
          ["Front seats", "Power, heated", "Power, heated, six-mode massage"],
          ["Panoramic sunroof", "Not listed", "Yes, opening"],
          ["Surround-view camera", "Yes", "Yes"],
          ["DC and AC charging", "100 kW and 11 kW", "100 kW and 11 kW"],
        ]}
        caption="Geely's right-hand-drive model and build pages, read on 31 December 2026."
      />

      <H2 id="same">What does not change</H2>

      <P>
        Geely prints one acceleration time for the EX5, 7.4 seconds to 100 km/h,
        and one charging claim: 30% to 80% in about 20 minutes on a DC charger,
        at up to 100 kW. The build page also lists the same portable charging
        cable and the same dark Midnight interior for both. You are choosing
        comfort, not performance.
      </P>

      <H2 id="british">Britain has four grades, not two</H2>

      <P>
        Geely's UK site lists the EX5 as SE, Pro, Max and Ultra, at 267, 258,
        255 and 280 miles of WLTP range. The Ultra is the only one there with a
        stated battery, 68.4 kWh, and it charges at up to 135 kW. The names do
        not carry over, so a British review of a Max or an Ultra is not a review
        of an Inspire.
      </P>

      <H2 id="ask">Two figures to ask for</H2>

      <P>
        The page for the Complete and the Inspire gives neither the battery
        capacity nor the motor power. Both matter in countries that tax by them,
        and Geely fits more than one battery to this model. Ask for the two
        figures on the document that comes with the car.
      </P>

      <P>
        You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        such as the EX5 in either grade, with six paint colours to choose from
        and the landed figure shown before you commit.
      </P>

      <Disclaimer>
        Figures are Geely's own, from its right-hand-drive model and build
        pages, read on 31 December 2026. Grades, names and equipment differ by
        market. Confirm the grade and its equipment list on the exact car before
        you commit.
      </Disclaimer>
    </>
  );
}
