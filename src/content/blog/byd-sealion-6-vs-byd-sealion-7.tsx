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

// BYD's right-hand-drive Sealion 6 and Sealion 7 pages, read 31 December
// 2026.

export default function Body() {
  return (
    <>
      <Lead>
        The names make the BYD Sealion 6 and Sealion 7 sound like consecutive
        sizes of one car. In fact the 6 has a petrol engine and the 7 does not.
        That single fact should settle most people's choice before they reach
        the table.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Sealion 6:</Strong> plug-in hybrid, up to 140 km on
            electricity (NEDC), then petrol.
          </>,
          <>
            <Strong>Sealion 7:</Strong> fully electric, up to 482 km (WLTP).
          </>,
          <>
            <Strong>Fast charging:</Strong> 18 kW for the 6, 150 kW for the 7.
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict</H2>

      <P>
        Choose the BYD Sealion 6 if public charging is rare where you live or
        you often drive beyond the reach of a charger. Choose the BYD Sealion 7
        if you can charge at home and have fast chargers on your longer routes.
        It is quicker, roomier and never needs petrol.
      </P>

      <H2 id="table">Side by side</H2>

      <Table
        head={["", "BYD Sealion 6", "BYD Sealion 7"]}
        rows={[
          ["Type", "Plug-in hybrid", "Fully electric"],
          ["Engine", "1.5-litre petrol (turbo on Premium Extended)", "None"],
          ["Battery", "18.3 kWh or 26.6 kWh", "82.56 kWh"],
          ["Electric range", "92 to 140 km (NEDC)", "456 to 482 km (WLTP)"],
          ["Power", "160 kW or 253 kW", "230 kW or 390 kW"],
          ["0–100 km/h", "5.5 to 8.9 s", "4.5 to 6.7 s"],
          ["DC charging", "Up to 18 kW", "Up to 150 kW"],
          ["AC charging", "6.6 kW", "11 kW"],
          ["All-wheel drive", "Premium Extended", "Performance"],
          ["Length and wheelbase", "4,775 mm, 2,765 mm", "4,830 mm, 2,930 mm"],
          ["Boot", "425 litres", "500 litres plus 58 in front"],
        ]}
        caption="BYD's right-hand-drive model pages, read on 31 December 2026. The two electric ranges use different tests and cannot be compared directly."
      />

      <H2 id="tax">They may be taxed as different kinds of car</H2>

      <P>
        Customs tariffs separate plug-in hybrids from fully electric cars, and
        many countries set their duty, excise or registration tax differently
        for each. In the European Union, for example, the extra duty on
        China-built cars covers vehicles driven only by electric motors
        (Regulation (EU) 2024/2754), so a plug-in hybrid falls outside it. Find
        out both rates for your country before you compare the cars themselves.
      </P>

      <H2 id="who">Which one suits you</H2>

      <UL>
        <LI>
          <Strong>No reliable charging nearby:</Strong> Sealion 6 Essential.
        </LI>
        <LI>
          <Strong>
            Home charging and occasional long drives through remote areas:
          </Strong>{" "}
          Sealion 6 Dynamic Extended.
        </LI>
        <LI>
          <Strong>Home charging and good public chargers:</Strong> Sealion 7
          Premium.
        </LI>
        <LI>
          <Strong>All-wheel drive without petrol:</Strong> Sealion 7
          Performance.
        </LI>
      </UL>

      <P>
        One warning about names: in Britain the Sealion 6 is sold as the Seal U
        DM-i, while the Sealion 7 keeps its name. A search for a British Sealion
        6 will lead you to the wrong car or to none.
      </P>

      <P>
        You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        such as either Sealion and see both landed figures for your port, which
        is where the tax difference shows up.
      </P>

      <Disclaimer>
        Figures are BYD's own, from its right-hand-drive model pages, read on 31
        December 2026. The EU rule is from Regulation (EU) 2024/2754, read on 30
        November 2026. Specifications and tax rules differ by market. Confirm
        both for the exact car before you commit.
      </Disclaimer>
    </>
  );
}
