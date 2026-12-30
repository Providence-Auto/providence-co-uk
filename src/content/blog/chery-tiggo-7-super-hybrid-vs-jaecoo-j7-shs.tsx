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

// Chery Tiggo 7: the maker's right-hand-drive model page, read 30 November
// 2026. Jaecoo J7 SHS: the maker's right-hand-drive model page (NEDC) and
// specification sheet (WLTP), read 22 December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        The Chery Tiggo 7 Super Hybrid and the Jaecoo J7 SHS come from the same
        group and carry almost the same size of battery. People who find one
        usually ask whether it is the other with a different badge. It is not,
        and the drivetrain is where they part.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Batteries:</Strong> 18.4 kWh in the Chery, 18.3 kWh in the
            Jaecoo.
          </>,
          <>
            <Strong>Electric range on NEDC:</Strong> 93 km for the Chery, 100 to
            106 km for the two-wheel-drive Jaecoo.
          </>,
          <>
            <Strong>All-wheel drive:</Strong> listed for the Jaecoo only.
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict</H2>

      <P>
        Choose the Jaecoo J7 SHS if you want the longer electric range or need
        all-wheel drive. Choose the Chery Tiggo 7 Super Hybrid if two-wheel
        drive is enough and you prefer its body and trim. The batteries are
        practically the same size, so running habits will not separate them
        much.
      </P>

      <H2 id="table">Side by side</H2>

      <Table
        head={["", "Chery Tiggo 7 Super Hybrid", "Jaecoo J7 SHS"]}
        rows={[
          [
            "Versions",
            "Super Hybrid Urban, Super Hybrid Ultimate",
            "EX+ 2WD, EX+ AWD",
          ],
          ["Battery", "18.4 kWh", "18.3 kWh LFP"],
          [
            "Electric range (NEDC)",
            "93 km",
            "100 or 106 km (2WD); Jaecoo prints both",
          ],
          ["Electric range (WLTP)", "Not found", "90 km (2WD)"],
          [
            "Fuel use (NEDC)",
            "1.4 L/100 km",
            "1.3 L/100 km (2WD), 1.9 L/100 km (AWD)",
          ],
          [
            "Electric motor",
            "150 kW / 310 Nm",
            "AWD: front 150 kW / 310 Nm, rear 113 kW / 210 Nm",
          ],
          ["Fast charging", "Not found", "40 kW, 30–80% in about 20 minutes"],
          ["Airbags", "8", "8"],
        ]}
        caption={
          'Makers\' right-hand-drive figures, read on 30 November and 22 December 2026. "Not found" means the pages we read do not state it.'
        }
      />

      <H2 id="fuel">Read the fuel figure with care</H2>

      <P>
        A plug-in hybrid's 1.3 or 1.4 L/100 km assumes the car starts the test
        with a charged battery. If you never plug it in, you will use much more.
        The useful question is how much of your daily driving fits inside the
        electric range, and both cars cover a typical commute.
      </P>

      <H2 id="petrol">Do not confuse it with the petrol Tiggo 7</H2>

      <P>
        The Tiggo 7 is also sold as a petrol car: a 1.5-litre turbo with 108 kW,
        a six-speed dual-clutch gearbox and 6.9 L/100 km. The names are close,
        the photographs are similar and the running costs are not. Check for
        "Super Hybrid" on the paperwork before you agree to anything.
      </P>

      <H2 id="who">Which one suits you</H2>

      <UL>
        <LI>
          <Strong>Steep, wet or unpaved roads:</Strong> Jaecoo J7 SHS AWD.
        </LI>
        <LI>
          <Strong>The longest electric range:</Strong> Jaecoo J7 SHS 2WD.
        </LI>
        <LI>
          <Strong>Two-wheel drive with a choice of two trims:</Strong> Chery
          Tiggo 7 Super Hybrid.
        </LI>
      </UL>

      <P>
        Both can be ordered in factory right-hand drive. You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        from both brands and see the landed figure for each before you choose.
      </P>

      <Disclaimer>
        Figures are the makers' own, from Chery's right-hand-drive model page,
        read on 30 November 2026, and Jaecoo's model page and specification
        sheet, read on 22 December 2026. Specifications differ by market.
        Confirm the exact car before you commit.
      </Disclaimer>
    </>
  );
}
