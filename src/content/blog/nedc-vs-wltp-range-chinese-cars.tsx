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

// BYD Sealion 7 and Atto 3 EVO pages (both cycles for each grade), read 31
// December 2026. Jaecoo J7 SHS and Omoda C9 SHS: the maker's model pages
// (NEDC) and specification sheets (WLTP), read 22 December 2026. Test
// conditions: Kia UK's NEDC and WLTP comparison.

export default function Body() {
  return (
    <>
      <Lead>
        BYD publishes two ranges for the same Sealion 7: 567 km and 482 km.
        Neither is wrong. They come from two different tests, and Chinese brands
        often quote both, depending on the country. If you compare one car's
        NEDC figure with another's WLTP figure, you will pick the wrong car.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            On six versions with both figures published,{" "}
            <Strong>WLTP was 12% to 16% lower</Strong> than NEDC.
          </>,
          <>
            <Strong>WLTP is the harder test</Strong>, with higher average and
            top speeds.
          </>,
          <>
            <Strong>CLTC</Strong>, the test used in China, is a third cycle and
            does not compare with either.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>

      <P>
        WLTP range is lower than NEDC range for the same car because the test is
        harder. On the BYD Sealion 7, BYD Atto 3 EVO, Jaecoo J7 SHS and Omoda C9
        SHS, the makers' own WLTP figures are 12% to 16% below their NEDC
        figures. Compare cars on WLTP, and treat an NEDC-only number as
        optimistic.
      </P>

      <H2 id="table">The gap on six versions</H2>

      <Table
        head={["Car and grade", "NEDC", "WLTP", "WLTP is lower by"]}
        rows={[
          ["BYD Sealion 7 Premium (electric)", "567 km", "482 km", "15.0%"],
          ["BYD Sealion 7 Performance (electric)", "542 km", "456 km", "15.9%"],
          ["BYD Atto 3 EVO Dynamic (electric)", "480 km", "420 km", "12.5%"],
          ["BYD Atto 3 EVO Premium (electric)", "600 km", "510 km", "15.0%"],
          ["Jaecoo J7 SHS, 2WD (electric range)", "106 km", "90 km", "15.1%"],
          ["Omoda C9 SHS (electric range)", "169 km", "149 km", "11.8%"],
        ]}
        caption="Makers' published figures. The percentages are our arithmetic."
      />

      <H2 id="why">Why the two tests disagree</H2>

      <Table
        head={["", "NEDC", "WLTP"]}
        rows={[
          ["Average speed", "34 km/h", "46.6 km/h"],
          ["Top speed", "121 km/h", "131 km/h"],
        ]}
        caption="As published by Kia UK in its NEDC and WLTP comparison."
      />

      <P>
        Faster driving uses more energy, so the harder test gives a shorter
        range. NEDC dates from the 1980s, and new models in Europe have been
        tested on WLTP since September 2017. Some markets still publish NEDC
        figures, which is why you meet both when you look at right-hand-drive
        cars.
      </P>

      <H2 id="compare">How to compare two cars fairly</H2>

      <OL>
        <LI>Find the name of the test beside the number.</LI>
        <LI>Use WLTP for both cars if you can.</LI>
        <LI>Match the grade, the battery and the wheel size.</LI>
        <LI>Leave a margin for motorway speed, cold and heat.</LI>
      </OL>

      <P>
        When you have settled on a car, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        with the exact grade and battery named on the quote, so the range you
        compared is the range of the car that ships.
      </P>

      <Disclaimer>
        Ranges are laboratory figures published by the makers: BYD's Sealion 7
        and Atto 3 EVO pages, read on 31 December 2026, and Jaecoo's and Omoda's
        model pages and specification sheets, read on 22 December 2026. Test
        speeds are as published by Kia UK. Real range varies with speed,
        temperature and load.
      </Disclaimer>
    </>
  );
}
