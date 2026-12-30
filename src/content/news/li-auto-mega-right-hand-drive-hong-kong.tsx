import {
  Disclaimer,
  H2,
  InlineLink,
  KeyTakeaways,
  Lead,
  P,
  Strong,
  Table,
} from "@/components/blog/prose";
import { ConfirmedLedger } from "@/components/news/newsProse";

// Li Auto's release of 9 December 2026 (PR Newswire), GoAuto (8 September
// 2026) and paultan.org (10 November 2026), all read 31 December 2026. The
// currency band is the Hong Kong Monetary Authority's, read the same day.

export default function LiAutoMegaRightHandDriveHongKong() {
  return (
    <>
      <Lead>
        Li Auto launched its first right-hand-drive car, the electric MEGA
        people carrier, in Hong Kong on 9 December 2026 at{" "}
        <Strong>HK$1,048,800</Strong>. The company had built only
        left-hand-drive cars since it was founded in 2015. It names Singapore,
        Australia and New Zealand as later markets, without dates for any of
        them in the release.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            The MEGA is Li Auto&rsquo;s <Strong>first right-hand-drive</Strong>{" "}
            model, priced at HK$1,048,800 in Hong Kong.
          </>,
          <>
            A right-hand-drive electric SUV, the <Strong>Li i6</Strong>, is
            next.
          </>,
          <>
            Li Auto calls it an engineering programme,{" "}
            <Strong>not a simple conversion</Strong>.
          </>,
          <>
            Battery and range figures for the right-hand-drive car had{" "}
            <Strong>not been published</Strong> when we read the sources.
          </>,
        ]}
      />

      <H2 id="what-happened">What Li Auto launched</H2>
      <P>
        The launch came with Li Auto&rsquo;s first Hong Kong showroom, at
        MegaBox in Kowloon Bay. Its distributor there is Zung Fu Group, part of
        Jardine Matheson. The company says the right-hand-drive work covered
        mirrors, charging standards, safety certification, local rules and
        tropical climate calibration.
      </P>
      <P>
        The charging point matters. The motoring site paultan.org reported in
        November that right-hand-drive markets get an 11 kW charger and a CCS
        Type 2 port. Cars built for mainland China use a different standard, and
        our guide to{" "}
        <InlineLink href="/blog/gbt-vs-ccs2-chinese-ev-charging">
          GB/T and CCS2 plugs
        </InlineLink>{" "}
        explains why the two do not fit the same chargers.
      </P>

      <H2 id="next">Which countries come next?</H2>
      <Table
        head={["Market", "What has been said", "Source"]}
        rows={[
          ["Hong Kong", "MEGA on sale from 9 December 2026", "Li Auto release"],
          [
            "Singapore",
            "Distributor is Wearnes; sales and aftersales start in the first quarter of 2027",
            "paultan.org",
          ],
          [
            "Thailand",
            "Bookings and sales expected in the first quarter of 2027",
            "paultan.org, citing Autolife Thailand",
          ],
          [
            "Australia and New Zealand",
            "Named as further markets, with no date",
            "Li Auto release",
          ],
        ]}
        caption="Read on 31 December 2026. A market being named is not the same as a car being on sale there."
      />

      <H2 id="cost">What does it do to a landed cost?</H2>
      <P>
        Nothing yet, for a buyer outside Hong Kong. HK$1,048,800 is a local
        retail price, and the release does not say how much Hong Kong tax is in
        it. Hong Kong ended its{" "}
        <InlineLink href="/latest-news/hong-kong-ev-first-registration-tax-concession-ends">
          tax concession for electric private cars
        </InlineLink>{" "}
        on 31 March 2026, so do not treat the sticker as an export price.
      </P>
      <P>
        Currency adds a second step. The Hong Kong Monetary Authority keeps the
        Hong Kong dollar between HK$7.75 and HK$7.85 to one US dollar. If you
        pay in pounds or euros, the Hong Kong price moves for you as the US
        dollar does. A stronger US dollar makes the same car dearer.
      </P>

      <H2 id="applies">Does this apply to you?</H2>
      <P>
        It applies if you want a large electric people carrier with the steering
        wheel on the right and you live in one of the markets above. For
        everyone else, nothing changes: no import rule moved, and a car you
        already have on order is as legal to import as it was. Your own
        country&rsquo;s approval, age and tax rules still decide whether a MEGA
        could be registered.
      </P>

      <H2 id="timing">Move now or wait?</H2>
      <P>
        Wait. The right-hand-drive car&rsquo;s battery, range and warranty terms
        outside its launch markets are unknown, and more markets are due in
        2027. If you need a right-hand-drive Chinese car now, start from{" "}
        <InlineLink href="/blog/chinese-car-brands-that-build-right-hand-drive">
          the Chinese brands that already build them
        </InlineLink>
        .
      </P>

      <H2 id="selling">Is someone selling you something?</H2>
      <P>
        Li Auto is: most of what is known comes from its own launch release, and
        &ldquo;not a simple conversion&rdquo; is its description. We have no
        stake in this car. Li Auto is not among the makes on our page for people
        who{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>
        .
      </P>

      <ConfirmedLedger
        confirmed={[
          "The right-hand-drive MEGA launched in Hong Kong on 9 December 2026 at HK$1,048,800.",
          "It is Li Auto's first right-hand-drive model, and a right-hand-drive electric SUV follows.",
          "Li Auto names Singapore, Australia and New Zealand as further right-hand-drive markets.",
        ]}
        unconfirmed={[
          "Battery size, range and power of the right-hand-drive car.",
          "How much tax the Hong Kong price includes.",
          "Launch dates for Australia and New Zealand.",
          "Warranty and software support for a car taken to a country without a distributor.",
        ]}
      />

      <Disclaimer>
        Based on Li Auto&rsquo;s release of 9 December 2026, and on reporting by
        GoAuto and paultan.org, read on 31 December 2026. Prices, dates and
        specifications can change. Import and registration rules differ by
        country; confirm them with your own authority.
      </Disclaimer>
    </>
  );
}
