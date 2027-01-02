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

// Jaecoo J5 Hybrid specification sheet, read 22 December 2026; Jaecoo's
// right-hand-drive J7 SHS page and 2027 specification sheet, read 31
// December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        Jaecoo sells two hybrids that sound alike and work differently. The J5
        Hybrid never sees a charging cable. The J7 SHS can do a commute without
        petrol, provided someone plugs it in. Your parking space decides this
        more than your taste.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>J5 Hybrid:</Strong> no plug, 5.3 L/100 km, 165 kW.
          </>,
          <>
            <Strong>J7 SHS:</Strong> plug-in, about 100 km of electric range
            (NEDC), 2WD or AWD.
          </>,
          <>
            <Strong>All-wheel drive:</Strong> J7 SHS only.
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict</H2>

      <P>
        Choose the Jaecoo J5 Hybrid if you park on the street or have no socket,
        because it saves fuel without asking anything of you. Choose the Jaecoo
        J7 SHS if you can charge at home most nights, want electric commuting,
        or need the all-wheel-drive version for poor roads.
      </P>

      <H2 id="table">Side by side</H2>

      <Table
        head={["", "Jaecoo J5 Hybrid", "Jaecoo J7 SHS"]}
        rows={[
          ["Type", "Self-charging hybrid", "Plug-in hybrid"],
          ["Battery", "1.83 kWh", "18.4 kWh LFP"],
          [
            "Electric range",
            "Not a plug-in",
            "90 km WLTP; 100 km NEDC (2WD), 80 km NEDC (AWD)",
          ],
          [
            "Petrol engine",
            "1.5-litre turbo, 105 kW",
            "1.5-litre turbo, 105 kW",
          ],
          ["Driven wheels", "Front", "Front, or all four"],
          ["0–100 km/h", "7.9 s", "8.5 s (2WD)"],
          ["Fuel tank", "51 litres", "60 litres"],
          ["Length and wheelbase", "4,380 mm, 2,620 mm", "4,500 mm, 2,672 mm"],
          ["Boot", "480 litres", "500 litres"],
        ]}
        caption="Jaecoo's specification sheets, read on 22 and 31 December 2026. The WLTP figure is for the 2WD."
      />

      <H2 id="fuel">Why the fuel figures cannot be compared</H2>

      <P>
        The J5 is listed at 5.3 L/100 km and the J7 SHS at 1.3. The second
        number looks like a mistake, but it is how plug-in hybrids are tested:
        part of the test runs on electricity, and that part uses no petrol. If
        you never charge the J7, expect it to use far more than 1.3. The J5's
        figure does not depend on a socket at all.
      </P>

      <H2 id="same-engine">Same engine size, different job</H2>

      <P>
        Both cars use a 1.5-litre turbo engine rated at 105 kW. In the J5 the
        battery only smooths things out: it stores a little energy and gives it
        back seconds later. In the J7 the battery is a second fuel tank. That is
        why the J7 is heavier, and why it costs more effort to own well.
      </P>

      <P>
        In Britain the choice is wider, because Jaecoo also sells the larger car
        as a self-charging hybrid called the Jaecoo 7 SHS-H. If you see a J7
        described as a hybrid, check for a charging socket before you assume it
        is the plug-in.
      </P>

      <UL>
        <LI>
          <Strong>Street parking or a flat:</Strong> J5 Hybrid.
        </LI>
        <LI>
          <Strong>A driveway with a socket:</Strong> J7 SHS 2WD.
        </LI>
        <LI>
          <Strong>Farm tracks or snow:</Strong> J7 SHS AWD.
        </LI>
      </UL>

      <P>
        You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        of either type. Ask how each is taxed in your country, as a plug-in
        hybrid and a self-charging hybrid often fall in different bands.
      </P>

      <Disclaimer>
        Figures are the makers' own, from Jaecoo's specification sheets and
        right-hand-drive pages, read on 22 and 31 December 2026. Specifications
        differ by market. Confirm the exact car before you commit.
      </Disclaimer>
    </>
  );
}
