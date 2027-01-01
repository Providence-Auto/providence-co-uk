import {
  CheckLI,
  Disclaimer,
  H2,
  InlineLink,
  Lead,
  LI,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/prose";

export default function SriLankaImportAdvancePaymentRules() {
  return (
    <>
      <Lead>
        A bank in Sri Lanka cannot send an advance payment for an import unless
        the importer is <Strong>registered with Sri Lanka Customs</Strong>. The
        rule has applied since <Strong>19 June 2026</Strong>, under Gazette
        Extraordinary 2493/39. It covers a private buyer paying for one car as
        well as a company.
      </Lead>

      <H2 id="the-rule">What the gazette says</H2>

      <P>
        The Imports and Exports (Control) Regulations No. 06 of 2026 make two
        changes.
      </P>

      <UL>
        <CheckLI>
          <Strong>Registration first.</Strong> The importer must be registered
          with Customs as an eligible importer before the payment is made, and
          the bank must not pay without it.
        </CheckLI>
        <CheckLI>
          <Strong>A number for every payment.</Strong> Banks give each import
          transaction a unique number and report it to Customs at once, with
          twelve items of detail.
        </CheckLI>
      </UL>

      <P>
        The Cabinet’s note of 6 July 2026 adds the purpose. Goods paid for in
        advance have to reach Sri Lanka within{" "}
        <Strong>180, 365 or 730 days</Strong>, as the regulations specify.
      </P>

      <H2 id="why">It followed a case of payments with no goods</H2>

      <P>
        The law firm writing for Conventus Law links the rules to the disclosure
        of a large bogus import payment scheme, where money left the country and
        no goods arrived. Customs can now match each payment to a declaration.
      </P>

      <H2 id="what-to-do">The order to do things in</H2>

      <OL>
        <LI>Get a taxpayer number, if you do not have one.</LI>
        <LI>Register with Sri Lanka Customs as an importer.</LI>
        <LI>
          Ask the bank which arrival limit applies, and what it needs to see.
        </LI>
        <LI>
          Check the seller’s proforma invoice for the name, the account and the
          chassis number.
        </LI>
        <LI>
          Send the payment, and keep the transaction number with the car’s
          papers.
        </LI>
      </OL>

      <P>
        Paying in advance puts your money at risk before the car ships. A letter
        of credit releases it against documents. The cash needed at each stage
        is set out in{" "}
        <InlineLink href="/blog/import-a-vehicle-to-sri-lanka-for-personal-use">
          the personal import guide
        </InlineLink>
        , and the papers in{" "}
        <InlineLink href="/blog/sri-lanka-car-import-documents-explained">
          Sri Lanka car import documents
        </InlineLink>
        . The rest is in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        The gazette was read on 1 January 2027. Banks set their own conditions
        on top of it. This is not financial advice.
      </Disclaimer>
    </>
  );
}
