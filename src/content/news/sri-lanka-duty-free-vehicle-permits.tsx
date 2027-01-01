import {
  CheckLI,
  Disclaimer,
  H2,
  InlineLink,
  Lead,
  P,
  Strong,
  UL,
} from "@/components/blog/prose";
import { ConfirmedLedger } from "@/components/news/newsProse";

export default function SriLankaDutyFreeVehiclePermits() {
  return (
    <>
      <Lead>
        Sri Lanka has <Strong>postponed the cancellation</Strong> of duty-free
        vehicle permits without setting a new date, according to an
        International Monetary Fund report covered by EconomyNext on{" "}
        <Strong>3 December 2026</Strong>. The permits still cannot be used.
        Anyone importing a car in 2027 should plan on paying the full tax.
      </Lead>

      <H2 id="the-position">Suspended, but not ended</H2>

      <ConfirmedLedger
        confirmed={[
          "The plan to cancel the permits in 2027 has been put off indefinitely.",
          "The suspension on using them remains in force.",
          "The import regulations bar any vehicle brought in on a duty or tax concession.",
        ]}
        unconfirmed={[
          "No date has been given for cancelling the scheme.",
          "No statement we found says the permits will be usable again.",
        ]}
      />

      <H2 id="the-cost">Why the scheme is hard to keep and hard to end</H2>

      <P>
        The report puts the possible cost at <Strong>0.6% of GDP</Strong>. That
        is the tax the state would lose if permit holders used them. Cancelling
        them takes a benefit from public officials, and honouring them takes
        revenue from a budget that relies on{" "}
        <InlineLink href="/latest-news/sri-lanka-vehicle-excise-revenue-2026">
          vehicle taxes
        </InlineLink>
        .
      </P>

      <H2 id="for-buyers">What a buyer should take from it</H2>

      <UL>
        <CheckLI>
          <Strong>Permit holders:</Strong> do not order a car in the hope that
          the permit will be honoured when it lands.
        </CheckLI>
        <CheckLI>
          <Strong>Everyone else:</Strong> treat an offer of a “permit car” with
          care, and ask for the tax receipt.
        </CheckLI>
        <CheckLI>
          <Strong>Importers:</Strong> do not hold stock for a wave of permit
          demand that has no date.
        </CheckLI>
      </UL>

      <P>
        A full-tax budget starts with the{" "}
        <InlineLink href="/sri-lanka-vehicle-import-tax-calculator">
          import tax calculator
        </InlineLink>
        . If you are importing one vehicle for yourself, the
        one-in-twelve-months limit applies, and it is explained in{" "}
        <InlineLink href="/blog/import-a-vehicle-to-sri-lanka-for-personal-use">
          the personal import guide
        </InlineLink>
        . All the rules are in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        The IMF report is cited here through EconomyNext. Permit holders should
        confirm their own position with the issuing authority.
      </Disclaimer>
    </>
  );
}
