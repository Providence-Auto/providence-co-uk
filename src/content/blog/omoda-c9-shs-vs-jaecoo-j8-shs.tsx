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
// model page, read 30 November 2026, which publishes neither battery size
// nor dimensions.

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
            <Strong>Electric range:</Strong> 169 km NEDC for both; the Omoda is
            also rated at 149 km WLTP.
          </>,
          <>
            <Strong>Published detail:</Strong> the Omoda's maker gives battery,
            charging and dimensions, and the Jaecoo's page does not.
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict</H2>

      <P>
        Choose the Jaecoo J8 SHS if you need seven seats. Choose the Omoda C9
        SHS if five are enough and you want a car whose battery, charging time
        and size are fully published. On electric range and drivetrain layout
        the two are close enough that neither should decide it.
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
          ["Electric range (WLTP)", "149 km", "Not found"],
          ["Battery", "34 kWh NCM", "Not published on its page"],
          [
            "Fast charging",
            "70 kW, 30–80% in about 25 minutes",
            "Not published on its page",
          ],
          ["Combined output", "Not found", "315 kW / 580 Nm"],
          ["0–100 km/h", "4.9 s", "Not found"],
          [
            "Length and wheelbase",
            "4,775 mm, 2,800 mm",
            "Not published on its page",
          ],
          [
            "Luggage",
            "660 litres to the roof; 1,783 litres seats folded",
            "738 litres, third row folded",
          ],
        ]}
        caption="Makers' right-hand-drive figures, read on 30 November and 22 December 2026. The two luggage figures may be measured differently."
      />

      <H2 id="electric">What 149 km of electric driving is worth</H2>

      <P>
        Most plug-in hybrids cover a commute. These can cover several days
        between charges, which changes how you use one. At 6.6 kW the Omoda's
        battery takes about 5.5 hours to fill at home. Its fuel tank holds 70
        litres and it needs 95 octane, so check that grade is sold where you
        live.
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
          <Strong>You need battery size for a tax form:</Strong> Omoda C9 SHS,
          or get the Jaecoo's in writing first.
        </LI>
      </UL>

      <P>
        You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        from both brands. Ask for the missing Jaecoo figures with the quote, so
        that the comparison is complete before you decide.
      </P>

      <Disclaimer>
        Figures are the makers' own, from Omoda's right-hand-drive model page
        and specification sheet, read on 22 December 2026, and Jaecoo's model
        page, read on 30 November 2026. Specifications differ by market. Confirm
        the exact car before you commit.
      </Disclaimer>
    </>
  );
}
