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

// Zeekr 7X: the maker's right-hand-drive brochure dated 20 August 2025. BYD
// Sealion 7: BYD's right-hand-drive model page and brochure, read 30
// November 2026, range re-read 31 December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        The Zeekr 7X and the BYD Sealion 7 are five-seat electric SUVs built in
        right-hand drive, with wheelbases 30 mm apart. On paper they look like
        the same car from two makers. The batteries and the charging say
        otherwise.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Longest range:</Strong> Zeekr 7X Long Range, 615 km WLTP
            target, against 482 km for the Sealion 7 Premium.
          </>,
          <>
            <Strong>Fastest charging:</Strong> Zeekr, with a peak above 400 kW
            against 150 kW.
          </>,
          <>
            <Strong>Simplest choice:</Strong> BYD, with one battery and two
            versions.
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict</H2>

      <P>
        Choose the Zeekr 7X if you drive long distances or have fast chargers
        nearby: it goes further and charges at more than twice the peak rate.
        Choose the BYD Sealion 7 if you mostly charge at home and want one
        battery, two versions and a well-established brand.
      </P>

      <H2 id="table">Side by side</H2>

      <Table
        head={["", "Zeekr 7X", "BYD Sealion 7"]}
        rows={[
          [
            "Versions",
            "RWD, Long Range RWD, Performance AWD",
            "Premium (RWD), Performance (AWD)",
          ],
          ["Battery", "75 kWh LFP or 100 kWh NCM", "82.56 kWh Blade Battery"],
          [
            "Range (WLTP)",
            "480 / 615 / 543 km, maker's targets",
            "482 / 456 km",
          ],
          ["Power", "310 kW (RWD), 475 kW (AWD)", "230 kW (RWD), 390 kW (AWD)"],
          [
            "0–100 km/h",
            "About 6.0 s (RWD), about 3.8 s (AWD)",
            "6.7 s (RWD), 4.5 s (AWD)",
          ],
          ["Peak DC charging", "450 kW (75 kWh), 420 kW (100 kWh)", "150 kW"],
          ["AC charging", "22 kW", "11 kW"],
          ["Length and wheelbase", "4,787 mm, 2,900 mm", "4,830 mm, 2,930 mm"],
          ["Front boot", "62 litres", "58 litres"],
          ["Seats", "5", "5"],
        ]}
        caption="Makers' right-hand-drive figures. Zeekr's brochure calls its ranges WLTP targets, and its website has since shown slightly different ones."
      />

      <H2 id="charging">What the charging gap means in practice</H2>

      <P>
        A 450 kW peak needs a charger that can supply it, and few public
        chargers can. Look at the fastest charger on your regular routes. If it
        is a 150 kW unit, the BYD can use all of it and the Zeekr's advantage
        narrows. If you charge overnight at home, the Zeekr's 22 kW AC rate only
        helps on a three-phase supply.
      </P>

      <H2 id="who">Which one suits you</H2>

      <UL>
        <LI>
          <Strong>Long motorway trips:</Strong> Zeekr 7X Long Range RWD.
        </LI>
        <LI>
          <Strong>Home charging and daily driving:</Strong> BYD Sealion 7
          Premium.
        </LI>
        <LI>
          <Strong>Outright pace:</Strong> Zeekr 7X Performance AWD.
        </LI>
        <LI>
          <Strong>Towns with 50 to 150 kW chargers:</Strong> either; compare the
          landed figures.
        </LI>
      </UL>

      <P>
        You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        of both makes and compare the two landed figures for your own port. Duty
        on electric cars differs by country, so check that first; our guide to{" "}
        <InlineLink href="/blog/import-duty-on-chinese-cars-uk">
          UK import duty on Chinese cars
        </InlineLink>{" "}
        shows how it works there.
      </P>

      <Disclaimer>
        Figures are the makers' own, from Zeekr's right-hand-drive brochure
        dated 20 August 2025 and BYD's right-hand-drive model page and brochure,
        read on 30 November and 31 December 2026. Specifications differ by
        market. Confirm the exact car before you commit.
      </Disclaimer>
    </>
  );
}
