import {
  Callout,
  CheckLI,
  Disclaimer,
  H2,
  InlineLink,
  KeyTakeaways,
  Lead,
  LI,
  OL,
  P,
  Strong,
  Table,
  UL,
} from "@/components/blog/prose";
import NewsSources from "@/components/news/NewsSources";
import {
  LoanCapTable,
  RegimeTable,
  WorkedTaxTable,
} from "@/components/sri-lanka-tools/ToolDetails";
import { ToolEmbed } from "@/components/sri-lanka-tools/ToolWidget";
import { SL } from "@/config/sri-lanka-sources";

export default function Body() {
  return (
    <>
      <Lead>
        The January 2027 tax change looks large and is not. The surcharge ended,
        excise duty rose by 10%, and the tax on a typical car fell by about{" "}
        <Strong>0.6% of its CIF value</Strong>. What decides a dealer’s margin
        in Sri Lanka is time: 90 days to register each vehicle, in a buyer’s
        name, when that buyer can borrow only 40% of its value.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            Tax per unit is almost unchanged from December 2026. Customs duty is
            still <Strong>30%</Strong>.
          </>,
          <>
            Each vehicle must be registered to a buyer within{" "}
            <Strong>90 days</Strong> of its Customs declaration, or cost you{" "}
            <Strong>3% of CIF a month</Strong>.
          </>,
          <>
            Age runs from the date of manufacture to the{" "}
            <Strong>bill of lading</Strong>. A missed sailing can make a car
            ineligible.
          </>,
          <>
            Your buyer can finance up to <Strong>40%</Strong> of an unregistered
            car, and <Strong>60%</Strong> of a commercial vehicle.
          </>,
          <>
            The <Strong>85% valuation floor</Strong> for used cars is in
            dispute. A change would raise tax on used stock.
          </>,
          "Registrations in November 2026 were the lowest in 15 months.",
        ]}
      />

      <H2 id="unit-cost">Tax per unit is nearly the same as in December</H2>

      <RegimeTable />

      <P>
        The saving is real but small. It is not enough to reprice a forecourt,
        and importers said on 1 January that they expect prices to hold or rise.
        The two sides are set out in{" "}
        <InlineLink href="/latest-news/sri-lanka-vehicle-prices-january-2027">
          what importers say about prices
        </InlineLink>
        .
      </P>

      <P>Run your own unit through both sets of rules.</P>

      <ToolEmbed id="regime" />

      <P>
        To choose between two units at the auction, put them in the{" "}
        <InlineLink href="/sri-lanka-vehicle-tax-comparison">
          vehicle tax comparison
        </InlineLink>{" "}
        first. An engine a few cc over a band can cost more in tax than the
        price difference between the cars.
      </P>

      <Callout title="Stock that crossed the year end" tone="sky">
        <p>
          The surcharge order covered the period to 31 December 2026 and the
          excise order began on 1 January 2027. Neither says what happens to a
          unit that arrived in December and was declared in January. Get your
          clearing agent’s answer in writing before you price that stock.
        </p>
      </Callout>

      <H2 id="registration-clock">
        The 90-day clock charges you for slow stock
      </H2>

      <P>
        The regulations give 90 days from the Customs declaration to register
        the vehicle. For trade stock that means in the <Strong>buyer’s</Strong>{" "}
        name, so the clock is really a deadline to sell. After it, the fee is 3%
        of the CIF value for each month or part of a month. It stops at 45%, and
        no waiver is allowed.
      </P>

      <ToolEmbed id="late-fee" />

      <P>
        On a unit with a CIF value of Rs 4.8 million, each late month costs Rs
        144,000. That comes straight off the margin, on a car that is already
        selling slowly.
      </P>

      <UL>
        <CheckLI>
          <Strong>Import for turnover.</Strong> If a specification usually takes
          five months to sell, add two months of late fee to its cost or leave
          it.
        </CheckLI>
        <CheckLI>
          <Strong>Sell before it lands.</Strong> A unit with a buyer and an
          approved loan at arrival uses the 90 days for paperwork, not for
          selling.
        </CheckLI>
        <CheckLI>
          <Strong>Stagger the declarations.</Strong> Ten cars declared on one
          day all reach day 90 on one day.
        </CheckLI>
      </UL>

      <H2 id="capital">
        Each unit ties up its full tax from the day it clears
      </H2>

      <P>
        The whole import tax is paid at clearance. On the same hybrid, the CIF
        value is Rs 4.8 million and the tax is Rs 9.9 million, so about Rs 14.7
        million is committed before the car is sold.
      </P>

      <WorkedTaxTable />

      <P>Your buyer’s deposit sets how quickly that money comes back.</P>

      <LoanCapTable />

      <P>
        On a car sold at Rs 16 million, a buyer who borrows the full 40% still
        has to find Rs 9.6 million. Since November 2026 a lender has also had to
        value a reconditioned vehicle on your tax invoice or its Customs
        clearance value. Have both ready for the lender. Read{" "}
        <InlineLink href="/latest-news/sri-lanka-vehicle-loan-valuation-rules">
          the loan valuation rules
        </InlineLink>
        .
      </P>

      <H2 id="importer-status">
        Registration as an importer decides your volume
      </H2>

      <P>
        An importer registered with the Department of Motor Traffic as a motor
        vehicle importer can bring in the number of vehicles required. Anyone
        else is limited to one in twelve months. Each vehicle also needs an
        affidavit with a Taxpayer Identification Number at registration, and the
        gazette number and CIF value must appear on the Customs declaration.
      </P>

      <P>
        The regulations also set a suspension of at least 36 months for an
        importer who registered more than 25% of their vehicles late in a
        six-month period. That test ran to the end of December 2025 in the text
        we read. We found no order extending it, so ask the department whether a
        similar test applies now.
      </P>

      <H2 id="age-rule">One missed sailing can turn stock into a re-export</H2>

      <P>
        A car must be three years old or less on the date of its bill of lading.
        A goods vehicle of up to five tonnes has four years. A certificate
        showing only the year counts from 15 January, which is the worst case
        for you.
      </P>

      <ToolEmbed id="age" />

      <P>
        A vehicle that breaks the rules must be re-exported within 90 days at
        your cost. That is the purchase, the freight both ways and the
        clearance, with no sale at the end of it. Check the production month
        before you bid, not after.
      </P>

      <H2 id="buying-in">
        Inspection and payment rules to build into each order
      </H2>

      <UL>
        <CheckLI>
          <Strong>Inspection agencies.</Strong> Five more were approved for six
          months from 1 January 2027. They open up more choice outside Japan.
          Check each one’s{" "}
          <InlineLink href="/latest-news/sri-lanka-vehicle-inspection-agencies-2027">
            approved countries
          </InlineLink>
          .
        </CheckLI>
        <CheckLI>
          <Strong>Letters of credit.</Strong> When the surcharge was introduced
          in 2026, vehicles under earlier credits were exempt, and an amendment
          could lose the exemption. Treat the opening date and every amendment
          as something with a cash value.
        </CheckLI>
        <CheckLI>
          <Strong>Daily reporting.</Strong> Licensed banks report vehicle
          credits to the import controller each day.
        </CheckLI>
        <CheckLI>
          <Strong>Advance payments.</Strong> Since 19 June 2026 they need a
          Customs-registered importer, bank verification and a transaction
          number, and the goods must arrive{" "}
          <InlineLink href="/latest-news/sri-lanka-import-advance-payment-rules">
            within a set period
          </InlineLink>
          .
        </CheckLI>
      </UL>

      <H2 id="valuation-risk">The 85% valuation floor is the risk to watch</H2>

      <P>
        Used vehicles are valued at no less than 85% of the new price. The
        Ceylon Motor Traders’ Association, which represents new-car agents,
        wants that 15% allowance ended. The government has also been discussing
        the method after a reported complaint by the United States at the World
        Trade Organisation.
      </P>

      <P>
        If the allowance went, a hybrid assessed at Rs 4.8 million today could
        be assessed at about Rs 5.65 million. On our calculation its tax would
        rise by about <Strong>Rs 763,000</Strong>, including luxury tax, which
        it does not pay now. Nothing has been gazetted. Keep it in mind on
        orders that will clear later in the year, and follow{" "}
        <InlineLink href="/latest-news/sri-lanka-used-vehicle-valuation-85-percent">
          the dispute over the 85% rule
        </InlineLink>
        .
      </P>

      <H2 id="demand">Buyers slowed down at the end of 2026</H2>

      <Table
        head={["November 2026", "Figure", "Source"]}
        rows={[
          [
            "All vehicle registrations",
            "41,768, lowest in 15 months",
            "HNB Stockbrokers, in Daily FT",
          ],
          [
            "Vehicle import spending",
            "US$143 million, down 49.3% on a year earlier",
            "Central Bank of Sri Lanka",
          ],
          [
            "Used share of car registrations",
            "83%",
            "JB Securities, in Daily Mirror",
          ],
          [
            "Most registered used brands",
            "Suzuki 818, Toyota 514, Daihatsu 350",
            "JB Securities, in Daily Mirror",
          ],
        ]}
        caption={
          "The two research houses count registrations differently, so their totals do not match."
        }
      />

      <P>
        Small cars lead the used market. That also fits the tax, because a small
        petrol hybrid pays a fixed Rs 1,810,900 in excise whatever its exact
        capacity up to 1,000cc.
      </P>

      <H2 id="checklist">
        Seven answers to have in writing before you open a credit
      </H2>

      <OL>
        <LI>
          The production month, and the last bill of lading date it allows.
        </LI>
        <LI>
          The tariff code, and the excise band the engine or motor falls in.
        </LI>
        <LI>The new price of the model abroad, and 85% of it.</LI>
        <LI>
          The total tax at the higher of that figure and your own CIF value.
        </LI>
        <LI>The days this specification usually takes you to sell.</LI>
        <LI>The cost of each month past day 90, at 3% of CIF.</LI>
        <LI>
          The inspection agency, and its approval for the country of export.
        </LI>
      </OL>

      <P>
        The rules for every kind of importer are in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full guide to Sri Lanka vehicle import rules
        </InlineLink>
        . Customers who ask about bringing in one car themselves can read{" "}
        <InlineLink href="/blog/import-a-vehicle-to-sri-lanka-for-personal-use">
          the personal import guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        This guide is information, not tax or legal advice. Rates and rules were
        checked on 1 January 2027 against the gazettes, the Customs tariff guide
        and the Central Bank’s directions. They can change by gazette without
        notice. Confirm each vehicle with{" "}
        <InlineLink href="https://www.customs.gov.lk/">
          Sri Lanka Customs
        </InlineLink>{" "}
        and the Department of Motor Traffic before you commit capital.
      </Disclaimer>

      <NewsSources
        sources={[
          SL.excise2027,
          SL.surchargeAugust,
          SL.tariff,
          SL.importRegs,
          SL.inspectionNotice,
          SL.ltvDirections,
          SL.valuationDirections,
          SL.ftRegistrations,
          SL.mirrorRegistrations,
          SL.externalSector,
          SL.lnwCmta,
          SL.sundayTimesWto,
          SL.pixampTax,
        ]}
      />
    </>
  );
}
