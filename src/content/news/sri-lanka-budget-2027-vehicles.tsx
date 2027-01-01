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

export default function SriLankaBudget2027Vehicles() {
  return (
    <>
      <Lead>
        Sri Lanka’s Budget 2027, presented on <Strong>12 November 2026</Strong>,
        announced no change to vehicle import tax. It put money into registering
        vehicles instead. The tax change came seven weeks later, by gazette, on
        31 December.
      </Lead>

      <H2 id="the-money">Where the vehicle money goes</H2>

      <Table
        head={["Item", "Amount"]}
        rows={[
          ["Digital vehicle registration and transfer", "Rs 700 million"],
          ["Department of Motor Traffic office, Werahera", "Rs 600 million"],
          ["Driver demerit and enforcement system", "Rs 1,500 million"],
          [
            "Allowance for officers using their own vehicle",
            "Rs 50,000 to Rs 100,000 a month",
          ],
        ]}
        caption={
          "From the Budget coverage by Ada Derana and summaries by Waltex and TEPL."
        }
      />

      <P>
        The allowance for officers with an electric vehicle goes up by 150% from
        July 2027. That could add some demand for electric cars, but the Budget
        papers we read give no estimate.
      </P>

      <H2 id="the-lesson">A quiet Budget is not a quiet year</H2>

      <P>
        Anyone who took November as the all-clear was wrong by New Year’s Day.
        Vehicle excise duty is set under an Act that lets the minister change
        rates by order, and the{" "}
        <InlineLink href="/latest-news/sri-lanka-vehicle-excise-duty-january-2027">
          January 2027 excise order
        </InlineLink>{" "}
        is an example.
      </P>

      <UL>
        <CheckLI>
          Check the gazette list on the day you open a letter of credit, not the
          Budget speech.
        </CheckLI>
        <CheckLI>
          Ask for quotes that say which date’s tax rates they use.
        </CheckLI>
        <CheckLI>
          Keep some money in reserve for a change while the ship is at sea.
        </CheckLI>
      </UL>

      <H2 id="registration">Registration is where the help is needed</H2>

      <P>
        Importers have 90 days to register a vehicle, and pay 3% of its CIF
        value a month if they are late. The{" "}
        <InlineLink href="/sri-lanka-vehicle-registration-late-fee-calculator">
          late fee calculator
        </InlineLink>{" "}
        gives the deadline. Plates are a separate problem, covered in{" "}
        <InlineLink href="/latest-news/sri-lanka-number-plate-backlog">
          the number plate backlog
        </InlineLink>
        . The full set of rules is in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        Budget figures are allocations as reported in November 2026. They are
        not launch dates or guarantees of spending.
      </Disclaimer>
    </>
  );
}
