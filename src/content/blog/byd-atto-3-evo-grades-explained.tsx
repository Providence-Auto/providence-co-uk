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

// BYD's right-hand-drive Atto 3 EVO model page, read 31 December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        Most cars change their equipment from one grade to the next. The BYD
        Atto 3 EVO changes its battery, its motor and even which wheels are
        driven. Treat the Dynamic and the Premium as two cars that share a body.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Dynamic:</Strong> 60.48 kWh, front-wheel drive, 420 km WLTP.
          </>,
          <>
            <Strong>Premium:</Strong> 74.88 kWh, rear-wheel drive, up to 510 km
            WLTP.
          </>,
          <>
            <Strong>Only on the Premium:</Strong> 220 kW charging and a
            101-litre front boot.
          </>,
        ]}
      />

      <H2 id="short-answer">Which grade to choose</H2>

      <P>
        Choose the Premium if you travel between cities or rely on public
        chargers, because it adds up to 90 km of range and BYD quotes charging
        at up to 220 kW. Choose the Dynamic for town driving with a charger at
        home, where its 420 km rating is already several days of use.
      </P>

      <H2 id="table">The two grades side by side</H2>

      <Table
        head={["", "Dynamic", "Premium"]}
        rows={[
          ["Range (WLTP)", "420 km", "Up to 510 km"],
          ["Battery", "60.48 kWh LFP", "74.88 kWh LFP"],
          ["Driven wheels", "Front", "Rear"],
          ["Power", "150 kW", "230 kW"],
          ["Torque", "310 Nm", "380 Nm"],
          ["0–100 km/h", "7.3 s", "5.5 s"],
          ["Peak DC charging", "Not stated on the page", "220 kW"],
          ["Boot", "434 litres", "490 litres plus a 101-litre front boot"],
          ["Kerb weight", "1,750 kg", "1,880 kg"],
        ]}
        caption="BYD's right-hand-drive model page, read on 31 December 2026."
      />

      <H2 id="charging">The charging claim belongs to one grade</H2>

      <P>
        BYD introduces the EVO with an 800-volt system and charging at up to 220
        kW, and names the Premium when it does. The page gives no peak figure
        for the Dynamic. If you are choosing the Dynamic, ask for its DC rate in
        writing, and do not assume the headline number applies to it.
      </P>

      <H2 id="same">What stays the same</H2>

      <P>
        Both are 4,455 mm long on a 2,720 mm wheelbase, with a 15.6-inch touch
        screen, an 8.8-inch driver display and the same tyre size. From the
        driver's seat they look alike, so confirm the grade from the battery
        size on the paperwork.
      </P>

      <H2 id="british">British grades include all-wheel drive</H2>

      <P>
        The UK range is different. It has a rear-wheel-drive Design, rated at up
        to 316 miles, and an Excellence with a second motor on the front axle.
        Both use the larger battery, so there is no British match for the
        Dynamic. A British review of an all-wheel-drive Atto 3 EVO therefore
        describes neither of the cars on this page.
      </P>

      <H2 id="pick">Match the grade to your week</H2>

      <UL>
        <LI>
          <Strong>Mostly town, charging at home:</Strong> Dynamic.
        </LI>
        <LI>
          <Strong>Regular long trips:</Strong> Premium.
        </LI>
      </UL>

      <P>
        Once you have chosen, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        and see the landed figure for either grade at your own port.
      </P>

      <Disclaimer>
        Figures are BYD's own, from its right-hand-drive model page, read on 31
        December 2026. Grades, names and equipment differ by market. Confirm the
        grade and its equipment list on the exact car before you commit.
      </Disclaimer>
    </>
  );
}
