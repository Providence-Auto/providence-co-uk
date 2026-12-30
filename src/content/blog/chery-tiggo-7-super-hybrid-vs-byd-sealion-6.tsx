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

// Chery's right-hand-drive Tiggo 7 Super Hybrid page and 2026 specification
// sheet, and BYD's right-hand-drive Sealion 6 page, read 31 December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        Chery and BYD both build plug-in hybrid SUVs in right-hand drive around
        a 1.5-litre petrol engine. In their simplest versions they are
        remarkably alike. The difference is where each range stops.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Level on electric range:</Strong> Tiggo 7 Super Hybrid, 93
            km, and Sealion 6 Essential, 92 km (NEDC).
          </>,
          <>
            <Strong>Longest electric range:</Strong> Sealion 6 Dynamic Extended,
            140 km.
          </>,
          <>
            <Strong>All-wheel drive:</Strong> Sealion 6 Premium Extended only.
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict</H2>

      <P>
        Choose the Chery Tiggo 7 Super Hybrid if you want a shorter car with a
        well-equipped entry grade and can charge most nights. Choose the BYD
        Sealion 6 if you want a longer electric range, more room or all-wheel
        drive, none of which Chery offers on this model.
      </P>

      <H2 id="table">Side by side</H2>

      <Table
        head={[
          "",
          "Tiggo 7 Super Hybrid",
          "Sealion 6 Essential",
          "Sealion 6 Dynamic Extended",
          "Sealion 6 Premium Extended",
        ]}
        rows={[
          ["Battery", "18.4 kWh", "18.3 kWh", "26.6 kWh", "26.6 kWh"],
          ["Electric range (NEDC)", "93 km", "92 km", "140 km", "128 km"],
          ["Driven wheels", "Front", "Front", "Front", "All four"],
          [
            "Power",
            "150 kW motor; combined figure not found",
            "160 kW combined",
            "160 kW combined",
            "253 kW combined",
          ],
          ["0–100 km/h", "Not found", "8.5 s", "8.9 s", "5.5 s"],
          ["Fuel tank", "60 litres", "60 litres", "60 litres", "60 litres"],
          ["Length", "4,535 mm", "4,775 mm", "4,775 mm", "4,775 mm"],
        ]}
        caption={
          "Makers' right-hand-drive pages and Chery's specification sheet, read on 31 December 2026. \"Not found\" means the pages we read do not state it."
        }
      />

      <H2 id="entry">The entry grades are closer than the badges suggest</H2>

      <P>
        Compare the Super Hybrid Urban with the Sealion 6 Essential and you find
        near-identical batteries, electric ranges and tanks. The Chery has
        synthetic leather, twin 12.3-inch screens and eight airbags. The BYD has
        a longer body and publishes its acceleration. At this level, let size
        and the landed figure decide.
      </P>

      <H2 id="extended">What BYD's bigger battery is for</H2>

      <P>
        The Extended grades add 47 km of rated electric range over the Chery.
        That matters if your round trip is longer than about 60 km, where the
        smaller batteries would start the engine on the way home. If your trips
        are shorter, you would carry the extra battery without using it.
      </P>

      <UL>
        <LI>
          <Strong>Short commute, tight parking:</Strong> Tiggo 7 Super Hybrid.
        </LI>
        <LI>
          <Strong>Longer commute on electricity:</Strong> Sealion 6 Dynamic
          Extended.
        </LI>
        <LI>
          <Strong>Loose or steep roads:</Strong> Sealion 6 Premium Extended.
        </LI>
      </UL>

      <P>
        You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        from both makers with the grade fixed on the quote. Check first how your
        country taxes plug-in hybrids, because engine size and emissions are
        treated differently from place to place.
      </P>

      <Disclaimer>
        Figures are the makers' own, from Chery's and BYD's right-hand-drive
        pages, read on 31 December 2026. Specifications differ by market.
        Confirm the exact car before you commit.
      </Disclaimer>
    </>
  );
}
