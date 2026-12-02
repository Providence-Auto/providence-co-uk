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
  UL,
} from "@/components/blog/prose";

// Every rate and rule below was read at its primary source on 30 November
// 2026; the sources are listed in src/config/blog-chinese-rhd.ts.

export default function Body() {
  return (
    <>
      <Lead>
        Chinese brands now sell right-hand-drive cars new in markets that drive
        on the left, and Australia and New Zealand carry the widest ranges of
        them. A BYD, Jaecoo, Chery or Zeekr built for those markets can be
        bought there and shipped to your own port. This guide takes the steps in
        order, and explains the one point that decides most of the cost: the car
        is still Chinese when it reaches your border.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>BYD, Chery, Geely, Jaecoo, Omoda, Xpeng and Zeekr</Strong>{" "}
            each sell a right-hand-drive range new in Australia or New Zealand.
          </>,
          <>
            Australia charges <Strong>no duty on a Chinese-built car</Strong>{" "}
            (ABF Schedule 12), and New Zealand none on passenger cars at all.
          </>,
          <>
            An export from Australia within 60 days is <Strong>GST-free</Strong>
            , and luxury car tax doesn't apply to a GST-free export (ATO).
          </>,
          <>
            At your border the car is charged{" "}
            <Strong>your rate for a China-built car</Strong> — in Ireland,
            including the EU's extra duty on Chinese EVs.
          </>,
        ]}
      />

      <H2 id="short-answer">
        How importing a Chinese RHD car works, in one paragraph
      </H2>
      <P>
        To import a Chinese RHD car, choose the model in the right-hand-drive
        specification sold in Australia or New Zealand, confirm your country
        will register it and what duty it charges a China-built car, buy it from
        a dealer there for export, ship it under marine cover to your port, then
        clear it through customs, pay the duty and tax in your own name and
        register it. The price at source leaves the local taxes behind; the duty
        at your end does not change with where you bought it.
      </P>

      <H2 id="where-from">Where Chinese RHD cars come from</H2>
      <P>
        Most Chinese cars are built left-hand drive for China. The
        right-hand-drive versions are built for markets that drive on the left,
        and the two largest new-car markets of that kind with these brands on
        sale are Australia and New Zealand. The brands' own Australian and New
        Zealand sites list, among others:
      </P>
      <Table
        head={["Brand", "Right-hand-drive models on sale", "Market"]}
        rows={[
          ["BYD", "Shark 6, Sealion 7, Sealion 6, Atto 3 EVO", "Australia"],
          [
            "Chery",
            "Tiggo 4, Tiggo 4 Hybrid, Tiggo 7, Tiggo 7 Super Hybrid",
            "Australia",
          ],
          [
            "Geely",
            "EX2, EX5, Starray EM-i, Monjaro EM-i, Emgrand EM-i",
            "Australia",
          ],
          ["Jaecoo", "J5, J7, J7 SHS, J8 SHS", "Australia, New Zealand"],
          [
            "Omoda",
            "C5 and E5 (New Zealand); 9 SHS (both)",
            "New Zealand, Australia",
          ],
          ["Xpeng", "G6", "Australia, New Zealand"],
          ["Zeekr", "7X", "Australia"],
        ]}
        caption="From each brand's Australian or New Zealand site, read 30 November 2026."
      />

      <H2 id="steps">The steps, in order</H2>
      <OL>
        <LI>
          <Strong>Choose the exact car.</Strong> The model, the grade and the
          colour, in the specification sold in Australia or New Zealand.
        </LI>
        <LI>
          <Strong>Check your own country first.</Strong> Whether it will
          register the car, what approval it needs, and the duty and tax on a
          China-built car of that powertrain.
        </LI>
        <LI>
          <Strong>Agree the landed figure.</Strong> The price at source, freight
          and marine cover to your port, and the duty and tax you will pay on
          arrival.
        </LI>
        <LI>
          <Strong>Buy and inspect it.</Strong> The car is bought new from a
          dealer for export and inspected before the money moves.
        </LI>
        <LI>
          <Strong>Export and ship it.</Strong> Export clearance in Australia or
          New Zealand, then RoRo or container to your port.
        </LI>
        <LI>
          <Strong>Clear and register it.</Strong> The import entry, the duty and
          the registration are made in your name.
        </LI>
      </OL>

      <H2 id="origin">Why the car is still Chinese at your border</H2>
      <P>
        Import duty is charged on a car's origin — the country where it was made
        — not on the country it was bought in or shipped from. A BYD bought in
        Sydney is a China-built car when it lands in Mombasa or Dublin, so your
        country's rate for China-built cars applies. The European Union's
        countervailing duty on battery-electric cars, for example, applies to
        cars "originating in the People's Republic of China" (Regulation (EU)
        2024/2754): an Irish importer of a Chinese battery-electric car pays it
        whichever country the car came through.
      </P>
      <P>
        What buying in Australia or New Zealand changes is the price at source.
        Australia's duty-free entry for Chinese cars and both countries' GST
        rules for exports mean the price you start from carries none of their
        local import taxes. Our guide to{" "}
        <InlineLink href="/blog/where-chinese-rhd-cars-are-cheapest">
          where Chinese RHD cars are cheapest to import from
        </InlineLink>{" "}
        takes those layers one by one.
      </P>

      <H2 id="costs">What you pay, and to whom</H2>
      <UL>
        <LI>
          <Strong>At source:</Strong> the car, bought for export, plus export
          clearance.
        </LI>
        <LI>
          <Strong>The voyage:</Strong> sea freight to your port and marine
          cover.
        </LI>
        <LI>
          <Strong>At your end, to your own authorities:</Strong> import duty at
          your rate for a China-built car, VAT or GST, any registration tax, and
          the port and clearance charges.
        </LI>
      </UL>
      <P>
        When you have a model in mind, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import a Chinese RHD car
        </InlineLink>{" "}
        with the landed figure worked out before you commit.
      </P>

      <H2 id="mistakes">The mistakes that cost the most</H2>
      <UL>
        <LI>
          <Strong>Assuming Australia's zero duty travels with the car.</Strong>{" "}
          It doesn't: your country's rate for a China-built car applies.
        </LI>
        <LI>
          <Strong>Skipping the approval check.</Strong> A car built for
          Australia is built to Australian rules, not to yours.
        </LI>
        <LI>
          <Strong>Comparing prices on different bases.</Strong> A price with GST
          in it and a price without it are not the same number.
        </LI>
        <LI>
          <Strong>Not reading the warranty.</Strong> A manufacturer's warranty
          is written for the market the car was sold in.
        </LI>
      </UL>

      <Disclaimer>
        Rates and rules were read at their official sources on 30 November 2026
        — the Australian Border Force Customs Tariff, the Australian Taxation
        Office, New Zealand Customs and Commission Implementing Regulation (EU)
        2024/2754 — and change. Confirm your own case with the authority in your
        country before you commit.
      </Disclaimer>
    </>
  );
}
