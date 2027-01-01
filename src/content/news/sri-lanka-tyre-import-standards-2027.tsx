import {
  CheckLI,
  Disclaimer,
  H2,
  InlineLink,
  Lead,
  P,
  Strong,
  Table,
  UL,
} from "@/components/blog/prose";

export default function SriLankaTyreImportStandards2027() {
  return (
    <>
      <Lead>
        Passenger car tyres landing in Sri Lanka from{" "}
        <Strong>1 January 2027</Strong> must meet a local standard called{" "}
        <Strong>SLS 1212</Strong>. Tyres for three-wheelers must meet SLS 1347.
        The requirement is in Gazette Extraordinary 2508/27 of 1 October 2026,
        made under the Imports and Exports (Control) Act.
      </Lead>

      <H2 id="what-it-covers">Two tariff lines were added</H2>

      <Table
        head={["Tyre", "Tariff code", "Standard"]}
        rows={[
          ["Passenger car", "4011.10.90", "SLS 1212"],
          ["Three-wheeler, pneumatic", "4011.90.10", "SLS 1347"],
        ]}
        caption={
          "Source: Gazette Extraordinary 2508/27, as reported by Newswire."
        }
      />

      <P>
        The date that counts is arrival at the port or airport. An order placed
        in September is covered if the ship came in this month.
      </P>

      <H2 id="the-row">
        Lawmakers asked whether local makers can fill the gap
      </H2>

      <P>
        Parliament’s Committee on Public Finance questioned the rule on 5
        November 2026. Officials said local capacity was{" "}
        <Strong>2.398 million</Strong> car tyres a year. Output was 1.339
        million in 2024.
      </P>

      <P>
        Only eight of 18 registered tyre makers produce new pneumatic tyres, the
        committee heard. Members raised concerns about favouring a few
        companies, and asked for a joint report within two weeks. We have not
        seen that report published.
      </P>

      <H2 id="for-importers">What a vehicle importer should do</H2>

      <UL>
        <CheckLI>
          Check the tyres in the inspection report, and their production dates,
          before the car ships.
        </CheckLI>
        <CheckLI>
          Budget for replacements from local stock and not from a later
          shipment.
        </CheckLI>
        <CheckLI>
          Ask about any loose tyres in the car before it is loaded. They may be
          treated as goods.
        </CheckLI>
      </UL>

      <P>
        Batteries also got a rule of their own this month, covered in{" "}
        <InlineLink href="/latest-news/sri-lanka-battery-import-levy-2027">
          the battery levy change
        </InlineLink>
        . A used car needs its own certificate before shipping, from{" "}
        <InlineLink href="/latest-news/sri-lanka-vehicle-inspection-agencies-2027">
          an approved inspection agency
        </InlineLink>
        . The rest is in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        The gazette is cited here through Newswire’s report. Confirm the tariff
        code and the standard with the Department of Imports and Exports Control
        before ordering.
      </Disclaimer>
    </>
  );
}
