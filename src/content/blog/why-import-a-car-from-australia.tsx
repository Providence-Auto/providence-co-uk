import {
  Disclaimer,
  H2,
  InlineLink,
  KeyTakeaways,
  Lead,
  P,
  Strong,
} from "@/components/blog/prose";

// The tax rules from the ABF and the ATO, read 30 November 2026; ports and
// transit as our Australia page states them.

export default function Body() {
  return (
    <>
      <Lead>
        Australia is a large right-hand-drive car market, with a broad new-car
        range and a deep used market. For a buyer in another country that drives
        on the left, five things make it worth considering as the place to
        import from.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            Australia <Strong>drives on the left</Strong>; its cars are
            right-hand drive.
          </>,
          <>
            Its new-car market includes <Strong>Chinese brands</Strong> in
            right-hand drive.
          </>,
          <>
            An export within 60 days is <Strong>GST-free</Strong>, and free of
            luxury car tax.
          </>,
          <>
            A national register shows{" "}
            <Strong>finance owing and write-offs</Strong>.
          </>,
          <>
            <Strong>Five loading ports</Strong> serve Oceania, Asia, Africa and
            Europe.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>
      <P>
        It makes sense to import a car from Australia when you want a
        right-hand-drive car the market offers — new or used — because the cars
        are built for a left-driving country, an export leaves Australia's GST
        and luxury car tax behind, and the car can ship from five ports.
      </P>

      <H2 id="rhd">1. It drives on the left</H2>
      <P>
        Australian cars are right-hand drive, built to Australian Design Rules,
        so the steering, lights and controls are where a driver in another
        left-driving country expects them.
      </P>

      <H2 id="range">2. A wide new-car market</H2>
      <P>
        Alongside the Japanese, Korean and European brands, Australia sells
        right-hand-drive models from Chinese brands including BYD, Chery, Geely,
        Jaecoo, Omoda, Xpeng and Zeekr. Chinese-built cars enter Australia free
        of duty (Customs Tariff Schedule 12), against a 5% general rate. See{" "}
        <InlineLink href="/blog/why-chinese-cars-are-cheaper-in-australia">
          why Chinese cars cost less in Australia
        </InlineLink>
        .
      </P>

      <H2 id="tax">3. Export taxes stay behind</H2>
      <P>
        The ATO treats goods exported within 60 days of payment or invoice as
        GST-free, and lists "a car exported as a GST-free export" among the
        cases where luxury car tax — 33% of the value above the threshold —
        doesn't apply. Your own duty and tax are paid when the car arrives.
      </P>

      <H2 id="checks">4. A national finance and write-off register</H2>
      <P>
        For a used car, Australia's Personal Property Securities Register shows
        finance owing and write-off and stolen markers against the VIN, so
        problems can be found before money moves. Our guide to{" "}
        <InlineLink href="/blog/how-to-import-a-car-from-australia">
          importing a car from Australia
        </InlineLink>{" "}
        covers the checks in order.
      </P>

      <H2 id="ports">5. Five ports and the routes from them</H2>
      <P>
        Cars ship from Sydney, Melbourne, Brisbane, Fremantle and Adelaide,
        roughly 2–4 weeks across Oceania and 4–7 weeks to Africa and Europe.
        When you have a car in mind, you can{" "}
        <InlineLink href="/import-cars-from/australia">
          import a car from Australia
        </InlineLink>{" "}
        with the landed figure worked out before you commit.
      </P>

      <Disclaimer>
        The tax rules were read at the ABF Customs Tariff and the ATO on 30
        November 2026. Transit times are typical and vary by sailing. Your own
        country's duty, tax and registration rules apply when the car arrives.
      </Disclaimer>
    </>
  );
}
