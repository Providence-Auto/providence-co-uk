import {
  Disclaimer,
  H2,
  InlineLink,
  KeyTakeaways,
  Lead,
  LI,
  OL,
  P,
  Strong,
  Table,
} from "@/components/blog/prose";

// Model lists read on each brand's Australian or New Zealand site on 30
// November 2026; Jetour's plans as reported by CarExpert and Autotrader NZ.

export default function Body() {
  return (
    <>
      <Lead>
        Most Chinese cars are built left-hand drive for China, but a growing
        list of brands now build right-hand-drive versions for the markets that
        drive on the left. The clearest way to see which models exist in right
        hand drive is to read what the brands sell new in Australia and New
        Zealand, which is what the table below does.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Seven brands</Strong> — BYD, Chery, Geely, Jaecoo, Omoda,
            Xpeng and Zeekr — sell right-hand-drive models new in Australia or
            New Zealand.
          </>,
          <>
            Jaecoo and Omoda are sold together in both countries, through{" "}
            <Strong>Omoda Jaecoo</Strong>.
          </>,
          <>
            Jetour builds right-hand drive for South Africa but was{" "}
            <Strong>not yet on sale</Strong> in Australia or New Zealand on 30
            November 2026.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>
      <P>
        The Chinese brands that build right-hand-drive cars, and sell them new
        in Australia or New Zealand, are BYD, Chery, Geely, Jaecoo, Omoda, Xpeng
        and Zeekr. Each one's local site lists its current right-hand-drive
        range.
      </P>

      <H2 id="rhd-or-lhd">Are Chinese cars right-hand or left-hand drive?</H2>
      <P>
        Both. Cars sold in mainland China are left-hand drive, because traffic
        there keeps to the right. For countries that keep to the left, several
        Chinese brands build separate right-hand-drive versions of some models.
        The same model name can therefore exist in both forms, so check the
        exact car and not only the name.
      </P>
      <P>
        A factory right-hand-drive car also differs in ways a photo may not
        show. Its headlamps, approval papers and, on an electric car, its{" "}
        <InlineLink href="/blog/gbt-vs-ccs2-chinese-ev-charging">
          charging sockets
        </InlineLink>{" "}
        are set up for the markets it was built for.
      </P>

      <H2 id="brands">The brands and their RHD models</H2>
      <Table
        head={["Brand", "Models listed", "Where", "Site"]}
        rows={[
          [
            "BYD",
            "Shark 6, Sealion 7, Sealion 6, Atto 3 EVO and others",
            "Australia",
            "bydautomotive.com.au",
          ],
          [
            "Chery",
            "Tiggo 4, Tiggo 4 Hybrid, Tiggo 7, Tiggo 7 Super Hybrid",
            "Australia",
            "cherymotor.com.au",
          ],
          [
            "Geely",
            "EX2, EX5, Starray EM-i, Monjaro EM-i, Emgrand EM-i",
            "Australia",
            "geely.com.au",
          ],
          [
            "Jaecoo",
            "J5, J7, J7 SHS, J8 SHS",
            "Australia and New Zealand",
            "omodajaecoo.com.au, omodajaecoo.co.nz",
          ],
          [
            "Omoda",
            "C5 and E5 (NZ); 9 SHS (both)",
            "Australia and New Zealand",
            "omodajaecoo.com.au, omodajaecoo.co.nz",
          ],
          [
            "Xpeng",
            "G6",
            "Australia and New Zealand",
            "xpeng.com/au, xpeng.com/nz",
          ],
          ["Zeekr", "7X", "Australia", "zeekrlife.com/en-au"],
        ]}
        caption="Read on each site on 30 November 2026. Ranges change; a model not listed here may still be on sale."
      />
      <P>
        Each of these is sold in a right-hand-drive market, built to that
        market's rules, so the steering wheel, lights and controls are where a
        driver in another left-driving country expects them.
      </P>

      <H2 id="coming">Brands not yet on sale in RHD there</H2>
      <P>
        Jetour, part of the Chery group, already sells right-hand-drive models
        in South Africa. CarExpert reported that its T1 and T2 had Australian
        Design Rule approval with showroom arrival expected in 2027, and
        Autotrader NZ that a New Zealand launch was expected in late 2026.
        Neither had begun selling on 30 November 2026, so there was no new
        Jetour to export from either market.
      </P>

      <H2 id="check">How to check a model is RHD</H2>
      <OL>
        <LI>
          <Strong>
            Find it on the brand's Australian or New Zealand site.
          </Strong>{" "}
          A model on sale there is sold in right-hand drive.
        </LI>
        <LI>
          <Strong>Check the grade.</Strong> Not every grade sold in China is
          offered in right-hand drive, and the grades often differ between
          Australia and New Zealand.
        </LI>
        <LI>
          <Strong>Check the build country.</Strong> It decides the duty at your
          border.
        </LI>
      </OL>
      <P>
        Once you know the model, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        new from either market with the landed figure worked out first.
      </P>

      <Disclaimer>
        Model lists read on each brand's own Australian or New Zealand site on
        30 November 2026. Jetour's plans are as reported by CarExpert and
        Autotrader NZ, not confirmed by Jetour. Ranges and dates change.
      </Disclaimer>
    </>
  );
}
