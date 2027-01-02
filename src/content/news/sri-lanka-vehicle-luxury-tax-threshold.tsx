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

export default function SriLankaVehicleLuxuryTaxThreshold() {
  return (
    <>
      <Lead>
        Sri Lanka’s luxury tax on vehicles still starts at a CIF value of{" "}
        <Strong>Rs 5.0 million</Strong> for a petrol car. The line is fixed in
        rupees, and the rupee lost 7.4% against the US dollar in 2026. On{" "}
        <Strong>1 January 2027</Strong> the same foreign price therefore sits
        closer to the tax, or over it.
      </Lead>

      <H2 id="the-lines">Where the tax starts for each fuel</H2>

      <Table
        head={["Fuel", "Starts at a CIF value of", "Rate on the part above"]}
        rows={[
          ["Petrol", "Rs 5.0 million", "100%"],
          ["Diesel", "Rs 5.0 million", "120%"],
          ["Petrol hybrid", "Rs 5.5 million", "80%"],
          ["Diesel hybrid", "Rs 5.5 million", "90%"],
          ["Electric", "Rs 6.0 million", "60%"],
        ]}
        caption={
          "Source: Sri Lanka Customs tariff guide 2026, checked on 1 January 2027."
        }
      />

      <H2 id="the-drift">
        A car can cross the line without its price changing
      </H2>

      <P>
        The Central Bank’s selling rate for the yen rose by 3.89% over 2026. A
        petrol car worth Rs 4.9 million at the start of the year would be worth
        about <Strong>Rs 5.09 million</Strong> at the end, at the same price in
        yen. It went from no luxury tax to roughly <Strong>Rs 90,600</Strong>,
        before VAT.
      </P>

      <P>
        The dollar moved further than the yen, so a car priced in dollars drifts
        faster. We do not forecast where either goes next.
      </P>

      <H2 id="what-to-do">Leave room under the threshold</H2>

      <UL>
        <CheckLI>
          Ask for a quote with the CIF value in rupees and the exchange rate
          used.
        </CheckLI>
        <CheckLI>
          Check how close that value is to the line for your fuel type.
        </CheckLI>
        <CheckLI>Remember that freight and insurance count towards it.</CheckLI>
      </UL>

      <P>
        The{" "}
        <InlineLink href="/sri-lanka-vehicle-import-tax-calculator">
          import tax calculator
        </InlineLink>{" "}
        shows luxury tax on its own line. Customs uses its own weekly rate,
        explained in{" "}
        <InlineLink href="/latest-news/sri-lanka-customs-exchange-rate-vehicles">
          the Customs exchange rate story
        </InlineLink>
        . For everything else, read{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        Thresholds were checked on 1 January 2027. The yen example is an
        illustration from published selling rates and not a forecast.
      </Disclaimer>
    </>
  );
}
