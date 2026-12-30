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

// Omoda C9 SHS: the maker's right-hand-drive model page and specification
// sheet, read 22 December 2026. Jaecoo J8 SHS: the maker's right-hand-drive
// model page and 2027 specification sheet, read 31 December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        The Omoda C9 SHS and the Jaecoo J8 SHS share a hybrid system in outline:
        a 1.5-litre turbo engine, three electric motors, a three-speed gearbox
        and all-wheel drive. Both claim 169 km of electric driving. One carries
        seven people.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Seats:</Strong> seven in the Jaecoo J8 SHS; no third row is
            listed for the Omoda C9 SHS.
          </>,
          <>
            <Strong>Electric range:</Strong> 169 km NEDC for both. On the
            stricter WLTP test, 149 km for the Omoda and 134 km for the Jaecoo.
          </>,
          <>
            <Strong>Battery and charging:</Strong> the same on paper, 34 kWh and
            up to 70 kW on a fast charger.
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict</H2>

      <P>
        Choose the Jaecoo J8 SHS if you need seven seats. Choose the Omoda C9
        SHS if five are enough and you want the shorter, longer-legged car: it
        goes about 15 km further on the WLTP test. Battery size and charging
        speed are the same, so neither should decide it.
      </P>

      <H2 id="table">Side by side</H2>

      <Table
        head={["", "Omoda C9 SHS", "Jaecoo J8 SHS"]}
        rows={[
          ["Seats", "No third row listed", "7"],
          [
            "Engine and motors",
            "1.5-litre turbo and three motors",
            "1.5-litre turbo and three motors",
          ],
          [
            "Drive",
            "All-wheel drive, three-speed hybrid gearbox",
            "All-wheel drive, three-speed hybrid gearbox",
          ],
          ["Electric range (NEDC)", "169 km", "Up to 169 km"],
          ["Electric range (WLTP)", "149 km", "134 km"],
          ["Battery", "34 kWh NCM", "34 kWh NCM"],
          [
            "Fast charging",
            "70 kW, 30–80% in about 25 minutes",
            "70 kW, 30–80% in about 25 minutes",
          ],
          ["Combined output", "Not found", "315 kW / 580 Nm"],
          ["0–100 km/h", "4.9 s", "Not found"],
          ["Length and wheelbase", "4,775 mm, 2,800 mm", "4,820 mm, 2,820 mm"],
          [
            "Luggage",
            "660 litres to the roof; 1,783 litres seats folded",
            "738 litres, third row folded; 200 litres with it up",
          ],
        ]}
        caption="Makers' right-hand-drive figures, read on 22 and 31 December 2026. Luggage is measured to the roof."
      />

      <H2 id="electric">What this much electric driving is worth</H2>

      <P>
        Most plug-in hybrids cover a commute. These can cover several days
        between charges, which changes how you use one. At 6.6 kW either battery
        takes about 5.5 hours to fill at home. Both have a 70-litre tank and
        need 95 octane petrol, so check that grade is sold where you live.
      </P>

      <H2 id="who">Which one suits you</H2>

      <UL>
        <LI>
          <Strong>Six or seven people:</Strong> Jaecoo J8 SHS.
        </LI>
        <LI>
          <Strong>Five people and a lot of luggage:</Strong> Omoda C9 SHS.
        </LI>
        <LI>
          <Strong>Towing:</Strong> the Jaecoo is listed at 1,600 kg braked and
          the Omoda at 1,500 kg.
        </LI>
      </UL>

      <P>
        You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        from both brands, with the seat count and the battery written on the
        quote.
      </P>

      <Disclaimer>
        Figures are the makers' own, from Omoda's right-hand-drive model page
        and specification sheet, read on 22 December 2026, and Jaecoo's model
        page and specification sheet, read on 31 December 2026. Specifications
        differ by market. Confirm the exact car before you commit.
      </Disclaimer>
    </>
  );
}
