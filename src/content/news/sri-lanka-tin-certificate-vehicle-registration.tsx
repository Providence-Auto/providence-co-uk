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

export default function SriLankaTinCertificateVehicleRegistration() {
  return (
    <>
      <Lead>
        The rule that you must show a <Strong>TIN certificate</Strong> to
        register a vehicle in Sri Lanka now starts on{" "}
        <Strong>1 April 2027</Strong>. It was due on 1 November 2026. Importers
        should not wait, because a vehicle brought in from abroad already needs
        its owner’s taxpayer number.
      </Lead>

      <H2 id="two-rules">There are two rules, and only one was delayed</H2>

      <Table
        head={["", "Import regulations", "TIN certificate rule"]}
        rows={[
          [
            "What you provide",
            "An affidavit that includes your TIN",
            "The TIN certificate",
          ],
          [
            "Who it covers",
            "Anyone registering an imported vehicle",
            "Anyone doing one of eight transactions",
          ],
          ["In force", "Since 2025", "From 1 April 2027"],
        ]}
        caption={
          "Sources: Regulations No. 01 of 2025, and the Inland Revenue Department’s notices of 2026."
        }
      />

      <P>
        The department said demand for certificates was the reason for the
        delay. It described the rule as postponed and not cancelled.
      </P>

      <H2 id="why-early">The 90-day clock does not wait for a tax number</H2>

      <P>
        An imported vehicle has to be registered within 90 days of its Customs
        declaration. If the TIN is missing on day 89, a late fee of 3% of the
        CIF value starts two days later. Put your dates into the{" "}
        <InlineLink href="/sri-lanka-vehicle-registration-late-fee-calculator">
          late fee calculator
        </InlineLink>
        .
      </P>

      <UL>
        <CheckLI>Apply for the TIN before you open a letter of credit.</CheckLI>
        <CheckLI>
          Make sure the name matches your identity card and the import papers.
        </CheckLI>
        <CheckLI>
          Save the certificate, and a printout of the online check.
        </CheckLI>
      </UL>

      <P>
        You also need a TIN to pay a seller in advance, because the bank reports
        it to Customs. See{" "}
        <InlineLink href="/latest-news/sri-lanka-import-advance-payment-rules">
          the advance payment rules
        </InlineLink>
        . The full file is in{" "}
        <InlineLink href="/blog/sri-lanka-car-import-documents-explained">
          Sri Lanka car import documents
        </InlineLink>
        , and the other rules are in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        The date was checked on 1 January 2027 and has already moved once.
        Confirm it with the Inland Revenue Department and the Department of
        Motor Traffic.
      </Disclaimer>
    </>
  );
}
