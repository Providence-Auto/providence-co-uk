import {
  Disclaimer,
  H2,
  InlineLink,
  Lead,
  P,
  Strong,
} from "@/components/blog/prose";
import { ConfirmedLedger } from "@/components/news/newsProse";

export default function SriLankaUsedVehicleValuation85Percent() {
  return (
    <>
      <Lead>
        Sri Lanka Customs values a used car at no less than{" "}
        <Strong>85% of the price of the same model new</Strong>. The Ceylon
        Motor Traders’ Association wants the 15% allowance ended. It put the
        cost to the state at about Rs 120 billion by September 2026, in a claim
        reported on <Strong>1 November 2026</Strong>. No change had been
        gazetted by 1 January 2027.
      </Lead>

      <H2 id="the-rule">How the floor works</H2>

      <P>
        The rule comes from Gazette 1971/10 of 14 June 2016, as described by the
        trade association and a Sri Lankan import guide. We have not read the
        original gazette. On their account, Customs takes the new price in the
        exporting country, removes local taxes and allows 15% off for a used
        vehicle.
      </P>

      <P>
        The association’s own example is a Suzuki Wagon R with a CIF value of Rs
        2,586,677 and taxes of Rs 4,405,281, in September 2026.
      </P>

      <H2 id="the-sides">Who wants what</H2>

      <ConfirmedLedger
        confirmed={[
          "The association says the allowance favours used imports over new ones.",
          "It puts the loss at about Rs 40 billion in 2025 and Rs 120 billion by September 2026.",
          "Used cars were 83% of car registrations in November 2026, by JB Securities’ count.",
        ]}
        unconfirmed={[
          "The loss figures are the association’s own. We found no official estimate.",
          "The Sunday Times reported a US complaint at the World Trade Organisation in July 2026. We could not confirm it elsewhere.",
        ]}
      />

      <H2 id="the-cost">What a change would do to one car</H2>

      <P>
        Take a 1,496cc hybrid assessed at Rs 4.8 million with the allowance.
        Without it the value would be about Rs 5.65 million. On the 2027 rates
        its tax would rise from Rs 9,875,526 to about{" "}
        <Strong>Rs 10,638,400</Strong>, an increase of about Rs 763,000. Part of
        that is luxury tax, which the car does not pay today.
      </P>

      <P>
        Test your own car at both values in the{" "}
        <InlineLink href="/sri-lanka-vehicle-import-tax-calculator">
          import tax calculator
        </InlineLink>
        . Dealers with cars arriving later in the year can read{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules-for-dealers">
          the valuation risk in the dealer guide
        </InlineLink>
        . Current rules are in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        The example is our calculation of a change that has not been made. It is
        not a prediction. Confirm the value of your vehicle with Sri Lanka
        Customs.
      </Disclaimer>
    </>
  );
}
