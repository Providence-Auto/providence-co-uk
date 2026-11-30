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

// Zeekr 7X from ZEEKR Australia's brochure (20 August 2025); Xpeng G6 from
// XPENG Australia's configurator; both read 30 November 2026.

export default function Body() {
  return (
    <>
      <Lead>
        The Zeekr 7X and the Xpeng G6 are two of the most technically advanced
        Chinese electric SUVs sold in right-hand drive: both run 800-volt
        systems and both charge fast enough to change how a long trip is
        planned. Here they are on the figures each maker publishes in Australia.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            More range and power: the <Strong>Zeekr 7X</Strong>, up to 615 km
            WLTP target and 475 kW.
          </>,
          <>
            Both are <Strong>800-volt</Strong> cars with DC charging above 400
            kW at their peak.
          </>,
          <>
            Both are Chinese battery-electric cars, so in Ireland both pay the{" "}
            <Strong>EU's countervailing duty</Strong>.
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict in one line</H2>
      <P>
        On the makers' Australian figures, the Zeekr 7X is the larger,
        longer-range and more powerful car; the Xpeng G6 is the coupe-styled
        one, with similar charging speed on a smaller battery.
      </P>

      <H2 id="table">Side by side</H2>
      <Table
        head={["", "Zeekr 7X", "Xpeng G6"]}
        rows={[
          [
            "Grades",
            "RWD, Long Range RWD, Performance AWD",
            "RWD Standard Range, RWD Long Range, AWD Performance",
          ],
          ["Battery", "75 kWh LFP; 100 kWh NCM", "68.5 kWh LFP; 80.8 kWh LFP"],
          [
            "Range",
            "480 / 615 / 543 km (WLTP target)",
            "480 / 525 / 510 km (WLTP)",
          ],
          ["Power", "310 kW (RWD), 475 kW (AWD)", "185 / 218 / 358 kW"],
          [
            "0–100 km/h",
            "About 6.0 s (RWD), about 3.8 s (AWD)",
            "6.94 / 6.7 / 4.13 s",
          ],
          [
            "DC charging peak",
            "450 kW (75 kWh), 420 kW (100 kWh)",
            "382 kW (Standard Range), 451 kW (Long Range, AWD)",
          ],
          ["Seats", "5", "5"],
        ]}
        caption="ZEEKR Australia brochure (20 August 2025) and XPENG Australia configurator, read 30 November 2026."
      />

      <H2 id="charging">Charging</H2>
      <P>
        XPENG Australia quotes 10–80% in 12 minutes for the G6, and ZEEKR
        Australia 10–80% in 13 minutes for the 7X's 75 kWh battery. Those times
        depend on a charger that can deliver the peak rate; at slower public
        chargers both take longer. AC charging is 11 kW on the G6 and 22 kW on
        the 7X.
      </P>

      <H2 id="duty">The duty question for Ireland</H2>
      <P>
        Both are battery-electric cars made in China, so an Irish importer pays
        the EU's countervailing duty for the maker on top of customs duty, VAT
        and VRT — see{" "}
        <InlineLink href="/blog/importing-a-chinese-electric-car-to-ireland">
          importing a Chinese electric car to Ireland
        </InlineLink>
        . Outside the EU, your own rate for a China-built EV applies. To bring
        either one in, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        from Australia with the landed figure agreed first.
      </P>

      <Disclaimer>
        Figures from ZEEKR Australia's brochure dated 20 August 2025 (its live
        site has since shown revised range and acceleration figures) and XPENG
        Australia's configurator, read 30 November 2026. Confirm the exact car's
        specification before you commit.
      </Disclaimer>
    </>
  );
}
