import {
  Disclaimer,
  H2,
  InlineLink,
  Lead,
  P,
  Strong,
  Table,
} from "@/components/blog/prose";

export default function SriLankaVehicleRegistrationsNovember2026() {
  return (
    <>
      <Lead>
        Sri Lanka registered <Strong>41,768</Strong> vehicles in{" "}
        <Strong>November 2026</Strong>, the fewest since August 2025, according
        to HNB Stockbrokers. That was 11.9% below October and 30.9% below the
        peak of 60,444 in May.
      </Lead>

      <H2 id="the-types">Brand-new cars fell furthest</H2>

      <Table
        head={["November 2026", "Registered", "Change from October"]}
        rows={[
          ["All vehicles", "41,768", "Down 11.9%"],
          ["Brand-new cars", "411", "Down 19.9%"],
          ["Brand-new SUVs", "966", "Down 22.7%"],
        ]}
        caption={
          "HNB Stockbrokers, as reported by Daily FT on 17 December 2026."
        }
      />

      <P>
        JB Securities, which groups the same kind of data differently, counted
        42,697 vehicles and a fall of 10.4%. Its figures show 2,375 cars, of
        which <Strong>83% were used imports</Strong>. We do not add or average
        the two counts.
      </P>

      <H2 id="the-brands">Small used cars lead</H2>

      <P>
        On JB Securities’ count, the most registered used car brands were Suzuki
        with 818, Toyota with 514, Daihatsu with 350 and Nissan with 219. Among
        SUVs, Toyota led with 1,266 and Honda followed with 585.
      </P>

      <P>
        Small engines explain part of that. A petrol hybrid under 1,000cc pays a
        fixed Rs 1,810,900 of excise, and a 1,500cc one pays Rs 5,175,000.
        Compare any two in the{" "}
        <InlineLink href="/sri-lanka-vehicle-tax-comparison">
          vehicle tax comparison
        </InlineLink>
        .
      </P>

      <H2 id="reading-it">November came before the tax change</H2>

      <P>
        These registrations were made while the surcharge was in force. Some
        buyers may have been waiting for it to end. December and January will
        show whether they came back, now that{" "}
        <InlineLink href="/latest-news/sri-lanka-vehicle-excise-duty-january-2027">
          excise duty has gone up instead
        </InlineLink>
        .
      </P>

      <P>
        The Central Bank’s import figures point the same way, as covered in{" "}
        <InlineLink href="/latest-news/sri-lanka-vehicle-import-spending-november-2026">
          November’s import spending
        </InlineLink>
        . For the rules, read{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        Registration figures are the two firms’ own counts, as reported by the
        press. They can be revised.
      </Disclaimer>
    </>
  );
}
