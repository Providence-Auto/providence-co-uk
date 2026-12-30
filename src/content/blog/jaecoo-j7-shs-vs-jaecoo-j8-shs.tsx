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

// Jaecoo's right-hand-drive J7 SHS and J8 SHS pages and 2027 specification
// sheets, read 31 December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        Both are plug-in hybrid SUVs from Jaecoo with a 1.5-litre turbo engine.
        The J8 SHS is the family flagship with three rows. The J7 SHS is a
        shorter five-seater with a smaller battery. The extra seats are only
        part of the story.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Seats:</Strong> five in the J7, seven in the J8.
          </>,
          <>
            <Strong>Electric range (WLTP):</Strong> 90 km for the J7 2WD, 134 km
            for the J8.
          </>,
          <>
            <Strong>Towing:</Strong> 1,600 kg braked for the J8; 750 kg unbraked
            for the J7.
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict</H2>

      <P>
        Choose the Jaecoo J8 SHS if you need seven seats, tow a trailer or want
        to cover longer days on electricity. Choose the Jaecoo J7 SHS if five
        seats are enough. It is 320 mm shorter, much lighter, runs on ordinary
        petrol and comes with two-wheel drive if you want it.
      </P>

      <H2 id="table">Side by side</H2>

      <Table
        head={["", "Jaecoo J7 SHS", "Jaecoo J8 SHS"]}
        rows={[
          ["Seats", "5", "7"],
          ["Battery", "18.4 kWh LFP", "34 kWh NCM"],
          ["Electric range (WLTP)", "90 km (2WD)", "134 km"],
          ["Driven wheels", "Front, or all four", "All four"],
          ["Electric motors", "One (2WD) or two (AWD)", "Three"],
          ["Combined output", "Not found", "315 kW, 580 Nm"],
          [
            "DC charging, 30–80%",
            "20 minutes at up to 40 kW",
            "25 minutes at up to 70 kW",
          ],
          ["Recommended petrol", "91 RON or higher", "95 RON or higher"],
          ["Towing, braked trailer", "Not found", "1,600 kg"],
          ["Unladen weight", "1,794 kg (2WD), 1,923 kg (AWD)", "2,275 kg"],
          ["Length and wheelbase", "4,500 mm, 2,672 mm", "4,820 mm, 2,820 mm"],
        ]}
        caption={
          'Jaecoo\'s right-hand-drive pages and 2027 specification sheets, read on 31 December 2026. "Not found" means the pages we read do not state it.'
        }
      />

      <H2 id="third-row">What the third row leaves behind it</H2>

      <P>
        With all seven seats up, the J8 has 200 litres of space to the roof,
        about enough for a few shopping bags. That is normal for a car of this
        length. Most owners will keep the third row folded and enjoy 738 litres.
        If you will use seven seats every day, look at the space in person or on
        video before you import.
      </P>

      <H2 id="petrol">Check the petrol at your local station</H2>

      <P>
        Jaecoo recommends 95 RON for the J8 and accepts 91 RON for the J7. In
        towns where only regular petrol is sold, that is a practical reason to
        prefer the J7. It is an easy point to miss, because both cars are
        described as 1.5-litre turbo hybrids.
      </P>

      <H2 id="british">A longer-range J7 is on the way in Britain</H2>

      <P>
        Jaecoo's UK site lists a new Luxury+ grade of its smaller plug-in with a
        26.6 kWh battery and 79 miles of WLTP range, due at retailers early in
        2027. That is close to the J8 on electric distance. If five seats are
        enough and range is the reason you were looking at the J8, ask about
        that version first.
      </P>

      <UL>
        <LI>
          <Strong>Six or seven people, or a trailer:</Strong> J8 SHS.
        </LI>
        <LI>
          <Strong>Up to five people, tight parking:</Strong> J7 SHS 2WD.
        </LI>
        <LI>
          <Strong>Up to five people on rough roads:</Strong> J7 SHS AWD.
        </LI>
      </UL>

      <P>
        You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        in either size, with the drivetrain and seat count named on the quote.
      </P>

      <Disclaimer>
        Figures are the makers' own, from Jaecoo's right-hand-drive pages and
        specification sheets, read on 31 December 2026. Specifications differ by
        market. Confirm the exact car before you commit.
      </Disclaimer>
    </>
  );
}
