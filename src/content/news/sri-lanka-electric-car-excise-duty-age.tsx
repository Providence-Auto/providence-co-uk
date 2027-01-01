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

export default function SriLankaElectricCarExciseDutyAge() {
  return (
    <>
      <Lead>
        An electric car costs more to import into Sri Lanka once it is{" "}
        <Strong>more than one year old</Strong>. The excise rates in force from{" "}
        <Strong>1 January 2027</Strong> charge an 80kW car Rs 24,100 a kilowatt
        in its first year, and Rs 36,200 after that.
      </Lead>

      <H2 id="the-bands">Two things set the rate: power and age</H2>

      <Table
        head={["Motor power", "Up to 1 year old", "Over 1 and up to 3 years"]}
        rows={[
          ["Up to 50kW", "Rs 18,100 per kW", "Rs 36,200 per kW"],
          ["Over 50 to 100kW", "Rs 24,100 per kW", "Rs 36,200 per kW"],
          ["Over 100 to 200kW", "Rs 36,200 per kW", "Rs 60,400 per kW"],
          ["Over 200kW", "Rs 96,600 per kW", "Rs 132,800 per kW"],
        ]}
        caption={
          "Source: Gazette Extraordinary 2521/43. Each rate is followed by “and 10%”."
        }
      />

      <H2 id="the-cost">The birthday adds Rs 1.17 million to an 80kW car</H2>

      <P>
        Take two 80kW cars, both with a CIF value of Rs 5 million. The newer one
        pays <Strong>Rs 6,131,865</Strong> in import tax. The older one pays{" "}
        <Strong>Rs 7,298,305</Strong>. The difference is Rs 1,166,440.
      </P>

      <P>
        On a 150kW car at Rs 7 million, the gap is Rs 4,374,150. An older car is
        normally cheaper to buy, so it has to be cheaper by more than the extra
        tax.
      </P>

      <P>
        Power has steps of its own. A 101kW car pays the higher rate on all 101
        kilowatts.
      </P>

      <H2 id="before-you-choose">Check the build month and the motor</H2>

      <UL>
        <CheckLI>
          Ask for the production month, not the first registration date.
        </CheckLI>
        <CheckLI>
          Work out how old the car will be when it ships, with the{" "}
          <InlineLink href="/sri-lanka-vehicle-age-limit-calculator">
            age limit calculator
          </InlineLink>
          .
        </CheckLI>
        <CheckLI>
          Get a battery health reading. A tax saving does not make up for a worn
          battery.
        </CheckLI>
      </UL>

      <P>
        Run the car through the{" "}
        <InlineLink href="/sri-lanka-vehicle-import-tax-calculator">
          import tax calculator
        </InlineLink>{" "}
        at both ages if it is close to the line. Battery checks are in{" "}
        <InlineLink href="/blog/importing-hybrids-and-evs-to-sri-lanka">
          importing hybrids and EVs to Sri Lanka
        </InlineLink>
        , and every other rule is in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        Calculated on 1 January 2027 on equal CIF values. Confirm the power
        figure and the age with your clearing agent before you commit money.
      </Disclaimer>
    </>
  );
}
