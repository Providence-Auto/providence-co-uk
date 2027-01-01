import {
  Disclaimer,
  H2,
  InlineLink,
  Lead,
  P,
  Strong,
  Table,
} from "@/components/blog/prose";

export default function SriLankaImfVehicleSurchargeEnds() {
  return (
    <>
      <Lead>
        Sri Lanka’s 50% surcharge on vehicle customs duty ended on{" "}
        <Strong>31 December 2026</Strong>. That is the deadline the government
        had given the International Monetary Fund in its letter of intent,
        according to EconomyNext. Excise duty on vehicles rose the next morning.
      </Lead>

      <H2 id="the-promise">What the government had committed to</H2>

      <P>
        The surcharge broke a programme condition against new import
        restrictions. The government asked for a waiver and committed “to
        eliminating the surcharge on motor vehicles at end-December 2026”,
        EconomyNext reported on 3 December. The IMF board granted it.
      </P>

      <P>
        The same report says the plan to cancel duty-free vehicle permits was
        put off without a date. We cover that in{" "}
        <InlineLink href="/latest-news/sri-lanka-duty-free-vehicle-permits">
          what happened to the permits
        </InlineLink>
        .
      </P>

      <H2 id="the-swap">Most of the revenue stays</H2>

      <Table
        head={["", "Surcharge, to 31 December", "Added excise, from 1 January"]}
        rows={[
          [
            "Made under",
            "Customs Ordinance, section 10A",
            "Excise (Special Provisions) Act, section 3",
          ],
          ["End date", "Written into the order", "None"],
          ["Worth, as a share of CIF", "15%", "About 14.5%"],
        ]}
        caption={
          "Our calculation from the two gazettes and the Customs tariff guide."
        }
      />

      <P>
        The second row is the real change for an importer. A surcharge with an
        end date gave people a reason to wait. The excise rate has no end date,
        so there is nothing to wait for.
      </P>

      <H2 id="what-it-means">Plan on the new rate as the normal one</H2>

      <P>
        Work out costs at the 2027 rates, and treat any later cut as a bonus.
        The{" "}
        <InlineLink href="/sri-lanka-vehicle-tax-2026-vs-2027">
          2026 and 2027 comparison
        </InlineLink>{" "}
        shows both bills for one car. The background to the surcharge is in{" "}
        <InlineLink href="/latest-news/sri-lanka-vehicle-import-surcharge-extended-2026">
          our report on its August extension
        </InlineLink>
        , and the rules now in force are in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        The letter of intent is cited here through EconomyNext’s report of 3
        December 2026. Tax figures were calculated on 1 January 2027.
      </Disclaimer>
    </>
  );
}
