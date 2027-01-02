import {
  Callout,
  CheckLI,
  Disclaimer,
  H2,
  InlineLink,
  KeyTakeaways,
  Lead,
  P,
  Strong,
  Table,
  UL,
} from "@/components/blog/prose";

// What a Nissan Patrol costs to land in Kenya, as a structure rather than a
// price: the shilling total depends on KRA's own valuation of the exact car.
// Every rate is one KRA publishes. Where two KRA pages disagree (import duty)
// or KRA disagrees with later guides (the declaration fee) the page says so.
// The worked table is arithmetic on a customs value of 100, not a quote:
//   duty 35.00 · excise 35% of 135.00 = 47.25 · VAT 16% of 182.25 = 29.16
//   IDF 3.50 · RDL 2.00 · total 116.91

export default function Body() {
  return (
    <>
      <Lead>
        No official price list covers a used Nissan Patrol in Kenya, because the
        taxes are worked out on a value the Kenya Revenue Authority sets for
        each car. At KRA&rsquo;s published rates, those taxes come to more than
        the customs value itself. Here is which Patrols are allowed and how the
        cost is built.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            From 1 January 2027 a used Patrol must have been{" "}
            <Strong>first registered in 2020 or later</Strong>.
          </>,
          <>
            It must be <Strong>right-hand drive</Strong>, which rules out the
            Patrols sold in Dubai.
          </>,
          <>
            Every Patrol new enough to qualify has a petrol engine over 3,000cc,
            so it pays the <Strong>35% excise rate</Strong>.
          </>,
          <>
            On a customs value of 100, the import taxes add{" "}
            <Strong>about 117</Strong> at KRA&rsquo;s rates.
          </>,
        ]}
      />

      <H2 id="which-allowed">
        Which Nissan Patrols can you import to Kenya in 2027?
      </H2>
      <Table
        head={["Patrol", "Allowed as a used import?", "Why"]}
        rows={[
          [
            "Y61",
            "No, in practice",
            "Sales in Australia ended in 2016 and in Japan in 2007, so right-hand-drive cars are too old",
          ],
          [
            "Y62 first registered 2013 to 2019",
            "No",
            "Older than the 2020 cut-off",
          ],
          [
            "Y62 first registered 2020 or later",
            "Yes, right-hand drive",
            "Australia is the source to look at",
          ],
          [
            "Y63, the current model",
            "Yes, right-hand drive",
            "First customer deliveries in Australia began in December 2026",
          ],
        ]}
        caption="Age and steering: KRA, procedures for motor vehicle importation (less than eight years from first registration, right-hand drive). The 2020 date: KEBS notice of 24 November 2026, as quoted by The Star and The Eastleigh Voice."
      />
      <P>
        The cut-off moves forward every 1 January, and it is the date of first
        registration that counts. A car that qualifies when you pay for it must
        still qualify when it arrives.
      </P>

      <H2 id="dubai">Can you import a Patrol from Dubai to Kenya?</H2>
      <P>
        Not a Gulf-market one. Patrols sold new in the United Arab Emirates are
        left-hand drive, and Kenya admits right-hand-drive used vehicles only.
        The low prices in Dubai adverts do not apply to a car that can be
        registered in Nairobi.
      </P>

      <H2 id="customs-value">How does KRA value a used Patrol?</H2>
      <P>
        KRA does not tax what you paid. It starts from the current retail
        selling price (CRSP) on its own list, which is the price of the model
        new, and takes off depreciation for the car&rsquo;s age. Two people
        importing the same model and year start from the same figure.
      </P>
      <Table
        head={["Age from first registration", "Depreciation"]}
        rows={[
          ["Over 1 year, up to 2", "20%"],
          ["Over 2 years, up to 3", "30%"],
          ["Over 3 years, up to 4", "40%"],
          ["Over 4 years, up to 5", "50%"],
          ["Over 5 years, up to 6", "55%"],
          ["Over 6 years, up to 7", "60%"],
          ["Over 7 years, up to 8", "65%"],
        ]}
        caption="Source: KRA public notice of 31 August 2023, in effect from 1 September 2023. Read 31 December 2026."
      />
      <P>
        KRA announced a new CRSP list from 1 July 2025. At least one Kenyan
        guide says a court later suspended it, which we could not confirm with
        KRA. Ask KRA or your clearing agent which list applies to your car,
        because it changes every figure below.
      </P>

      <H2 id="taxes">What taxes do you pay on a Patrol in Kenya?</H2>
      <P>
        Each tax is charged on top of the ones before it. This table uses a
        customs value of 100, so you can put your own figure in its place.
      </P>
      <Table
        head={["Charge", "Rate", "Charged on", "On a value of 100"]}
        rows={[
          ["Import duty", "35%", "Customs value", "35.00"],
          [
            "Excise duty, petrol over 3,000cc",
            "35%",
            "Customs value plus duty",
            "47.25",
          ],
          ["VAT", "16%", "Customs value plus duty and excise", "29.16"],
          ["Import Declaration Fee", "3.5%", "Customs value", "3.50"],
          ["Railway Development Levy", "2%", "Customs value", "2.00"],
          [
            <Strong key="t">Total import taxes</Strong>,
            "",
            "",
            <Strong key="v">116.91</Strong>,
          ],
        ]}
        caption="Our arithmetic on KRA's published rates and method, read 31 December 2026. An illustration of the structure, not a quote."
      />
      <Callout title="Two of these rates need checking on the day" tone="amber">
        <p>
          <Strong>Import duty.</Strong> KRA&rsquo;s June 2025 statement says the
          rate rose from 25% to 35%, but its procedures page still shows 25%. At
          25% the total above would be 101.25.
        </p>
        <p className="mt-3">
          <Strong>Import Declaration Fee.</Strong> KRA&rsquo;s page shows 3.5%,
          while several Kenyan guides from 2026 give 2.5%. Confirm both with KRA
          before you commit.
        </p>
      </Callout>

      <H2 id="other-costs">What else goes into the price?</H2>
      <UL>
        <CheckLI>
          <Strong>The car itself,</Strong> in Australian dollars if that is
          where it is coming from.
        </CheckLI>
        <CheckLI>
          <Strong>The inspection before export.</Strong> A KEBS-appointed agent
          has to check a used car for roadworthiness before it ships.
        </CheckLI>
        <CheckLI>
          <Strong>Shipping and insurance to Mombasa.</Strong> A Patrol is over
          five metres long, so it costs more to ship than an average car.
        </CheckLI>
        <CheckLI>
          <Strong>Port charges, clearing agent and registration</Strong> once it
          lands.
        </CheckLI>
      </UL>

      <H2 id="new-y63">What does a new Patrol Y63 cost before it ships?</H2>
      <P>
        In Australia, Nissan&rsquo;s list prices run from A$98,990 for the Ti to
        A$145,990 for the Ti-L Reserve, before on-road costs. The CRSP and
        depreciation method above is KRA&rsquo;s method for used vehicles, so
        ask KRA how it will value a new one. The differences between the six
        versions are in our{" "}
        <InlineLink href="/blog/nissan-patrol-y63-grades-explained">
          guide to the Y63 grades
        </InlineLink>
        .
      </P>
      <P>
        When you have a grade in mind, you can{" "}
        <InlineLink href="/b2c/gallery/nissan-patrol-y63">
          import a Nissan Patrol
        </InlineLink>{" "}
        with a landed figure for Mombasa worked out before you commit.
      </P>

      <H2 id="sources">Sources</H2>
      <UL>
        <CheckLI>
          <InlineLink href="https://www.kra.go.ke/individual/importing/learn-about-importation/procedures-for-motor-vehicle">
            KRA, Procedures for motor vehicle importation
          </InlineLink>
          , read 31 December 2026
        </CheckLI>
        <CheckLI>
          <InlineLink href="https://www.kra.go.ke/news-center/press-release/2224-clarification-on-implementation-of-revised-current-retail-selling-price-crsp-list-for-used-motor-vehicles">
            KRA, Clarification on the revised CRSP list
          </InlineLink>
          , June 2025
        </CheckLI>
        <CheckLI>
          <InlineLink href="https://www.kra.go.ke/news-center/public-notices/1998-treatment-of-used-motor-vehicles-imported-into-kenya">
            KRA, Treatment of used motor vehicles
          </InlineLink>
          , 31 August 2023
        </CheckLI>
        <CheckLI>
          <InlineLink href="https://www.kra.go.ke/news-center/blog/1075-what-you-need-to-know-when-importing-a-motor-vehicle">
            KRA, What you need to know when importing a motor vehicle
          </InlineLink>
          , 27 January 2021, for what each tax is charged on
        </CheckLI>
        <CheckLI>
          <InlineLink href="https://www.the-star.co.ke/news/2026-11-24-inside-kebs-new-rules-for-importing-used-cars-from-january">
            The Star, on the KEBS notice
          </InlineLink>
          , 24 November 2026
        </CheckLI>
        <CheckLI>
          <InlineLink href="https://eastleighvoice.co.ke/business/427147/kebs-bans-importation-of-second-hand-vehicles-registered-before-2020-from-january">
            The Eastleigh Voice, quoting the KEBS notice
          </InlineLink>
          , 24 November 2026
        </CheckLI>
        <CheckLI>
          <InlineLink href="https://torquecafe.com/car-news-y62-nissan-patrol-running-out-australia/">
            TorqueCafe, on the first Y63 deliveries in Australia
          </InlineLink>
          , 11 December 2026
        </CheckLI>
      </UL>

      <Disclaimer>
        Kenyan import taxes and the valuation list change, and KRA&rsquo;s own
        pages do not all agree. Nothing here is a tax quote. Confirm the rates
        and the customs value for your exact car with KRA before you commit.
      </Disclaimer>
    </>
  );
}
