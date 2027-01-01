import {
  Disclaimer,
  H2,
  InlineLink,
  Lead,
  P,
  Strong,
  Table,
} from "@/components/blog/prose";

export default function SriLankaVehicleExciseDutyJanuary2027() {
  return (
    <>
      <Lead>
        Sri Lanka raised excise duty on imported vehicles on{" "}
        <Strong>1 January 2027</Strong>. The order, Gazette Extraordinary
        2521/43, keeps the old rupee rates and adds <Strong>10%</Strong> to
        each. It took effect the day after the 50% surcharge on customs duty
        ended.
      </Lead>

      <H2 id="what-changed">One charge went and another took its place</H2>

      <P>
        The surcharge was half of the 30% customs duty, so it cost a car{" "}
        <Strong>15% of its CIF value</Strong>. The new 10% is charged on the
        excise value, which is the CIF value plus 15%, plus customs duty. That
        works out at <Strong>14.5% of CIF</Strong> on our calculation.
      </P>

      <Table
        head={[
          "On a 1,496cc hybrid, CIF Rs 4.8 million",
          "December 2026",
          "January 2027",
        ]}
        rows={[
          ["Surcharge on customs duty", "Rs 720,000", "None"],
          ["Added 10% excise", "None", "Rs 696,000"],
          ["Total import tax", "Rs 9,904,446", "Rs 9,875,526"],
        ]}
        caption={
          "Calculated with our import tax calculator from the gazettes and the Customs tariff guide."
        }
      />

      <P>
        The saving is <Strong>Rs 28,920</Strong>. VAT and the social security
        levy are charged on top of the other taxes, which is why it is a little
        more than the gap between the first two lines.
      </P>

      <H2 id="who-pays">Which vehicles the order covers</H2>

      <P>
        Petrol, diesel, hybrid and electric cars are all in the schedule. So are
        goods vehicles of up to five tonnes, which is covered in{" "}
        <InlineLink href="/latest-news/sri-lanka-lorry-excise-duty-2027">
          the change for lorries
        </InlineLink>
        . Motorcycles are not.
      </P>

      <P>
        Compare both sets of rates for your own car with the{" "}
        <InlineLink href="/sri-lanka-vehicle-tax-2026-vs-2027">
          2026 and 2027 tax comparison
        </InlineLink>
        .
      </P>

      <H2 id="to-check">The base for the 10% is not printed in the order</H2>

      <P>
        The gazette says “and 10%” and does not repeat the base. We use the base
        in the Customs tariff guide, and Sri Lankan tax calculators do the same.
        We have not yet seen it on an assessment notice. A clearing agent can
        confirm it on the first car declared this month.
      </P>

      <P>
        Every rule now in force is in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full guide to Sri Lanka vehicle import rules
        </InlineLink>
        .
      </P>

      <Disclaimer>
        Rates were checked on 1 January 2027. Vehicle taxes can change by
        gazette without notice. Confirm your vehicle with Sri Lanka Customs
        before you commit money.
      </Disclaimer>
    </>
  );
}
