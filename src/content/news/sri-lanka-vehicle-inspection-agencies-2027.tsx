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

export default function SriLankaVehicleInspectionAgencies2027() {
  return (
    <>
      <Lead>
        Sri Lanka has approved <Strong>five more agencies</Strong> to inspect
        used vehicles before they are shipped. The notice from the Department of
        Imports and Exports Control covers six months from{" "}
        <Strong>1 January 2027</Strong>. The agencies add to those already
        approved and do not replace them.
      </Lead>

      <H2 id="the-list">Who they are and where they can inspect</H2>

      <Table
        head={["Agency", "Countries in the notice include"]}
        rows={[
          [
            "Intertek International",
            "114 listed, including Japan, the UK, the UAE, India, Thailand, Australia and New Zealand",
          ],
          ["Quality Inspection Services Inc. Japan", "Japan, the UK, the UAE"],
          [
            "EAA Company",
            "Japan, the UK, the UAE, New Zealand, Singapore, South Africa",
          ],
          [
            "JEVIC",
            "Japan, New Zealand, Australia, Singapore, the USA, Canada",
          ],
          [
            "Automotive Technical Service Europe",
            "Japan, the UK, India, Thailand, Italy, Spain",
          ],
        ]}
        caption={
          "Source: Department of Imports and Exports Control notice, read on 1 January 2027. The last three lists are longer in the notice."
        }
      />

      <H2 id="why-it-helps">It helps most outside Japan</H2>

      <P>
        Nearly all used cars in Sri Lanka come from Japan, where inspection was
        already easy to arrange. The change matters more for a car in the UK,
        Thailand, Australia or India, where there are now more agencies to ask.
      </P>

      <UL>
        <CheckLI>Ask at least two agencies for a price and a date.</CheckLI>
        <CheckLI>
          Get the certificate before the car is loaded, not after.
        </CheckLI>
        <CheckLI>
          Match the chassis number on the certificate, the invoice and the
          export papers.
        </CheckLI>
      </UL>

      <H2 id="the-risk">A wrong certificate is the importer’s problem first</H2>

      <P>
        A vehicle that breaks the import rules has to be re-exported within 90
        days at the importer’s cost. The department says the importer can then
        pursue the agency. That takes time and money, so check the agency’s
        approval and the car’s build month yourself. The{" "}
        <InlineLink href="/sri-lanka-vehicle-age-limit-calculator">
          age limit calculator
        </InlineLink>{" "}
        gives the last date it can ship.
      </P>

      <P>
        What an inspector looks at is in{" "}
        <InlineLink href="/blog/pre-shipment-inspection-for-used-cars">
          pre-shipment inspection for used cars
        </InlineLink>
        . The rest of the process is in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        The list was read on 1 January 2027 and approvals can be changed or
        revoked. Confirm the current notice before you book.
      </Disclaimer>
    </>
  );
}
