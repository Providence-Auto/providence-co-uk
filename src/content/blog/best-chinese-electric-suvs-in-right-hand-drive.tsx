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

// Right-hand-drive model pages, brochures and configurators of Zeekr, Xpeng,
// BYD, Geely and Omoda, read 31 December 2026. Ranked only on the makers'
// published figures; no car was driven or tested.

export default function Body() {
  return (
    <>
      <Lead>
        There is no single best Chinese electric SUV, but there is a best one
        for each kind of driving. We took six models built in right-hand drive
        and ranked them on the figures their makers publish: range, charging,
        acceleration and size.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Longest range:</Strong> Zeekr 7X Long Range RWD, 615 km
            (WLTP target).
          </>,
          <>
            <Strong>Best all-rounder on range and charging:</Strong> Xpeng G6
            RWD Long Range.
          </>,
          <>
            <Strong>Best smaller car:</Strong> BYD Atto 3 EVO Premium.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>

      <P>
        The best Chinese electric SUV in right-hand drive for long distances is
        the Zeekr 7X Long Range RWD, with a 615 km WLTP target. For a smaller
        car, the BYD Atto 3 EVO Premium offers up to 510 km. For the quickest
        charging stop, look at the entry Zeekr 7X or the Xpeng G6.
      </P>

      <H2 id="method">How we ranked them</H2>

      <P>
        We used the makers' own right-hand-drive pages and brochures, with
        British press reports for the figures marked, and took the version of
        each car with the longest range. The Sealion 7 appears twice, because
        its longest-range grade is a British one. We have not driven the cars or
        tested them. We also leave out prices, because what matters to an
        importer is the landed figure in their own country, and that changes
        with the port and the tax rules.
      </P>

      <H2 id="table">Six electric SUVs, longest range first</H2>

      <Table
        head={[
          "Car and version",
          "Range (WLTP)",
          "Battery",
          "0–100 km/h",
          "Peak DC charging",
          "Length",
        ]}
        rows={[
          [
            "Zeekr 7X Long Range RWD",
            "615 km (target)",
            "100 kWh NCM",
            "About 6.0 s",
            "420 kW",
            "4,787 mm",
          ],
          [
            "Xpeng G6 RWD Long Range",
            "525 km",
            "80.8 kWh LFP",
            "6.7 s",
            "451 kW",
            "About 4,755 mm*",
          ],
          [
            "BYD Atto 3 EVO Premium",
            "Up to 510 km",
            "74.88 kWh LFP",
            "5.5 s",
            "220 kW",
            "4,455 mm",
          ],
          [
            "BYD Sealion 7 Excellence AWD (British grade)",
            "About 502 km",
            "91.3 kWh Blade Battery",
            "4.5 s",
            "230 kW",
            "4,830 mm",
          ],
          [
            "BYD Sealion 7 Premium",
            "482 km",
            "82.56 kWh Blade Battery",
            "6.7 s",
            "150 kW",
            "4,830 mm",
          ],
          [
            "Geely EX5 Complete",
            "475 km",
            "Not found",
            "7.4 s",
            "100 kW",
            "4,615 mm*",
          ],
          [
            "Omoda E5 BX or EX",
            "430 km",
            "58.9 kWh LFP",
            "7.6 s",
            "Not found",
            "4,424 mm",
          ],
        ]}
        caption={
          'Makers\' right-hand-drive pages and brochures, read on 31 December 2026. *British press figures. "Not found" means the pages we read do not state it.'
        }
      />

      <H2 id="distance">Best for distance: Zeekr 7X Long Range</H2>

      <P>
        Its target is 90 km beyond the next car on the list, from a 100 kWh
        battery. Our guide to the{" "}
        <InlineLink href="/blog/zeekr-7x-grades-explained">
          Zeekr 7X grades
        </InlineLink>{" "}
        covers what the other two versions change.
      </P>

      <H2 id="charging">Best for charging: Zeekr 7X RWD and Xpeng G6</H2>

      <P>
        Xpeng quotes 10% to 80% in 12 minutes for every G6. Zeekr's brochure
        gives 13 minutes for the entry 7X. You will only see times like these at
        a very powerful charger, so check what is installed on your routes. On
        ordinary public chargers the gap to the others shrinks.
      </P>

      <H2 id="small">Best smaller car: BYD Atto 3 EVO Premium</H2>

      <P>
        It is one of the two shortest cars here and still has the third-longest
        range. The trick is low weight for its battery size. Make sure you are
        looking at the Premium, because the{" "}
        <InlineLink href="/blog/byd-atto-3-evo-grades-explained">
          Dynamic grade
        </InlineLink>{" "}
        has a smaller battery and a 420 km rating.
      </P>

      <H2 id="awd">Best with all-wheel drive: Zeekr 7X Performance</H2>

      <P>
        Four of the six offer all-wheel drive: the Zeekr 7X at 475 kW, the BYD
        Sealion 7 at 390 kW, the Xpeng G6 at 358 kW and, in Britain, the BYD
        Atto 3 EVO Excellence. The Zeekr is the quickest of the first three, at
        about 3.8 seconds to 100 km/h, and has the longest range of the four at
        543 km.
      </P>

      <H2 id="simple">Best for simple town use: Omoda E5 or Geely EX5</H2>

      <P>
        Both have enough range for a week of normal town driving, and neither
        asks you to choose between motors. The Omoda E5 EX has a heat pump for
        cold climates. The Geely goes further and charges in less time.
      </P>

      <P>
        You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        from all five makers. Send the two or three you like best, and compare
        their landed figures for your port.
      </P>

      <Disclaimer>
        Figures are the makers' own, from Zeekr's, Xpeng's, BYD's, Geely's and
        Omoda's right-hand-drive pages, read on 31 December 2026. Specifications
        differ by market. Confirm the exact car before you commit.
      </Disclaimer>
    </>
  );
}
