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

export default function SriLankaVehicleImportSpendingNovember2026() {
  return (
    <>
      <Lead>
        Sri Lanka spent <Strong>US$143 million</Strong> on vehicle imports in{" "}
        <Strong>November 2026</Strong>, which was <Strong>49.3% less</Strong>{" "}
        than in November 2025. The Central Bank says spending has fallen every
        month since August. Over the first eleven months of the year it was
        still 24.3% higher.
      </Lead>

      <H2 id="the-figures">A strong first half and a weak finish</H2>

      <Table
        head={["", "Spending", "Against a year earlier"]}
        rows={[
          ["November 2026", "US$143 million", "Down 49.3%"],
          ["January to November 2026", "US$2,171 million", "Up 24.3%"],
        ]}
        caption={
          "Source: Central Bank of Sri Lanka, external sector performance for November 2026."
        }
      />

      <P>
        The comparison is with a busy month. In late 2025 importers were still
        filling the demand left by a five-year suspension, so a fall was likely
        at some point.
      </P>

      <H2 id="the-rupee">Why the Central Bank publishes this</H2>

      <P>
        Every imported car is paid for in foreign currency. Vehicle spending is
        one of the numbers watched when the rupee is weak, and the rupee lost
        7.4% against the dollar in 2026. The value Customs uses for a car
        follows the exchange rate too, as shown in{" "}
        <InlineLink href="/latest-news/sri-lanka-customs-exchange-rate-vehicles">
          the Customs exchange rate story
        </InlineLink>
        .
      </P>

      <H2 id="for-buyers">What a slower month changes for a buyer</H2>

      <UL>
        <CheckLI>
          <Strong>Less competition.</Strong> Dealers with slow stock face a
          90-day registration deadline and may accept less.
        </CheckLI>
        <CheckLI>
          <Strong>Less choice later.</Strong> Fewer cars shipped in November
          means fewer new arrivals early in 2027.
        </CheckLI>
        <CheckLI>
          <Strong>The same tax.</Strong> The January change left the tax on a
          car almost level. Check yours with the{" "}
          <InlineLink href="/sri-lanka-vehicle-import-tax-calculator">
            import tax calculator
          </InlineLink>
          .
        </CheckLI>
      </UL>

      <P>
        Registrations fell in the same month, as{" "}
        <InlineLink href="/latest-news/sri-lanka-vehicle-registrations-november-2026">
          the November registration figures
        </InlineLink>{" "}
        show. The rules for importing are in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        The figures are the Central Bank’s provisional ones, read on 1 January
        2027. They can be revised.
      </Disclaimer>
    </>
  );
}
