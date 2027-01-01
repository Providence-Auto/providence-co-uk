import {
  Callout,
  CheckLI,
  Disclaimer,
  H2,
  H3,
  InlineLink,
  KeyTakeaways,
  Lead,
  P,
  Strong,
  Table,
  UL,
} from "@/components/blog/prose";
import NewsSources from "@/components/news/NewsSources";
import { ConfirmedLedger } from "@/components/news/newsProse";
import {
  SriLankaNewsLinks,
  SriLankaToolLinks,
} from "@/components/sri-lanka-tools/ClusterLinks";
import {
  FuelComparisonTable,
  LoanCapTable,
  WorkedTaxTable,
} from "@/components/sri-lanka-tools/ToolDetails";
import { ToolEmbed } from "@/components/sri-lanka-tools/ToolWidget";
import { SL } from "@/config/sri-lanka-sources";

export default function Body() {
  return (
    <>
      <Lead>
        Sri Lanka’s vehicle import rules changed again on{" "}
        <Strong>1 January 2027</Strong>. The 50% surcharge on customs duty has
        ended, an extra 10% has been added to excise duty, and five more
        agencies can inspect used vehicles before shipping. This guide sets out
        every rule that applies now, what each one costs, and the gazette or
        direction it comes from.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Tax:</Strong> customs duty 30%, excise by engine or motor
            size plus a new 10%, luxury tax above a threshold, VAT 18% and a
            2.5% social security levy.
          </>,
          <>
            <Strong>Age:</Strong> a car can be up to three years old, from its
            date of manufacture to the date of its bill of lading.
          </>,
          <>
            <Strong>Number:</Strong> one vehicle in twelve months, unless you
            are registered as a vehicle importer.
          </>,
          <>
            <Strong>Inspection:</Strong> a used vehicle needs a certificate from
            an approved agency before it is shipped.
          </>,
          <>
            <Strong>Registration:</Strong> within 90 days of the Customs
            declaration, or 3% of the CIF value a month.
          </>,
          <>
            <Strong>Loans:</Strong> up to 40% of the value for a car not yet
            registered in Sri Lanka.
          </>,
        ]}
      />

      <H2 id="which-guide">
        Read the version written for the way you are importing
      </H2>

      <P>
        This page covers everything. Two shorter guides take the same rules and
        apply them to one kind of reader.
      </P>

      <UL>
        <CheckLI>
          <Strong>Importing one vehicle for yourself:</Strong> read{" "}
          <InlineLink href="/blog/import-a-vehicle-to-sri-lanka-for-personal-use">
            how to import a vehicle to Sri Lanka for personal use
          </InlineLink>
          . It covers the one-vehicle limit, registering in your own name, and
          the cash you need at each stage.
        </CheckLI>
        <CheckLI>
          <Strong>Importing stock to sell:</Strong> read{" "}
          <InlineLink href="/blog/sri-lanka-vehicle-import-rules-for-dealers">
            Sri Lanka vehicle import rules for dealers
          </InlineLink>
          . It covers the cost per unit, the registration clock on unsold stock,
          and what the January change does to cars already on the water.
        </CheckLI>
      </UL>

      <H2 id="at-a-glance">
        The rules in force on 1 January 2027, in one table
      </H2>

      <Table
        head={["Rule", "What applies", "Set by"]}
        rows={[
          [
            "Customs duty on cars",
            "30% of the CIF value",
            <>
              <InlineLink href="https://www.customs.gov.lk/customs-tariff/import-tariff/">
                Customs tariff guide 2026
              </InlineLink>
            </>,
          ],
          [
            "Surcharge on customs duty",
            "None. It ended on 31 December 2026",
            <>
              <InlineLink href="https://www.treasury.gov.lk/api/file/1cd1a221-5c6f-49b9-9e60-519fa156c9f8">
                Gazette 2501/88
              </InlineLink>
            </>,
          ],
          [
            "Excise duty",
            "A rupee rate by engine or motor size, plus 10%",
            <>
              <InlineLink href="https://www.treasury.gov.lk/api/file/81003c12-9777-4923-b93b-2e3ad09bdea8">
                Gazette 2521/43
              </InlineLink>
            </>,
          ],
          [
            "Luxury tax",
            "60% to 120% of the CIF value above a threshold",
            <>
              <InlineLink href="https://www.customs.gov.lk/customs-tariff/import-tariff/">
                Customs tariff guide 2026
              </InlineLink>
            </>,
          ],
          [
            "VAT",
            "18%",
            <>
              <InlineLink href="https://www.customs.gov.lk/customs-tariff/import-tariff/">
                Customs tariff guide 2026
              </InlineLink>
            </>,
          ],
          [
            "Social security levy (SSCL)",
            "2.5%, charged at import",
            <>
              <InlineLink href="https://www.customs.gov.lk/customs-tariff/import-tariff/">
                Customs tariff guide 2026
              </InlineLink>
            </>,
          ],
          [
            "Age limit, cars",
            "3 years to the bill of lading date",
            <>
              <InlineLink href="https://economynext.com/wp-content/uploads/2025/01/2421-04-vehicle-imports-gazette-EN.pdf">
                Regulations No. 01 of 2025
              </InlineLink>{" "}
              and the tariff guide
            </>,
          ],
          [
            "Number of vehicles",
            "One in 12 months, or no fixed limit for registered importers",
            <>
              <InlineLink href="https://economynext.com/wp-content/uploads/2025/01/2421-04-vehicle-imports-gazette-EN.pdf">
                Regulations No. 01 of 2025
              </InlineLink>
            </>,
          ],
          [
            "Pre-shipment inspection",
            "Certificate from an approved agency, used vehicles",
            <>
              <InlineLink href="https://www.imexport.gov.lk/images/Notices/Authorized_Inspection_Notice.pdf">
                Imports and Exports Control notice
              </InlineLink>
            </>,
          ],
          [
            "Registration",
            "Within 90 days of the Customs declaration",
            <>
              <InlineLink href="https://economynext.com/wp-content/uploads/2025/01/2421-04-vehicle-imports-gazette-EN.pdf">
                Regulations No. 01 of 2025
              </InlineLink>
            </>,
          ],
          [
            "Late registration",
            "3% of CIF a month, up to 45%, no waiver",
            <>
              <InlineLink href="https://economynext.com/wp-content/uploads/2025/01/2421-04-vehicle-imports-gazette-EN.pdf">
                Regulations No. 01 of 2025
              </InlineLink>
            </>,
          ],
          [
            "Vehicle loans",
            "40% or 60% of the value",
            <>
              <InlineLink href="https://www.cbsl.gov.lk/sites/default/files/cbslweb_documents/laws/CBSL_Act_Directions_No_1_of_2026_e.pdf">
                Central Bank Directions 01/2026
              </InlineLink>
            </>,
          ],
          [
            "Used-vehicle value for tax",
            "At least 85% of the new price, reported",
            "Gazette 1971/10 of 2016. Not read by us in the original",
          ],
        ]}
        caption={
          "Every row was checked on 1 January 2027. The import regulations were gazetted on 31 January 2025. Customs declarations cite them as Gazette 2421/44, and the copy we read circulated under the number 2421/04."
        }
      />

      <H2 id="january-2027">
        What changed on 1 January 2027, and what did not
      </H2>

      <P>Four things changed on the same day.</P>

      <UL>
        <CheckLI>
          <Strong>The surcharge ended.</Strong> Since May 2026, cars had paid an
          extra 50% of their customs duty. That order ran to 31 December 2026
          and was not renewed.
        </CheckLI>
        <CheckLI>
          <Strong>Excise duty rose.</Strong> The old rupee rates stay, and each
          is now followed by “and 10%”.
        </CheckLI>
        <CheckLI>
          <Strong>More inspectors were approved.</Strong> Five agencies joined
          the list for an initial six months.
        </CheckLI>
        <CheckLI>
          <Strong>Two rules on parts began.</Strong>{" "}
          <InlineLink href="/latest-news/sri-lanka-tyre-import-standards-2027">
            Imported car tyres
          </InlineLink>{" "}
          must meet a Sri Lankan standard, and{" "}
          <InlineLink href="/latest-news/sri-lanka-battery-import-levy-2027">
            two classes of battery
          </InlineLink>{" "}
          no longer pay the ports levy.
        </CheckLI>
      </UL>

      <P>
        For a car, the first two nearly cancel out. The surcharge was worth 15%
        of the CIF value. The added excise is worth 14.5% on our calculation.
        Choose a car below to see both totals.
      </P>

      <ToolEmbed id="regime" />

      <P>
        Customs duty itself did not move. It is <Strong>30%, not 40%</Strong> as
        some headlines said. The full story is in{" "}
        <InlineLink href="/latest-news/sri-lanka-vehicle-customs-duty-30-percent">
          customs duty on vehicles is still 30%
        </InlineLink>
        .
      </P>

      <H2 id="tax">Import tax is six charges, worked out in a fixed order</H2>

      <P>
        Customs starts from the CIF value: the price of the vehicle, plus
        insurance and freight to the port. Each charge is then added in order,
        and the later ones are charged on top of the earlier ones.
      </P>

      <WorkedTaxTable />

      <P>
        The fixed excise duty usually decides which car is cheaper to land. At
        the same CIF value, six cars pay very different amounts.
      </P>

      <FuelComparisonTable />

      <P>Enter your own car to see every line.</P>

      <ToolEmbed id="tax" />

      <P>
        The full band tables are on the{" "}
        <InlineLink href="/sri-lanka-vehicle-import-tax-calculator">
          Sri Lanka vehicle import tax calculator
        </InlineLink>{" "}
        page. To set two or three cars against each other, use the{" "}
        <InlineLink href="/sri-lanka-vehicle-tax-comparison">
          vehicle tax comparison
        </InlineLink>
        . The reasoning behind each levy is in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-taxes-explained">
          Sri Lanka vehicle import taxes explained
        </InlineLink>
        .
      </P>

      <Callout title="One reading to check on your assessment" tone="amber">
        <p>
          The gazette says “and 10%” without printing the base. We apply it to
          the excise value in the Customs tariff guide: CIF plus 15%, plus
          customs duty. Independent Sri Lankan calculations agree. We have not
          yet seen it on an assessment notice, so ask your clearing agent to
          confirm it on the first one.
        </p>
      </Callout>

      <H2 id="valuation">Customs can value a used car above what you paid</H2>

      <P>
        The invoice is not always the value Customs uses. Under a 2016 gazette,
        a used vehicle is valued at no less than{" "}
        <Strong>85% of the price of the same model new</Strong> in the exporting
        country, leaving out local taxes. If you pay less than that, the 85%
        figure is the one that is taxed.
      </P>

      <P>
        That floor is under pressure from two sides. New-car dealers want the
        15% allowance removed. The United States was reported in July 2026 to
        have complained to the World Trade Organisation about the method.
        Neither has changed the rule so far. Read{" "}
        <InlineLink href="/latest-news/sri-lanka-used-vehicle-valuation-85-percent">
          the dispute over the 85% valuation rule
        </InlineLink>
        .
      </P>

      <H2 id="who-can-import">Who can import, and how many vehicles</H2>

      <P>There are two kinds of importer in the regulations.</P>

      <Table
        head={["", "Registered vehicle importer", "Anyone else"]}
        rows={[
          ["Vehicles allowed", "The number required", "One in twelve months"],
          ["Registered in the name of", "The buyer", "The importer"],
          [
            "Registration deadline",
            "90 days from the Customs declaration",
            "90 days from the Customs declaration",
          ],
          ["Late fee", "3% of CIF a month", "3% of CIF a month"],
        ]}
        caption={
          "Source: Imports and Exports (Control) Regulations No. 01 of 2025, regulations 6.1 to 6.4."
        }
      />

      <P>
        The twelve months are counted from the date of the Customs declaration.
        A duty-free or concession permit cannot be used to import a vehicle
        under these regulations. The plan to cancel those permits for good has
        been{" "}
        <InlineLink href="/latest-news/sri-lanka-duty-free-vehicle-permits">
          postponed without a date
        </InlineLink>
        , and they stay suspended.
      </P>

      <H2 id="age">
        The age limit is counted to the bill of lading, not to arrival
      </H2>

      <P>
        A car must be no more than three years old. The count starts at the date
        of manufacture and stops at the date of the bill of lading. A
        certificate that gives a month counts from the 15th. One that gives only
        a year counts from 15 January.
      </P>

      <ToolEmbed id="age" />

      <P>
        Goods vehicles of up to five tonnes have a four-year limit. For other
        countries, see{" "}
        <InlineLink href="/blog/vehicle-import-age-limits-by-country">
          vehicle import age limits by country
        </InlineLink>
        .
      </P>

      <H2 id="inspection">
        A used vehicle needs an approved certificate before it ships
      </H2>

      <P>
        The Department of Imports and Exports Control approves the agencies.
        Five were added for six months from 1 January 2027, alongside those
        already approved.
      </P>

      <Table
        head={["Agency", "Where it is approved to inspect, among others"]}
        rows={[
          [
            "Intertek",
            "Listed in 114 countries, including Japan, the UK, the UAE, India, Thailand, Australia and New Zealand",
          ],
          ["Quality Inspection Services Inc. Japan", "Japan, the UK, the UAE"],
          ["EAA Company Ltd", "Japan, the UK, the UAE, New Zealand, Singapore"],
          ["JEVIC", "Japan, New Zealand, Australia, Singapore"],
          [
            "Automotive Technical Service Europe",
            "Japan, the UK, India, Thailand, Italy",
          ],
        ]}
        caption={
          "Source: Department of Imports and Exports Control notice, read on 1 January 2027. The notice lists more countries for the last three agencies."
        }
      />

      <P>
        The department says an importer can take legal action against an agency
        over a misleading certificate. Before you book, confirm the agency is
        approved for the country the car is leaving.{" "}
        <InlineLink href="/blog/pre-shipment-inspection-for-used-cars">
          What a pre-shipment inspection covers
        </InlineLink>{" "}
        is a separate guide.
      </P>

      <H2 id="paying">Payment goes through a bank that can check you</H2>

      <P>
        Most vehicles are paid for by letter of credit, and licensed banks
        report vehicle credits to the import controller every day. Advance
        payments have had their own rules since 19 June 2026: the importer must
        be registered with Customs, the bank must verify it, and each payment
        carries a unique number. The Cabinet describes limits of 180, 365 or 730
        days for the goods to arrive. The detail is in{" "}
        <InlineLink href="/latest-news/sri-lanka-import-advance-payment-rules">
          the advance payment rules
        </InlineLink>
        .
      </P>

      <P>
        Customs converts the value at its own weekly exchange rate, not at your
        bank’s. For 28 December 2026 to 3 January 2027 it used{" "}
        <Strong>Rs 2.0893 to the yen</Strong> and{" "}
        <Strong>Rs 337.9623 to the US dollar</Strong>. A new schedule comes out
        each week, so the rate that applies is the one in force for your
        declaration. See{" "}
        <InlineLink href="/latest-news/sri-lanka-customs-exchange-rate-vehicles">
          how the Customs rate moves the tax
        </InlineLink>
        .
      </P>

      <H2 id="steps">Importing a vehicle to Sri Lanka in eight steps</H2>

      <H3>1. Check that the vehicle is allowed</H3>

      <P>
        Confirm the tariff code, the production month and the age limit. A
        vehicle brought in against the rules has to be re-exported within 90
        days, at the importer’s cost.
      </P>

      <H3>2. Work out the landed cost</H3>

      <P>
        Estimate the CIF value, compare it with the 85% floor, and run the tax.
        Add bank charges, the clearing agent, port handling and registration.
      </P>

      <H3>3. Get your registrations and tax number in place</H3>

      <P>
        You need a Taxpayer Identification Number. For an advance payment you
        also need to be registered with Customs.
      </P>

      <H3>4. Confirm the vehicle and the seller</H3>

      <P>
        Have the vehicle inspected, and check the auction sheet or service
        record, before money moves.
      </P>

      <H3>5. Arrange payment</H3>

      <P>
        Open the letter of credit or make the advance payment through your bank.
        Check every description, because an amendment costs time and can affect
        which rules apply.
      </P>

      <H3>6. Inspect and ship</H3>

      <P>
        The approved agency issues its certificate, then the vehicle is loaded.
        The date on the bill of lading fixes its age.
      </P>

      <H3>7. Clear Customs</H3>

      <P>
        Your clearing agent lodges the Customs declaration, called the CUSDEC.
        Customs assesses the value and the tax. The 90-day registration clock
        starts on the declaration date.
      </P>

      <H3>8. Register the vehicle</H3>

      <P>
        Take the file to the Department of Motor Traffic, pay the fees and
        register within 90 days. The department does not register
        left-hand-drive vehicles.
      </P>

      <H2 id="documents">The documents you need at each stage</H2>

      <Table
        head={["Stage", "Documents"]}
        rows={[
          [
            "Before shipping",
            "Invoice, export certificate or cancelled foreign registration, inspection certificate",
          ],
          [
            "At the port",
            "Bill of lading, insurance, CUSDEC, duty assessment notice",
          ],
          [
            "At registration",
            "MTA-2 form, identification, photographs, Customs registration and assessment notice, export certificate with an English copy, TIN and affidavit",
          ],
          ["If financed", "MTA-3 form or the mortgage documents"],
        ]}
        caption={
          "Registration documents as listed by the Department of Motor Traffic. Confirm the current list before you go."
        }
      />

      <P>
        A wider rule, which will require a TIN certificate for eight kinds of
        transaction, starts on{" "}
        <InlineLink href="/latest-news/sri-lanka-tin-certificate-vehicle-registration">
          1 April 2027
        </InlineLink>
        . The full file is explained in{" "}
        <InlineLink href="/blog/sri-lanka-car-import-documents-explained">
          Sri Lanka car import documents
        </InlineLink>
        .
      </P>

      <H2 id="registration">
        The 90-day clock is the most expensive rule to miss
      </H2>

      <P>
        The clock runs from the date on the Customs declaration. One day late
        costs the same as a full month. On a CIF value of Rs 5 million, that is
        Rs 150,000.
      </P>

      <ToolEmbed id="late-fee" />

      <P>
        Number plates are a separate queue. Officials said in October 2026 that
        958,651 were outstanding from applications up to 9 March 2026, while
        vehicles registered after that date get plates within 14 days. See{" "}
        <InlineLink href="/latest-news/sri-lanka-number-plate-backlog">
          the number plate backlog
        </InlineLink>
        .
      </P>

      <H2 id="finance">
        A lender can advance 40% on a car that is not yet registered
      </H2>

      <LoanCapTable />

      <P>
        Since 10 November 2026 the lender must also value the vehicle in a set
        way. For a reconditioned import, that means the dealer’s tax invoice or
        the Customs clearance value. The{" "}
        <InlineLink href="/sri-lanka-vehicle-loan-calculator">
          vehicle loan calculator
        </InlineLink>{" "}
        shows the deposit and the repayment, and{" "}
        <InlineLink href="/latest-news/sri-lanka-vehicle-loan-valuation-rules">
          the valuation rules
        </InlineLink>{" "}
        explain which document counts.
      </P>

      <H2 id="source-country">
        Japan supplies most used cars, and the alternatives have a use
      </H2>

      <P>
        About 98% of used cars registered in Sri Lanka in November 2026 came
        from Japan, according to JB Securities. That gives buyers a known
        product: small hybrids, auction sheets and parts already on the island.
        Other right-hand-drive countries suit particular vehicles.
      </P>

      <Table
        head={["Source", "What it suits"]}
        rows={[
          ["Japan", "Small hybrids and compact SUVs, with an auction sheet"],
          ["India", "New compact cars, and a short sea route"],
          ["Thailand", "Pickups and body-on-frame SUVs"],
          ["United Kingdom", "Premium models and full service records"],
          [
            "UAE, Australia, New Zealand",
            "Specific cars, where the price and the history make the case",
          ],
        ]}
      />

      <P>
        Tax does not depend on the source country for most cars, because duty,
        excise and VAT are the same. What changes is the price, the freight and
        the value Customs compares it with. For models, see{" "}
        <InlineLink href="/blog/best-cars-to-import-to-sri-lanka">
          the best cars to import to Sri Lanka
        </InlineLink>
        .
      </P>

      <H2 id="timeline">Plan the dates backwards from two deadlines</H2>

      <P>
        Sea transit to Colombo takes roughly two to four weeks from Japan and
        Thailand, and one to two weeks from India. Finding the vehicle,
        inspecting it and opening the credit come before that, and clearance
        comes after.
      </P>

      <UL>
        <CheckLI>
          <Strong>The bill of lading date</Strong> has to fall before the
          vehicle turns three. Leave room for one missed sailing.
        </CheckLI>
        <CheckLI>
          <Strong>The registration date</Strong> has to fall within 90 days of
          the Customs declaration. Have the buyer, the loan and the TIN ready
          before the ship arrives.
        </CheckLI>
      </UL>

      <H2 id="mistakes">Six mistakes that cost importers money</H2>

      <UL>
        <CheckLI>
          Working out tax on the invoice when the 85% floor is higher.
        </CheckLI>
        <CheckLI>
          Reading the age from the registration year and not the production
          month.
        </CheckLI>
        <CheckLI>
          Choosing an engine a few cc above a band. A 1,501cc hybrid pays over
          Rs 2 million more fixed excise than a 1,500cc one. See{" "}
          <InlineLink href="/latest-news/sri-lanka-hybrid-excise-duty-1500cc">
            the 1,500cc line
          </InlineLink>
          .
        </CheckLI>
        <CheckLI>
          Counting the 90 days from the day the car left the port.
        </CheckLI>
        <CheckLI>
          Booking an inspection agency that is not approved for that country.
        </CheckLI>
        <CheckLI>
          Agreeing a price before the lender confirms how it will value the
          vehicle.
        </CheckLI>
      </UL>

      <H2 id="open-questions">What is still not settled</H2>

      <ConfirmedLedger
        confirmed={[
          "The excise order, 2521/43, is in force from 1 January 2027.",
          "The surcharge order ended on 31 December 2026. We found no extension.",
          "The five new inspection agencies are approved for six months.",
          "The loan caps and valuation rules are in force.",
        ]}
        unconfirmed={[
          "How Customs treats a car that arrived in December and was declared in January.",
          "Whether the 85% valuation floor will be changed, and when.",
          "Whether the new inspection approvals will run past June 2027.",
          "When duty-free vehicle permits will be cancelled or restored.",
        ]}
      />

      <H2 id="tools">Six calculators for the sums on this page</H2>

      <SriLankaToolLinks />

      <H2 id="news">Each change, explained in its own short story</H2>

      <SriLankaNewsLinks />

      <Disclaimer>
        This guide is information, not tax or legal advice. Rates and rules were
        checked on 1 January 2027 against the gazettes, the Customs tariff guide
        and the Central Bank’s directions. They can change by gazette without
        notice. Confirm your own vehicle with{" "}
        <InlineLink href="https://www.customs.gov.lk/">
          Sri Lanka Customs
        </InlineLink>
        , the Department of Motor Traffic and a licensed clearing agent before
        you commit money.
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
          SL.exchangeRates,
          SL.dmt,
          SL.pixampTax,
          SL.pixampValue,
          SL.pixampRegister,
          SL.advanceGazette,
          SL.conventusPayments,
          SL.mirrorRegistrations,
          SL.sundayTimesWto,
          SL.newswirePlates,
        ]}
      />
    </>
  );
}
