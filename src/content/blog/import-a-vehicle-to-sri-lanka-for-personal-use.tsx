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
import NewsSources from "@/components/news/NewsSources";
import {
  LateFeeTable,
  WorkedTaxTable,
} from "@/components/sri-lanka-tools/ToolDetails";
import { ToolEmbed } from "@/components/sri-lanka-tools/ToolWidget";
import { SL } from "@/config/sri-lanka-sources";

export default function Body() {
  return (
    <>
      <Lead>
        You can import a vehicle to Sri Lanka for your own use without being a
        dealer. The regulations allow{" "}
        <Strong>one vehicle in twelve months</Strong>, registered{" "}
        <Strong>in your own name</Strong> within <Strong>90 days</Strong> of the
        Customs declaration. The hard part is the money: the tax on a typical
        hybrid is about twice what the car costs at the port.
      </Lead>

      <KeyTakeaways
        items={[
          "One vehicle in twelve months, counted from the date of the Customs declaration.",
          "The car must be three years old or less on the date of its bill of lading.",
          "The tax is the same for you as for a dealer. There is no personal-use discount.",
          <>
            A lender can advance up to <Strong>40%</Strong> of the value of a
            car not yet registered.
          </>,
          "You need a Taxpayer Identification Number, with an affidavit, to register it.",
          <>
            Registering late costs <Strong>3% of the CIF value a month</Strong>,
            and no waiver is allowed.
          </>,
        ]}
      />

      <H2 id="before-you-start">
        Check these five things before you choose a car
      </H2>

      <UL>
        <CheckLI>
          <Strong>Your twelve months.</Strong> If you imported a vehicle less
          than a year ago, wait until the anniversary of its Customs
          declaration.
        </CheckLI>
        <CheckLI>
          <Strong>Your tax number.</Strong> Get your TIN from the Inland Revenue
          Department early. Demand for certificates was high enough in 2026 that
          a related rule was delayed to April 2027.
        </CheckLI>
        <CheckLI>
          <Strong>Your bank.</Strong> Ask which payment methods it offers for a
          private vehicle import, and what it needs to open a letter of credit.
        </CheckLI>
        <CheckLI>
          <Strong>Your name.</Strong> The invoice, the credit, the Customs
          declaration and the registration should all carry the same name.
        </CheckLI>
        <CheckLI>
          <Strong>Your steering side.</Strong> The car must be right-hand drive.
          The Department of Motor Traffic does not register left-hand-drive
          vehicles.
        </CheckLI>
      </UL>

      <H2 id="budget">The tax costs more than the car on most models</H2>

      <P>
        Here is a 1,496cc petrol hybrid, more than one year old, with a CIF
        value of Rs 4.8 million.
      </P>

      <WorkedTaxTable />

      <P>Change the figures to match the car you have in mind.</P>

      <ToolEmbed id="tax" />

      <P>
        Three costs are not in that total. The vehicle entitlement levy and
        Customs fees come to about Rs 19,000, by one Sri Lankan calculator’s
        figures. Bank charges, the clearing agent and port handling depend on
        who you use. Registration and insurance come last.
      </P>

      <Callout
        title="The price you pay may not be the value you are taxed on"
        tone="amber"
      >
        <p>
          For a used car, Customs works from at least 85% of the price of the
          same model new in the exporting country. A bargain price abroad does
          not cut the tax below that floor. Find the new price of the model
          before you set your budget.
        </p>
      </Callout>

      <H2 id="which-car">The engine size matters more than the badge</H2>

      <P>
        The fixed excise duty rises in steps. Just under a step is a good place
        to be.
      </P>

      <Table
        head={["Petrol hybrid", "Fixed excise duty"]}
        rows={[
          ["Up to 1,000cc", "Rs 1,810,900 for the car"],
          ["1,300cc", "Rs 3,575,000"],
          ["1,500cc", "Rs 5,175,000"],
          ["1,600cc", "Rs 7,680,000"],
          ["1,800cc", "Rs 11,340,000"],
        ]}
        caption={
          "The gazette’s rate per cc multiplied by the capacity. Customs duty, the added 10%, luxury tax, VAT and SSCL come on top."
        }
      />

      <P>
        Electric cars are charged by motor power, and the rate goes up once the
        car is more than a year old. Set two cars side by side in the{" "}
        <InlineLink href="/sri-lanka-vehicle-tax-comparison">
          vehicle tax comparison
        </InlineLink>
        , or read{" "}
        <InlineLink href="/blog/importing-hybrids-and-evs-to-sri-lanka">
          importing hybrids and EVs to Sri Lanka
        </InlineLink>{" "}
        for the battery checks.
      </P>

      <H2 id="age">Ask for the production month before you agree a price</H2>

      <P>
        Age is counted from the month the car was built to the date on its bill
        of lading. Japanese auction sheets usually show the year of first
        registration, which can be months after the car was built.
      </P>

      <ToolEmbed id="age" />

      <P>
        If the limit falls within a few weeks of your sailing date, choose
        another car. One missed ship can make it ineligible, and an ineligible
        car has to be sent back at your cost.
      </P>

      <H2 id="paying">
        You will pay in stages, and a loan covers less than half
      </H2>

      <Table
        head={["When", "What you pay"]}
        rows={[
          [
            "Opening the credit",
            "The bank’s margin and charges, or the advance payment",
          ],
          ["Shipping documents released", "The balance of the CIF value"],
          ["Customs clearance", "All the import tax, in one payment"],
          [
            "Port and clearing agent",
            "Handling, storage if any, and the agent’s fee",
          ],
          ["Registration", "The department’s fees, plus insurance"],
        ]}
        caption={
          "The order is typical. Your bank sets its own margin and timing."
        }
      />

      <P>
        If you pay in advance and not by letter of credit, the rules from June
        2026 apply. You must be registered with Customs, your bank must check
        that registration, and the car has to arrive within the time limit your
        bank confirms. Read{" "}
        <InlineLink href="/latest-news/sri-lanka-import-advance-payment-rules">
          the advance payment rules
        </InlineLink>{" "}
        before you send money.
      </P>

      <P>
        A lender can advance up to 40% of the value of an unregistered car. Use
        this to see what is left for you to find.
      </P>

      <ToolEmbed id="loan" />

      <H2 id="inspection">
        Inspect the car twice: once for you, once for the certificate
      </H2>

      <P>
        The approved agency’s certificate is for the import controller. It is
        not a promise that the car is a good one. Have the car’s condition
        checked as well, before you pay.
      </P>

      <UL>
        <CheckLI>
          For a car from a Japanese auction, read the auction sheet and its
          grade.
        </CheckLI>
        <CheckLI>
          For a hybrid or electric car, ask for a battery test result.
        </CheckLI>
        <CheckLI>
          Check the chassis number against the export certificate and the
          invoice.
        </CheckLI>
        <CheckLI>
          After it arrives, compare the chassis number on the{" "}
          <InlineLink href="https://services.customs.gov.lk/vehicles">
            Customs vehicle verification portal
          </InlineLink>
          .
        </CheckLI>
      </UL>

      <P>
        Five more agencies have been able to issue the certificate{" "}
        <InlineLink href="/latest-news/sri-lanka-vehicle-inspection-agencies-2027">
          since 1 January 2027
        </InlineLink>
        , which helps most with cars from outside Japan.
      </P>

      <H2 id="register">Register in your own name within 90 days</H2>

      <P>
        The 90 days start on the date of the Customs declaration. Port delays
        and missing documents do not stop the clock.
      </P>

      <LateFeeTable />

      <P>
        Work out your own deadline with the{" "}
        <InlineLink href="/sri-lanka-vehicle-registration-late-fee-calculator">
          registration late fee calculator
        </InlineLink>
        . The papers to take are listed in{" "}
        <InlineLink href="/blog/sri-lanka-car-import-documents-explained">
          Sri Lanka car import documents
        </InlineLink>
        .
      </P>

      <H2 id="self-or-dealer">
        Importing yourself saves a margin and adds a job
      </H2>

      <Table
        head={["", "Import it yourself", "Through a registered importer"]}
        rows={[
          ["Import tax", "The same", "The same"],
          ["Vehicles allowed", "One in twelve months", "No fixed number"],
          [
            "Who carries the deadline",
            "You",
            "The importer, until it is registered to you",
          ],
          ["Who carries the age and inspection risk", "You", "The importer"],
          [
            "What you pay on top",
            "Bank, agent and your time",
            "The importer’s margin",
          ],
        ]}
      />

      <P>
        The choice comes down to one question. If the car turns out to be worth
        less, taxed higher or cleared later than planned, who pays? When you
        import it yourself, you do.
      </P>

      <P>
        Importing for a business that sells vehicles is a different route, with
        its own guide:{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules-for-dealers">
          Sri Lanka vehicle import rules for dealers
        </InlineLink>
        . Every rule and every recent change is in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full guide to Sri Lanka vehicle import rules
        </InlineLink>
        .
      </P>

      <Disclaimer>
        This guide is information, not tax, legal or financial advice. Rates and
        rules were checked on 1 January 2027 and can change by gazette without
        notice. Confirm your own case with{" "}
        <InlineLink href="https://www.customs.gov.lk/">
          Sri Lanka Customs
        </InlineLink>
        , the Department of Motor Traffic, your bank and a licensed clearing
        agent before you commit money.
      </Disclaimer>

      <NewsSources
        sources={[
          SL.importRegs,
          SL.excise2027,
          SL.tariff,
          SL.ltvDirections,
          SL.dmt,
          SL.economynextImf,
          SL.advanceGazette,
          SL.conventusPayments,
          SL.pixampTax,
          SL.pixampValue,
        ]}
      />
    </>
  );
}
