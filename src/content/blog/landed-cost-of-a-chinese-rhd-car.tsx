import {
  Callout,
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

// The Australian and New Zealand export rules from the ATO and Inland
// Revenue, read 30 November 2026.

export default function Body() {
  return (
    <>
      <Lead>
        The landed cost of a car is everything it takes to get it from a dealer
        abroad to your own registration plate. For a Chinese RHD car bought in
        Australia or New Zealand, the lines fall into three groups — at source,
        on the voyage and at your end — and each is paid to someone different.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>At source:</Strong> the car, bought for export, without the
            local GST an export leaves behind.
          </>,
          <>
            <Strong>On the voyage:</Strong> freight to your port and marine
            cover.
          </>,
          <>
            <Strong>At your end:</Strong> duty at your rate for a China-built
            car, VAT or GST, registration tax and clearance — paid in your name.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>
      <P>
        The landed cost of a Chinese RHD car is the export price of the car,
        plus freight and marine cover to your port, plus the import duty, VAT or
        GST, registration tax and clearance and port charges in your own
        country. Only the last group depends on where you live — and on the car
        being China-built.
      </P>

      <H2 id="source">At source: the car, ex-GST</H2>
      <P>
        In Australia, goods exported within 60 days of payment or invoice are
        GST-free (ATO), and luxury car tax doesn't apply to a car exported as a
        GST-free export. In New Zealand, exported goods can be zero-rated for
        GST if they leave within 28 days (Inland Revenue). So the car's price
        for export is set without the local consumption tax a local buyer pays.
        Export clearance in the source country is a cost of this stage too.
      </P>

      <H2 id="voyage">The voyage: freight and marine cover</H2>
      <P>
        Sea freight, RoRo or container, to your destination port, and marine
        insurance for the voyage. Together with the car, this is the CNF price —
        cost and freight — to your port.
      </P>

      <H2 id="destination">At your end: duty, tax and registration</H2>
      <Table
        head={["Line", "Paid to", "Depends on"]}
        rows={[
          [
            "Import duty",
            "Your customs authority",
            "Your rate for a China-built car of that type",
          ],
          [
            "Any extra duty on Chinese EVs",
            "Your customs authority",
            "In the EU, the countervailing duty by maker",
          ],
          [
            "VAT or GST",
            "Your customs or tax authority",
            "Your rate, usually on the value plus duty",
          ],
          [
            "Registration tax",
            "Your registration authority",
            "Your country's rules (for example, VRT in Ireland)",
          ],
          [
            "Clearance and port charges",
            "Your agent and the port",
            "The port and the agent you use",
          ],
        ]}
      />

      <H2 id="example">A worked structure, without invented numbers</H2>
      <OL>
        <LI>
          The export price of the car, without Australian or New Zealand GST.
        </LI>
        <LI>Plus freight and marine cover: the CNF price to your port.</LI>
        <LI>Plus import duty at your rate for a China-built car.</LI>
        <LI>Plus VAT or GST at your rate, on the base your country sets.</LI>
        <LI>Plus registration tax, clearance and port charges.</LI>
      </OL>
      <Callout title="Why no figures here" tone="sky">
        Every line after the first depends on your country, the car's powertrain
        and its value, so an example with made-up numbers would be wrong for
        almost every reader. A landed quote fills the lines in for one car, to
        one port, before you commit.
      </Callout>
      <P>
        Our cost guides for{" "}
        <InlineLink href="/blog/cost-to-import-a-car-from-australia">
          Australia
        </InlineLink>{" "}
        and{" "}
        <InlineLink href="/blog/cost-to-import-a-car-from-new-zealand">
          New Zealand
        </InlineLink>{" "}
        go through the source-side lines in more detail. When you are ready, you
        can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import a Chinese RHD car
        </InlineLink>{" "}
        with every line itemised first.
      </P>

      <Disclaimer>
        The export rules were read at the ATO and Inland Revenue on 30 November
        2026. Duty, VAT and registration taxes are set by your own country;
        confirm them for your exact car before you commit.
      </Disclaimer>
    </>
  );
}
