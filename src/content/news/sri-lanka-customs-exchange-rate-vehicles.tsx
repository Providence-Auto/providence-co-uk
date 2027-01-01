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

export default function SriLankaCustomsExchangeRateVehicles() {
  return (
    <>
      <Lead>
        Sri Lanka Customs used a rate of <Strong>Rs 2.0893 to the yen</Strong>{" "}
        and <Strong>Rs 337.9623 to the US dollar</Strong> for the week of{" "}
        <Strong>28 December 2026 to 3 January 2027</Strong>. That rate, and not
        your bank’s, sets the rupee value on which import tax is charged.
      </Lead>

      <H2 id="the-rates">
        The rates for the seven countries most buyers ask about
      </H2>

      <Table
        head={["Currency", "Rupees for one unit"]}
        rows={[
          ["Japanese yen", "2.0893"],
          ["US dollar", "337.9623"],
          ["Pound sterling", "431.7806"],
          ["UAE dirham", "92.0126"],
          ["Indian rupee", "3.6399"],
          ["Thai baht", "9.9258"],
          ["Australian dollar", "220.1148"],
          ["New Zealand dollar", "181.9589"],
        ]}
        caption={
          "Source: Sri Lanka Customs rates of exchange, signed on 24 December 2026."
        }
      />

      <H2 id="five-percent">A 5% move in the yen on one hybrid</H2>

      <P>A 1,496cc hybrid has a CIF value of 2.4 million yen.</P>

      <Table
        head={["", "At Rs 2.0893", "If the yen costs 5% more"]}
        rows={[
          ["CIF value", "Rs 5,014,320", "Rs 5,265,036"],
          ["Import tax", "Rs 10,038,779", "Rs 10,229,756"],
          ["Landed cost", "Rs 15,053,099", "Rs 15,494,792"],
        ]}
        caption={
          "Our calculation on the January 2027 rates. The 5% is an example and not a forecast."
        }
      />

      <P>
        The landed cost rises by <Strong>Rs 441,693</Strong>, or 2.9%. It is
        less than 5% because the fixed excise is set in rupees.
      </P>

      <H2 id="what-it-means">
        The rupee was weaker against most of them in 2026
      </H2>

      <P>
        The rupee closed 2026 at about 334 to the dollar, 7.4% weaker than a
        year earlier. Against the yen it moved less: the Central Bank’s selling
        rate rose by 3.89%. So a dollar-priced car became dearer faster than a
        yen-priced one.
      </P>

      <UL>
        <CheckLI>
          Ask for the CIF value in the seller’s currency as well as in rupees.
        </CheckLI>
        <CheckLI>
          Ask which exchange rate the quote uses, and for what date.
        </CheckLI>
        <CheckLI>
          Check the distance to the{" "}
          <InlineLink href="/latest-news/sri-lanka-vehicle-luxury-tax-threshold">
            luxury tax threshold
          </InlineLink>
          .
        </CheckLI>
      </UL>

      <P>
        Put the rupee value into the{" "}
        <InlineLink href="/sri-lanka-vehicle-import-tax-calculator">
          import tax calculator
        </InlineLink>{" "}
        to test a different rate. The other rules are in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        The Customs rates were read on 1 January 2027 and change weekly. Nothing
        here predicts an exchange rate.
      </Disclaimer>
    </>
  );
}
