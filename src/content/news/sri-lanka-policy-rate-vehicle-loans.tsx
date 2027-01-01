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

export default function SriLankaPolicyRateVehicleLoans() {
  return (
    <>
      <Lead>
        The Central Bank of Sri Lanka raised its policy rate by a quarter point
        to <Strong>9.00%</Strong>, announced on{" "}
        <Strong>20 November 2026</Strong>. On a Rs 6 million vehicle loan over
        five years, a quarter point adds about <Strong>Rs 777 a month</Strong>.
        The cap on how much you can borrow matters more.
      </Lead>

      <H2 id="the-sum">What a quarter point costs</H2>

      <Table
        head={["Rs 6 million over 60 months", "Monthly repayment"]}
        rows={[
          ["At 13.75%", "Rs 138,833"],
          ["At 14.00%", "Rs 139,610"],
          ["Difference", "Rs 777"],
        ]}
        caption={
          "Example rates, chosen to show the effect of a quarter point. They are not a lender’s offer."
        }
      />

      <P>
        Over five years that is about Rs 46,600. Try your own figures in the{" "}
        <InlineLink href="/sri-lanka-vehicle-loan-calculator">
          vehicle loan calculator
        </InlineLink>
        .
      </P>

      <H2 id="the-reason">Credit growth was part of the reason</H2>

      <P>
        The Central Bank cited the outlook for inflation and the growth in
        credit. Consumer price inflation in Colombo was 9.4% in November.
        Lending grew by 26.4% in the year to June 2026, and loans for vehicles
        and against gold together made up <Strong>24.9%</Strong> of all
        financial sector credit, up from 19.6% at the end of 2024.
      </P>

      <H2 id="the-cap">The deposit is still the larger barrier</H2>

      <P>
        A lender can advance only 40% on a car that is not yet registered in Sri
        Lanka. On a Rs 15 million car the buyer needs Rs 9 million in cash
        before the first repayment. Since November the lender must also{" "}
        <InlineLink href="/latest-news/sri-lanka-vehicle-loan-valuation-rules">
          value the car from set documents
        </InlineLink>
        .
      </P>

      <UL>
        <CheckLI>Work out the deposit first, then the repayment.</CheckLI>
        <CheckLI>Compare loans on the total repayable, including fees.</CheckLI>
        <CheckLI>
          Leave room in the budget for insurance and registration.
        </CheckLI>
      </UL>

      <P>
        The rules on borrowing, tax and registration are together in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        This is information and not financial advice. The repayment figures are
        examples. Confirm the rate and fees with your lender.
      </Disclaimer>
    </>
  );
}
