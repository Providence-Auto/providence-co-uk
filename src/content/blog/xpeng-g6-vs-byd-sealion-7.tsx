import {
  Disclaimer,
  H2,
  InlineLink,
  KeyTakeaways,
  Lead,
  LI,
  P,
  Strong,
  Table,
  UL,
} from "@/components/blog/prose";

// Xpeng G6: the maker's right-hand-drive configurator, read 30 November
// 2026. BYD Sealion 7: BYD's right-hand-drive model page and brochure, read
// 30 November 2026, range re-read 31 December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        The Xpeng G6 and the BYD Sealion 7 aim at the same buyer: someone who
        wants a roomy five-seat electric SUV in right-hand drive. Their ranges
        are close. What separates them is how quickly they refill, and which
        version gives you the power.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Range:</Strong> 525 km WLTP for the Xpeng G6 Long Range, 482
            km for the Sealion 7 Premium.
          </>,
          <>
            <Strong>Charging:</Strong> 10% to 80% in 12 minutes for the Xpeng at
            a powerful enough charger.
          </>,
          <>
            <Strong>Entry power:</Strong> 230 kW for the BYD against 185 kW for
            the Xpeng.
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict</H2>

      <P>
        Choose the Xpeng G6 for charging speed, efficiency and boot space: it
        goes as far as the BYD on a smaller battery. Choose the BYD Sealion 7
        for stronger performance in the entry version, a front boot and a brand
        with a wider right-hand-drive range behind it.
      </P>

      <H2 id="table">Side by side</H2>

      <Table
        head={["", "Xpeng G6", "BYD Sealion 7"]}
        rows={[
          [
            "Versions",
            "RWD Standard Range, RWD Long Range, AWD Performance",
            "Premium (RWD), Performance (AWD)",
          ],
          [
            "Battery",
            "68.5 kWh LFP or 80.8 kWh LFP",
            "82.56 kWh Blade Battery",
          ],
          ["Range (WLTP)", "480 / 525 / 510 km", "482 / 456 km"],
          ["Power", "185 / 218 / 358 kW", "230 / 390 kW"],
          ["0–100 km/h", "6.94 / 6.7 / 4.13 s", "6.7 / 4.5 s"],
          [
            "Peak DC charging",
            "382 kW (Standard Range), 451 kW (others)",
            "150 kW",
          ],
          ["AC charging", "11 kW", "11 kW"],
          ["Boot", "571 litres", "500 litres plus a 58-litre front boot"],
          ["Seats", "5", "5"],
        ]}
        caption="Makers' right-hand-drive figures, read on 30 November 2026."
      />

      <H2 id="efficiency">The Xpeng does more with a smaller battery</H2>

      <P>
        Divide battery by range and the difference shows. The G6 Standard Range
        covers 480 km on 68.5 kWh, about 14.3 kWh for every 100 km. The Sealion
        7 Premium covers 482 km on 82.56 kWh, about 17.1 kWh. That is our
        arithmetic on the makers' figures, not a road test, but it points to a
        lower charging bill for the Xpeng.
      </P>

      <H2 id="who">Which one suits you</H2>

      <UL>
        <LI>
          <Strong>Frequent long trips with fast chargers:</Strong> Xpeng G6 RWD
          Long Range.
        </LI>
        <LI>
          <Strong>Mostly home charging:</Strong> either, since both take 11 kW
          AC.
        </LI>
        <LI>
          <Strong>Quickest entry version:</Strong> BYD Sealion 7 Premium, by a
          small margin.
        </LI>
        <LI>
          <Strong>All-wheel drive with the longer range:</Strong> Xpeng G6 AWD
          Performance.
        </LI>
      </UL>

      <P>
        Servicing matters as much as the numbers. Ask who can maintain each
        brand where you live before you choose. You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        of either make and see both landed figures side by side.
      </P>

      <Disclaimer>
        Figures are the makers' own, from Xpeng's right-hand-drive configurator
        and BYD's right-hand-drive model page and brochure, read on 30 November
        and 31 December 2026. Specifications differ by market. Confirm the exact
        car before you commit.
      </Disclaimer>
    </>
  );
}
