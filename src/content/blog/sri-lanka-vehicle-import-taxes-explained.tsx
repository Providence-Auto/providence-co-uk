import {
  Callout,
  Disclaimer,
  H2,
  InlineLink,
  KeyTakeaways,
  Lead,
  P,
  Strong,
  Table,
} from "@/components/blog/prose";
import NewsSources from "@/components/news/NewsSources";
import {
  ExciseRateTables,
  WorkedTaxTable,
} from "@/components/sri-lanka-tools/ToolDetails";
import { ToolEmbed } from "@/components/sri-lanka-tools/ToolWidget";
import { SL } from "@/config/sri-lanka-sources";

export default function Body() {
  return (
    <>
      <Lead>
        Sri Lanka charges six taxes on an imported vehicle, one on top of
        another. On a typical hybrid they come to about{" "}
        <Strong>twice the value of the car at the port</Strong>. This guide
        explains each one, with the rates in force from{" "}
        <Strong>1 January 2027</Strong> and a full worked example.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            The base is the <Strong>CIF value</Strong>: the price of the vehicle
            plus insurance and freight.
          </>,
          <>
            <Strong>Customs duty</Strong> is 30% of CIF. The 50% surcharge on it
            ended on 31 December 2026.
          </>,
          <>
            <Strong>Excise duty</Strong> is the largest charge on most cars. It
            is a rupee rate by cc or kW, plus 10%.
          </>,
          <>
            <Strong>Luxury tax</Strong> applies to the part of the value above a
            threshold.
          </>,
          <>
            <Strong>VAT at 18%</Strong> and <Strong>SSCL at 2.5%</Strong> are
            charged on top of the other taxes.
          </>,
        ]}
      />

      <H2 id="the-order">The bill is built in a fixed order</H2>

      <P>
        Here is a 1,496cc petrol hybrid, more than one year old, with a CIF
        value of Rs 4.8 million.
      </P>

      <WorkedTaxTable />

      <P>Enter your own vehicle to see the same lines.</P>

      <ToolEmbed id="tax" />

      <H2 id="cif">The CIF value is what Customs accepts</H2>

      <P>
        CIF stands for cost, insurance and freight. Freight is part of the base,
        so a cheaper sailing lowers the tax a little as well as the shipping
        bill.
      </P>

      <P>
        The invoice is the starting point and not always the final figure. A
        used vehicle is valued at no less than{" "}
        <Strong>85% of the price of the same model new</Strong> in the exporting
        country, without local taxes. That rule is{" "}
        <InlineLink href="/latest-news/sri-lanka-used-vehicle-valuation-85-percent">
          under dispute
        </InlineLink>
        , and it stands for now.
      </P>

      <P>
        Customs converts the value into rupees at{" "}
        <InlineLink href="/latest-news/sri-lanka-customs-exchange-rate-vehicles">
          its own weekly exchange rate
        </InlineLink>
        .
      </P>

      <H2 id="customs-duty">Customs duty is 30%, with no surcharge</H2>

      <P>
        The general rate on cars is 30% of the CIF value. In 2026 a surcharge
        took half as much again, which made 45%. That ended on 31 December 2026.
        Some reports of a 40% rate were{" "}
        <InlineLink href="/latest-news/sri-lanka-vehicle-customs-duty-30-percent">
          a mix-up with excise duty
        </InlineLink>
        .
      </P>

      <H2 id="excise">Excise duty depends on the engine or motor</H2>

      <P>
        Each fuel type has its own table. The rate rises in steps, and the rate
        for a step applies to the whole engine or motor. From 1 January 2027
        every line also carries 10% of the excise value, which is CIF plus 15%,
        plus customs duty.
      </P>

      <ExciseRateTables />

      <Callout title="One cc can cost over Rs 2 million" tone="amber">
        <p>
          Check the exact capacity on the export certificate. A car sold as 1.5
          litre is usually 1,496cc or so, and stays under the line. One just
          above it pays the next rate on every cc.
        </p>
      </Callout>

      <H2 id="luxury-tax">Luxury tax applies above a threshold</H2>

      <Table
        head={["Fuel", "Starts at a CIF value of", "Rate on the part above"]}
        rows={[
          ["Petrol", "Rs 5.0 million", "100%"],
          ["Diesel", "Rs 5.0 million", "120%"],
          ["Petrol hybrid", "Rs 5.5 million", "80%"],
          ["Diesel hybrid", "Rs 5.5 million", "90%"],
          ["Electric", "Rs 6.0 million", "60%"],
        ]}
        caption={"Source: Sri Lanka Customs tariff guide 2026."}
      />

      <P>
        The thresholds are in rupees, so a weaker rupee brings more cars over
        them.
      </P>

      <H2 id="vat-sscl">VAT and SSCL are charged on the other taxes</H2>

      <P>
        VAT is 18% and the social security contribution levy is 2.5%. Both use
        the same base: the CIF value plus 10%, plus all the taxes above. That is
        why Rs 1 million of extra excise adds about Rs 1.2 million to the bill.
      </P>

      <H2 id="age">Age moves the tax as well as the eligibility</H2>

      <P>
        A car has to be three years old or less on the date of its bill of
        lading. Within that limit, age changes the tax on electric cars, which
        pay{" "}
        <InlineLink href="/latest-news/sri-lanka-electric-car-excise-duty-age">
          a higher rate after the first year
        </InlineLink>
        . An older car may have a lower price, but the 85% floor limits how far
        its taxed value falls.
      </P>

      <H2 id="compare">Compare the cars before you choose one</H2>

      <P>The same CIF value can lead to very different bills.</P>

      <ToolEmbed id="compare" />

      <P>
        To see what the January change did to a car’s tax, use the{" "}
        <InlineLink href="/sri-lanka-vehicle-tax-2026-vs-2027">
          2026 and 2027 comparison
        </InlineLink>
        . The age, inspection, payment and registration rules are in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full guide to Sri Lanka vehicle import rules
        </InlineLink>
        .
      </P>

      <Disclaimer>
        Rates were checked on 1 January 2027 against Gazette 2521/43 and the
        Customs tariff guide. The gazette does not print the base of the added
        10%, and we have applied the one in the tariff guide. Rates change by
        gazette without notice. Confirm yours with{" "}
        <InlineLink href="https://www.customs.gov.lk/">
          Sri Lanka Customs
        </InlineLink>{" "}
        before you commit money.
      </Disclaimer>

      <NewsSources
        sources={[
          SL.excise2027,
          SL.tariff,
          SL.surchargeAugust,
          SL.exchangeRates,
          SL.pixampTax,
          SL.pixampValue,
          SL.taxadvisor,
        ]}
      />
    </>
  );
}
