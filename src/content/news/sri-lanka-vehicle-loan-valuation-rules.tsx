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
import { ToolEmbed } from "@/components/sri-lanka-tools/ToolWidget";

export default function SriLankaVehicleLoanValuationRules() {
  return (
    <>
      <Lead>
        Lenders in Sri Lanka have had to value vehicles in a set way since{" "}
        <Strong>10 November 2026</Strong>. The Central Bank’s Directions No. 03
        of 2026 name the document for each kind of vehicle. That figure decides
        how much a <Strong>40%</Strong> or <Strong>60%</Strong> loan comes to.
      </Lead>

      <H2 id="the-documents">One method for each kind of vehicle</H2>

      <Table
        head={["Vehicle", "The lender must use"]}
        rows={[
          ["Brand new", "The agent’s tax invoice"],
          [
            "Reconditioned",
            "The dealer’s tax invoice, or the Customs clearance value",
          ],
          [
            "Already registered",
            "A professional valuer’s report, not materially above earlier ones",
          ],
        ]}
        caption={
          "Source: Central Bank of Sri Lanka, Directions No. 03 of 2026, dated 9 November 2026."
        }
      />

      <H2 id="why-it-matters">The gap falls on your deposit</H2>

      <P>
        Suppose a car is advertised at Rs 16 million and its invoice says Rs 15
        million. At 40%, the loan is limited to <Strong>Rs 6.0 million</Strong>,
        not Rs 6.4 million. The buyer has to find Rs 10 million in cash.
      </P>

      <ToolEmbed id="loan" />

      <P>
        The caps themselves date from 25 May 2026. We covered them in{" "}
        <InlineLink href="/latest-news/sri-lanka-vehicle-finance-loan-to-value-cap-2026">
          our report on the loan cap
        </InlineLink>
        .
      </P>

      <H2 id="why-now">The Central Bank is watching vehicle credit</H2>

      <P>
        Vehicle credit was 12.9% of all lending in the financial sector at the
        end of June 2026, up from 9.8% at the end of 2024, according to the
        Central Bank’s stability review. A high valuation lets a borrower pass a
        cap without really meeting it, and the new directions close that route.
      </P>

      <UL>
        <CheckLI>
          Get the invoice or the Customs value before you agree a price.
        </CheckLI>
        <CheckLI>Ask the lender to confirm the valuation in writing.</CheckLI>
        <CheckLI>
          If you import the car yourself, keep the Customs assessment. It is
          likely to be your valuation document.
        </CheckLI>
      </UL>

      <P>
        A private importer’s cash plan is in{" "}
        <InlineLink href="/blog/import-a-vehicle-to-sri-lanka-for-personal-use">
          the personal import guide
        </InlineLink>
        . Everything else is in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        This is information and not financial advice. Lenders can apply stricter
        terms than the directions. Confirm yours before you sign.
      </Disclaimer>
    </>
  );
}
