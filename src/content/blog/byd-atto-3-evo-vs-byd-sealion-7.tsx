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

// BYD's right-hand-drive Atto 3 EVO and Sealion 7 pages and Sealion 7
// brochure, read 31 December 2026.

export default function Body() {
  return (
    <>
      <Lead>
        It is natural to assume that BYD's larger electric SUV is the better one
        for distance. Read the makers' figures side by side and the smaller Atto
        3 EVO Premium comes out ahead on both range and charging.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Longest range:</Strong> Atto 3 EVO Premium, up to 510 km
            WLTP against 482 km.
          </>,
          <>
            <Strong>Fastest charging:</Strong> Atto 3 EVO Premium, up to 220 kW
            against 150 kW.
          </>,
          <>
            <Strong>Space, leather and all-wheel drive:</Strong> Sealion 7.
          </>,
        ]}
      />

      <H2 id="short-answer">The verdict</H2>

      <P>
        Choose the BYD Atto 3 EVO Premium if range, charging speed and easy
        parking are what you need, because it leads on all three. Choose the BYD
        Sealion 7 if you regularly carry adults in the back, want the leather
        cabin and Dynaudio sound, or need all-wheel drive with a longer body.
      </P>

      <H2 id="table">Side by side</H2>

      <Table
        head={[
          "",
          "Atto 3 EVO Premium",
          "Sealion 7 Premium",
          "Sealion 7 Performance",
        ]}
        rows={[
          ["Range (WLTP)", "Up to 510 km", "482 km", "456 km"],
          ["Battery", "74.88 kWh", "82.56 kWh", "82.56 kWh"],
          ["Power", "230 kW", "230 kW", "390 kW"],
          ["Driven wheels", "Rear", "Rear", "All four"],
          ["0–100 km/h", "5.5 s", "6.7 s", "4.5 s"],
          ["Peak DC charging", "220 kW", "150 kW", "150 kW"],
          ["Kerb weight", "1,880 kg", "2,225 kg", "2,340 kg"],
          [
            "Boot",
            "490 litres plus 101 in front",
            "500 litres plus 58 in front",
            "500 litres plus 58 in front",
          ],
          [
            "Length and wheelbase",
            "4,455 mm, 2,720 mm",
            "4,830 mm, 2,930 mm",
            "4,830 mm, 2,930 mm",
          ],
        ]}
        caption="BYD's right-hand-drive model pages and brochure, read on 31 December 2026. The Atto 3 EVO Dynamic has a smaller battery and a 420 km rating."
      />

      <H2 id="weight">Weight explains most of it</H2>

      <P>
        The Atto 3 EVO Premium and the Sealion 7 Premium have the same 230 kW
        and the same rear-wheel drive. The Sealion weighs 345 kg more, so it is
        over a second slower to 100 km/h and covers less distance from a bigger
        battery. The Atto 3 EVO also carries BYD's newer 800-volt electrical
        system, which is where its charging speed comes from.
      </P>

      <H2 id="space">What the extra length gives you</H2>

      <P>
        The Sealion 7 is 375 mm longer, but little of that goes to luggage: the
        main boots are 10 litres apart, and the Atto 3 EVO Premium has the
        larger front boot. The length goes into the wheelbase, which means
        legroom. Sit in the back of both if you can, or ask for a video of each,
        before choosing on boot figures.
      </P>

      <UL>
        <LI>
          <Strong>One or two people, long distances:</Strong> Atto 3 EVO
          Premium.
        </LI>
        <LI>
          <Strong>Four adults on most trips:</Strong> Sealion 7 Premium.
        </LI>
        <LI>
          <Strong>Loose or icy roads:</Strong> Sealion 7 Performance.
        </LI>
      </UL>

      <H2 id="british">British versions narrow the gap</H2>

      <P>
        In the UK, BYD sells an all-wheel-drive Atto 3 EVO, the Excellence,
        rated at 292 miles. It also sells a Sealion 7 Excellence with a 91.3 kWh
        battery, 230 kW charging and 312 miles, against 316 miles for the
        rear-drive Atto 3 EVO. So the smaller car still leads on range there, by
        very little, and the Sealion takes the lead on charging.
      </P>

      <P>
        You can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        like these from BYD's range and compare the landed figures for both at
        your own port.
      </P>

      <Disclaimer>
        Figures are the makers' own, from BYD's right-hand-drive model pages and
        brochure, read on 31 December 2026. Specifications differ by market.
        Confirm the exact car before you commit.
      </Disclaimer>
    </>
  );
}
