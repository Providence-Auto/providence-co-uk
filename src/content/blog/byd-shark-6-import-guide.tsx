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

// Every figure from BYD Australia's Shark 6 page and brochure (version
// 260525), read 30 November 2026.

export default function Body() {
  return (
    <>
      <Lead>
        The BYD Shark 6 is a plug-in hybrid dual-cab ute built in right-hand
        drive for Australia. For a buyer elsewhere in the right-hand-drive world
        it is a current Australian-spec ute, new, with all-wheel drive on every
        grade. Here are the grades and figures BYD Australia publishes.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            Three grades: <Strong>Dynamic Cab Chassis</Strong>,{" "}
            <Strong>Premium</Strong> and <Strong>Performance</Strong>.
          </>,
          <>
            <Strong>321 kW / 650 Nm</Strong> (1.5-litre) or{" "}
            <Strong>350 kW / 700 Nm</Strong> (2.0-litre) combined.
          </>,
          <>
            Tows <Strong>2,500 kg</Strong> braked, or <Strong>3,500 kg</Strong>{" "}
            on the Performance.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>
      <P>
        The BYD Shark 6 is a plug-in hybrid ute with a turbo petrol engine, a
        front and a rear electric motor and a 29.6 kWh BYD Blade Battery. It is
        sold new in Australia in right-hand drive, so it can be exported from
        there to another country that drives on the left.
      </P>

      <H2 id="grades">The three grades</H2>
      <Table
        head={["Grade", "Engine", "Combined output", "Braked towing", "Screen"]}
        rows={[
          [
            "Dynamic Cab Chassis",
            "1.5L turbo",
            "321 kW / 650 Nm",
            "2,500 kg",
            "12.8-inch",
          ],
          ["Premium", "1.5L turbo", "321 kW / 650 Nm", "2,500 kg", "15.6-inch"],
          [
            "Performance",
            "2.0L turbo",
            "350 kW / 700 Nm",
            "3,500 kg",
            "15.6-inch",
          ],
        ]}
        caption="BYD Australia, Shark 6 brochure version 260525."
      />

      <H2 id="specs">The specifications that matter</H2>
      <UL>
        <LI>
          <Strong>Engines:</Strong> 1.5-litre turbo, 135 kW and 260 Nm;
          2.0-litre turbo, 180 kW and 380 Nm.
        </LI>
        <LI>
          <Strong>Motors:</Strong> front 170 kW (200 kW on the Performance),
          rear 150 kW.
        </LI>
        <LI>
          <Strong>Battery and range:</Strong> 29.6 kWh; 100 km electric range
          (NEDC) on the 1.5-litre grades, 80 km (WLTP) on the Performance.
        </LI>
        <LI>
          <Strong>Pickup body:</Strong> 5,457 mm long, a 1,200-litre tub, five
          seats, a 60-litre fuel tank.
        </LI>
        <LI>
          <Strong>Charging:</Strong> DC up to 55 kW (CCS2), AC 7 kW (Type 2),
          plus a 230 V vehicle-to-load socket.
        </LI>
        <LI>
          <Strong>Off road:</Strong> double-wishbone suspension front and rear,
          Mud, Sand, Snow and Mountain modes, 230 mm ground clearance.
        </LI>
      </UL>

      <H2 id="export">Exporting one from Australia</H2>
      <P>
        A new Shark 6 bought for export and shipped within 60 days of payment or
        invoice is GST-free under the ATO's rules. It ships from an Australian
        port, and your country's duty for a China-built ute is charged when it
        arrives. A Shark 6 is a plug-in hybrid, so in the EU it is outside the
        countervailing duty on Chinese battery-electric cars. For the wider BYD
        range, see{" "}
        <InlineLink href="/blog/importing-a-byd-in-right-hand-drive">
          importing a BYD in right-hand drive
        </InlineLink>
        ; when the Shark 6 is the one, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        like it with the landed figure agreed first.
      </P>

      <Disclaimer>
        Figures from BYD Australia's Shark 6 page and brochure, the GST rule
        from the ATO and the EU rule from Regulation (EU) 2024/2754, read 30
        November 2026. Confirm your own country's duty on a plug-in hybrid ute
        and its registration rules before you commit.
      </Disclaimer>
    </>
  );
}
