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

// Xpeng's right-hand-drive G6 configurator, read 31 December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        Xpeng sells the right-hand-drive G6 in three grades. The step from the
        first to the second is the interesting one: you gain a bigger battery,
        and with it a set of parking and lane-changing features that the entry
        car does not have.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Standard Range:</Strong> 480 km WLTP, the lightest and most
            efficient.
          </>,
          <>
            <Strong>Long Range:</Strong> 525 km WLTP, plus automatic parking and
            lane changes.
          </>,
          <>
            <Strong>AWD Performance:</Strong> 358 kW and 0–100 km/h in 4.13
            seconds.
          </>,
        ]}
      />

      <H2 id="short-answer">Which grade to choose</H2>

      <P>
        Choose the Long Range for most uses. It has the longest range and adds
        the surround video and automatic parking. Choose the Standard Range if
        you charge at home and want the most efficient G6. Choose the AWD
        Performance for all-wheel drive and pace, at a cost of 15 km against the
        Long Range.
      </P>

      <H2 id="table">The three grades side by side</H2>

      <Table
        head={["", "RWD Standard Range", "RWD Long Range", "AWD Performance"]}
        rows={[
          [
            "Range (WLTP)",
            "480 km on 18-inch, 470 km on 20-inch wheels",
            "525 km",
            "510 km",
          ],
          ["Battery (gross)", "68.5 kWh LFP", "80.8 kWh LFP", "80.8 kWh LFP"],
          ["Power", "185 kW", "218 kW", "358 kW"],
          ["Torque", "440 Nm", "440 Nm", "660 Nm"],
          ["0–100 km/h", "6.94 s", "6.7 s", "4.13 s"],
          ["Peak DC charging", "382 kW", "451 kW", "451 kW"],
          [
            "Energy use (WLTP)",
            "16.6 kWh/100 km",
            "17.9 kWh/100 km",
            "18.4 kWh/100 km",
          ],
          ["AC charge, 5–100%", "7.3 hours", "9.2 hours", "9.2 hours"],
          ["Standard wheels", "18-inch", "20-inch", "20-inch"],
          ["Kerb weight", "2,065 kg", "2,115 kg", "2,220 kg"],
        ]}
        caption="Xpeng's right-hand-drive configurator, read on 31 December 2026."
      />

      <H2 id="gain">A bigger battery, but not in proportion</H2>

      <P>
        The Long Range carries 12.3 kWh more than the Standard Range and goes 45
        km further. Part of the extra energy is spent moving 50 kg more car on
        larger 20-inch wheels. Xpeng's own consumption figures show it: 17.9 kWh
        for every 100 km, against 16.6 kWh. If your regular trips fit inside 300
        km, the smaller battery is not a compromise.
      </P>

      <H2 id="home">Home charging takes longer than the headline</H2>

      <P>
        Twelve minutes is a fast-charger figure. On an 11 kW home supply, Xpeng
        gives 7.3 hours for the smaller battery and 9.2 hours for the larger
        one, from 5% to full. An 11 kW rate needs three-phase power, which many
        homes lack, so check your supply before you count on it.
      </P>

      <H2 id="shared">What every G6 has</H2>

      <P>
        All three seat five and share the 571-litre boot, the 15.6-inch screen,
        seven airbags and power supply for external devices. The
        driver-assistance basics are shared too. You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        of any grade; ask for the wheel size on the quote as well, since it
        changes the Standard Range's rating.
      </P>

      <Disclaimer>
        Figures are Xpeng's own, from its right-hand-drive configurator, read on
        31 December 2026. Grades, names and equipment differ by market. Confirm
        the grade and its equipment list on the exact car before you commit.
      </Disclaimer>
    </>
  );
}
