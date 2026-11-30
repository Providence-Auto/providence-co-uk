import {
  Disclaimer,
  H2,
  InlineLink,
  KeyTakeaways,
  Lead,
  P,
  Strong,
} from "@/components/blog/prose";

// The tax rules from New Zealand Customs and Inland Revenue, read 30
// November 2026; ports and transit as our New Zealand page states them.

export default function Body() {
  return (
    <>
      <Lead>
        New Zealand is a small car market, and an unusually open one: no customs
        duty on passenger cars, a steady flow of ex-Japan used cars and a
        growing range of new Chinese brands. For a buyer in another country that
        drives on the left, five things make it worth considering.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            New Zealand <Strong>drives on the left</Strong>; its cars are
            right-hand drive.
          </>,
          <>
            Passenger cars enter it at <Strong>no duty</Strong>, whatever their
            origin.
          </>,
          <>
            An export can be <Strong>zero-rated for GST</Strong> within 28 days.
          </>,
          <>
            It sells <Strong>new Chinese brands</Strong> and holds{" "}
            <Strong>ex-Japan</Strong> used stock.
          </>,
          <>
            <Strong>Three ports</Strong> serve the Pacific, Asia, Africa and the
            UK.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>
      <P>
        It makes sense to import a car from New Zealand when it has the
        right-hand-drive car you want, because no import duty was ever added to
        its price there, an export can leave New Zealand's GST behind, and the
        car can ship from Auckland, Tauranga or Lyttelton.
      </P>

      <H2 id="rhd">1. It drives on the left</H2>
      <P>
        New Zealand's cars, new and used, are right-hand drive, with the
        controls where a driver in another left-driving country expects them.
      </P>

      <H2 id="duty">2. No duty on passenger cars</H2>
      <P>
        New Zealand Customs' Working Tariff Document lists passenger cars at a
        normal tariff of Free, whatever their origin — so a car's New Zealand
        price has no import duty built into it.
      </P>

      <H2 id="gst">3. GST is zero-rated on export</H2>
      <P>
        Inland Revenue lists exported goods among zero-rated supplies — GST at
        0% — provided goods entered for export leave within 28 days of the time
        of supply. Your own duty and tax are paid when the car arrives.
      </P>

      <H2 id="stock">4. New Chinese brands and ex-Japan stock</H2>
      <P>
        New: Jaecoo, Omoda and Xpeng sell right-hand-drive models there — see{" "}
        <InlineLink href="/blog/why-chinese-cars-are-cheaper-in-new-zealand">
          why Chinese cars cost less in New Zealand
        </InlineLink>
        . Used: New Zealand's used market includes ex-Japan cars that have
        already passed its entry certification — our comparison of{" "}
        <InlineLink href="/blog/new-zealand-vs-japan-for-used-imports">
          New Zealand and Japan for used imports
        </InlineLink>{" "}
        weighs the two.
      </P>

      <H2 id="ports">5. Three ports and the routes from them</H2>
      <P>
        Cars ship from Auckland, Tauranga and Lyttelton, roughly 2–3 weeks to
        Australia and the Pacific and 5–8 weeks further afield. When you have a
        car in mind, you can{" "}
        <InlineLink href="/import-cars-from/new-zealand">
          import a car from New Zealand
        </InlineLink>{" "}
        with the landed figure worked out before you commit.
      </P>

      <Disclaimer>
        The tax rules were read at New Zealand Customs (Working Tariff Document,
        effective 20 October 2026) and Inland Revenue (updated 22 June 2026) on
        30 November 2026. Transit times are typical and vary by sailing. Your
        own country's duty, tax and registration rules apply when the car
        arrives.
      </Disclaimer>
    </>
  );
}
