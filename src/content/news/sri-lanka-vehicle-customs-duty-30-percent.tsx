import {
  Disclaimer,
  H2,
  InlineLink,
  Lead,
  P,
  Strong,
  Table,
} from "@/components/blog/prose";

export default function SriLankaVehicleCustomsDuty30Percent() {
  return (
    <>
      <Lead>
        Customs duty on a car entering Sri Lanka is{" "}
        <Strong>30% of its CIF value</Strong>, the same as in 2026. The gazette
        that took effect on <Strong>1 January 2027</Strong> raised{" "}
        <Strong>excise duty</Strong>, not customs duty. Reports that customs
        duty went from 30% to 40% are wrong.
      </Lead>

      <H2 id="the-order">The order was made under the excise law</H2>

      <P>
        Gazette Extraordinary 2521/43 was issued on 31 December 2026 under
        section 3 of the Excise (Special Provisions) Act No. 13 of 1989. Its
        schedule lists excise rates and adds “and 10%” to them. Customs duty is
        set separately, in the tariff that Sri Lanka Customs publishes.
      </P>

      <H2 id="on-the-bill">Customs duty went down in practice</H2>

      <P>
        The last change that touched customs duty was the end of the surcharge.
      </P>

      <Table
        head={[
          "Charge on a CIF value of Rs 5 million",
          "December 2026",
          "January 2027",
        ]}
        rows={[
          ["Customs duty at 30%", "Rs 1,500,000", "Rs 1,500,000"],
          ["Surcharge at half of the duty", "Rs 750,000", "None"],
          ["Added 10% excise", "None", "Rs 725,000"],
        ]}
        caption={
          "Before luxury tax, VAT and the social security levy. Calculated from the two gazettes and the tariff guide."
        }
      />

      <P>
        Someone working out a budget at 40% customs duty would add Rs 500,000 to
        this car by mistake, and more once VAT is charged on it.
      </P>

      <H2 id="checking">How to read your own assessment</H2>

      <P>
        Look for two lines on the Customs assessment. Customs duty should be 30%
        of the CIF value. Excise duty should be the rupee rate for your engine
        or motor, plus the added 10%.
      </P>

      <P>
        The{" "}
        <InlineLink href="/sri-lanka-vehicle-import-tax-calculator">
          Sri Lanka vehicle import tax calculator
        </InlineLink>{" "}
        shows each charge on its own line. For how each one is built up, read{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-taxes-explained">
          Sri Lanka vehicle import taxes explained
        </InlineLink>
        . All the current rules are in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        Rates were checked on 1 January 2027 and apply to cars under heading
        8703 at the general rate. Confirm your tariff code with Sri Lanka
        Customs before you commit money.
      </Disclaimer>
    </>
  );
}
