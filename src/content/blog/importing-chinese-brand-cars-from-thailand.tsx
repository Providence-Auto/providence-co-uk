import {
  Disclaimer,
  H2,
  InlineLink,
  KeyTakeaways,
  Lead,
  LI,
  P,
  Strong,
  UL,
} from "@/components/blog/prose";

// BYD's Rayong plant as reported by the Bangkok Post and Nation Thailand in
// July 2024; the EU origin wording from Regulation (EU) 2024/2754.

export default function Body() {
  return (
    <>
      <Lead>
        Chinese brands no longer build every right-hand-drive car in China. BYD
        opened a car plant in Thailand in 2024, and a Chinese-brand car built
        there can be a different customs case from the same model built in
        China. That difference is about origin, and it is worth understanding
        before you choose where to import from.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            BYD's plant in <Strong>Rayong, Thailand</Strong> builds
            right-hand-drive cars, according to the Bangkok Post and Nation
            Thailand.
          </>,
          <>
            Duty is charged on <Strong>origin</Strong>, and a car's origin is
            decided by your country's rules of origin.
          </>,
          <>
            Ask for the{" "}
            <Strong>build country and the certificate of origin</Strong> before
            you commit.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>
      <P>
        You can import Chinese-brand cars built in Thailand, but check where the
        exact car was built. A Chinese brand is not the same as a Chinese-origin
        car, and the duty at your border follows origin.
      </P>

      <H2 id="rayong">BYD's plant in Rayong</H2>
      <P>
        The Bangkok Post and Nation Thailand reported in July 2024 that BYD
        opened a car plant in the WHA Rayong 36 industrial estate in Rayong
        province — its first in South-East Asia — built to make right-hand-drive
        cars for Thailand and for export, with the Dolphin as the first model
        off the line. Thailand drives on the left, so its domestic market is
        right-hand drive.
      </P>

      <H2 id="origin">Origin decides the duty</H2>
      <P>
        Import duty is charged on a car's origin, and the rules that decide it
        are set by the importing country. The European Union's countervailing
        duty on battery-electric cars, for example, applies to cars "originating
        in the People's Republic of China" (Regulation (EU) 2024/2754) — so
        whether a Thai-built car falls under it depends on whether it counts as
        Chinese or Thai origin under the EU's rules. The same question arises,
        under different rules, in every country.
      </P>

      <H2 id="check">What to check before you commit</H2>
      <UL>
        <LI>
          <Strong>The build country</Strong> of the exact car, from its
          documents.
        </LI>
        <LI>
          <Strong>The certificate of origin</Strong> the exporter can supply.
        </LI>
        <LI>
          <Strong>Your country's rate</Strong> for a car of that origin and
          powertrain.
        </LI>
      </UL>
      <P>
        For the Australian and New Zealand route, where the cars are China-built
        and the duty is simpler to predict, see{" "}
        <InlineLink href="/blog/where-chinese-rhd-cars-are-cheapest">
          where Chinese RHD cars are cheapest to import from
        </InlineLink>
        . When you have the car in mind, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        with the origin and duty confirmed in the landed figure first.
      </P>

      <Disclaimer>
        BYD's Rayong plant as reported by the Bangkok Post and Nation Thailand
        (July 2024), not confirmed by BYD here; the EU wording from Regulation
        (EU) 2024/2754, read 30 November 2026. Rules of origin are set by each
        importing country; confirm the origin and the duty for your exact car.
      </Disclaimer>
    </>
  );
}
