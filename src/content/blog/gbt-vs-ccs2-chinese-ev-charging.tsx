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
} from "@/components/blog/prose";

// UK Alternative Fuels Infrastructure Regulations 2017 (SI 2017/897),
// Schedule; Delegated Regulation (EU) 2025/656 (Annex II to Regulation (EU)
// 2023/1804); Hong Kong Transport Department paper on charging in the
// Mainland; all read 31 December 2026. Sockets from BYD's Sealion 7, Sealion
// 6 and Shark 6 brochures, read 30 November 2026.

export default function Body() {
  return (
    <>
      <Lead>
        Two examples of the same Chinese electric car can have different
        sockets. A car built for China carries China's own GB/T sockets. A car
        built for Europe, Hong Kong or another right-hand-drive export market
        normally carries Type 2 and CCS2. Get the wrong one and the car will not
        plug into the chargers where you live.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>GB/T</Strong> is China's national standard.{" "}
            <Strong>Type 2 and CCS2</Strong> are used in the UK, the EU and Hong
            Kong.
          </>,
          <>
            The two are <Strong>not compatible</Strong> without a suitable
            adapter.
          </>,
          <>
            <Strong>UK and EU rules</Strong> require public chargers to offer
            Type 2 or CCS2, not GB/T.
          </>,
          <>
            The socket follows <Strong>the market the car was built for</Strong>
            , not the badge.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>

      <P>
        A Chinese electric car built for China uses GB/T sockets, and one built
        for right-hand-drive export markets normally uses Type 2 for home
        charging and CCS2 for fast charging. They do not fit each other's
        chargers. Before you import one, ask for a photograph of the open
        sockets and the standard in writing.
      </P>

      <H2 id="standards">Which plug is used where</H2>

      <Table
        head={["Place", "Home and slow charging", "Fast charging", "Source"]}
        rows={[
          [
            "Mainland China",
            "GB/T 20234",
            "GB/T 20234",
            "Hong Kong Transport Department",
          ],
          [
            "Hong Kong",
            "Type 2 on most cars",
            "CCS2 on most cars",
            "Hong Kong Transport Department",
          ],
          [
            "United Kingdom",
            "Type 2",
            'CCS2 ("Combo 2")',
            "SI 2017/897, Schedule",
          ],
          [
            "EU, including Ireland, Malta and Cyprus",
            "Type 2",
            'CCS2 ("Combo 2")',
            "Delegated Regulation (EU) 2025/656",
          ],
        ]}
        caption="The UK and EU rows are what public chargers must offer as a minimum. Read on 31 December 2026."
      />

      <P>
        Some countries have no such rule, and their charging networks are still
        small. If yours is not in the table, ask the network you would use which
        connectors it has fitted before you choose a car.
      </P>

      <H2 id="cars">What the makers list on right-hand-drive cars</H2>

      <Table
        head={["Car", "Fast charging", "Home charging"]}
        rows={[
          ["BYD Sealion 7", "CCS2, up to 150 kW", "Type 2, 11 kW"],
          ["BYD Sealion 6", "CCS2, 18 kW", "Type 2, 6.6 kW"],
          ["BYD Shark 6", "CCS2, up to 55 kW", "Type 2"],
        ]}
        caption="BYD's right-hand-drive brochures, read on 30 November 2026."
      />

      <P>
        These are factory right-hand-drive cars, built for markets that use Type
        2 and CCS2. A left-hand-drive car built for China and converted later is
        a different car with different sockets.
      </P>

      <H2 id="adapters">What an adapter can and cannot do</H2>

      <P>
        An adapter changes the shape of the plug. The car and the charger also
        have to understand each other, agree a voltage and lock safely, and GB/T
        and CCS2 handle that differently. Some adapters work with some cars at
        some chargers. That is a weak basis for a car you will charge every
        week.
      </P>

      <H2 id="check">Four checks before you commit</H2>

      <OL>
        <LI>Ask for a photo of the sockets with the flap open.</LI>
        <LI>Ask which market the car was built for.</LI>
        <LI>Get the standard named in writing: Type 2 and CCS2, or GB/T.</LI>
        <LI>
          Compare it with your home charger and the public network you will use.
        </LI>
      </OL>

      <P>
        The socket is one of several checks. Our list of{" "}
        <InlineLink href="/blog/checks-before-importing-a-chinese-ev">
          checks before importing a Chinese EV
        </InlineLink>{" "}
        covers approval, warranty and servicing. When they are done, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        in the factory right-hand-drive specification.
      </P>

      <Disclaimer>
        Read on 31 December 2026: the UK Alternative Fuels Infrastructure
        Regulations 2017, Delegated Regulation (EU) 2025/656 and a Hong Kong
        Transport Department paper on charging in the Mainland. Sockets are from
        BYD's brochures, read on 30 November 2026. Confirm the sockets on your
        exact car, and have home charging fitted by a qualified electrician.
      </Disclaimer>
    </>
  );
}
