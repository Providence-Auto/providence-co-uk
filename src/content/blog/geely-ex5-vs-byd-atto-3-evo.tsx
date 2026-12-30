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

// Geely EX5 and BYD Atto 3 EVO: the makers' right-hand-drive model pages,
// read 30 November 2026; the Atto 3 EVO's WLTP range re-read 31 December
// 2026. Geely's page for these grades gives neither motor power nor battery
// size; its UK site gives 68.4 kWh for the Ultra grade only.

export default function Body() {
  return (
    <>
      <Lead>
        The Geely EX5 and the BYD Atto 3 EVO are compact electric SUVs that
        buyers often shortlist together. The comparison has a catch: BYD sells
        the Atto 3 EVO in two versions so different that you need to compare
        each one with the Geely separately.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Longest range:</Strong> Atto 3 EVO Premium, up to 510 km
            WLTP.
          </>,
          <>
            <Strong>Middle ground:</Strong> Geely EX5, 450 to 475 km WLTP.
          </>,
          <>
            <Strong>Shortest range:</Strong> Atto 3 EVO Dynamic, 420 km WLTP.
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict</H2>

      <P>
        The BYD Atto 3 EVO Premium is the stronger car on paper: more range,
        quicker and faster to charge than the Geely EX5. Against the
        smaller-battery Atto 3 EVO Dynamic, the EX5 wins on range and nearly
        matches it on acceleration. Decide which BYD version you mean before you
        compare.
      </P>

      <H2 id="table">Side by side</H2>

      <Table
        head={["", "Geely EX5", "Atto 3 EVO Dynamic", "Atto 3 EVO Premium"]}
        rows={[
          [
            "Range (WLTP)",
            "475 km (Complete), 450 km (Inspire)",
            "420 km",
            "Up to 510 km",
          ],
          ["Battery", "Not published on its page", "60.48 kWh", "74.88 kWh"],
          ["Power", "Not published on its page", "150 kW", "230 kW"],
          ["Driven wheels", "Not stated on its page", "Front", "Rear"],
          ["0–100 km/h", "7.4 s", "7.3 s", "5.5 s"],
          ["DC charging", "Up to 100 kW", "Not found", "Up to 220 kW"],
          [
            "Boot",
            "Not found",
            "434 litres",
            "490 litres plus a 101-litre front boot",
          ],
        ]}
        caption={
          'Makers\' right-hand-drive model pages, read on 30 November 2026. "Not found" means the pages we read do not state it.'
        }
      />

      <H2 id="gaps">What Geely does not publish</H2>

      <P>
        The EX5's right-hand-drive page gives range, acceleration and charging,
        but no battery size or motor power. Geely's UK site prints 68.4 kWh, but
        only for a British grade called the Ultra. Ask for the figures on the
        paperwork of the actual car, because battery size affects both range
        and, in some countries, tax.
      </P>

      <H2 id="who">Which one suits you</H2>

      <UL>
        <LI>
          <Strong>Long trips and quick charging:</Strong> Atto 3 EVO Premium.
        </LI>
        <LI>
          <Strong>Home charging with a comfortable margin of range:</Strong>{" "}
          Geely EX5 Complete.
        </LI>
        <LI>
          <Strong>Short daily runs:</Strong> Atto 3 EVO Dynamic.
        </LI>
      </UL>

      <P>
        Check the charging sockets on the exact car too; our guide to{" "}
        <InlineLink href="/blog/gbt-vs-ccs2-chinese-ev-charging">
          GB/T and CCS2 plugs
        </InlineLink>{" "}
        explains why. When you have a favourite, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        with the version and battery named on the quote.
      </P>

      <Disclaimer>
        Figures are the makers' own, from Geely's and BYD's right-hand-drive
        model pages, read on 30 November and 31 December 2026. Specifications
        differ by market. Confirm the exact car before you commit.
      </Disclaimer>
    </>
  );
}
