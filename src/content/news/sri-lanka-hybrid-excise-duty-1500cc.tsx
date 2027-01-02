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

export default function SriLankaHybridExciseDuty1500cc() {
  return (
    <>
      <Lead>
        A petrol hybrid with a 1,500cc engine pays <Strong>Rs 5,175,000</Strong>{" "}
        of fixed excise duty in Sri Lanka. One with a 1,501cc engine pays{" "}
        <Strong>Rs 7,204,800</Strong>. The gazette in force from{" "}
        <Strong>1 January 2027</Strong> kept that step and added 10% to both
        sides of it.
      </Lead>

      <H2 id="the-step">The higher rate applies to the whole engine</H2>

      <P>
        Each band has a rate per cc, and the rate covers every cc in the engine.
        Petrol hybrids pay Rs 3,450 a cc up to 1,500cc and Rs 4,800 from 1,501cc
        to 1,600cc.
      </P>

      <Table
        head={[
          "Petrol hybrid, CIF Rs 5 million",
          "Fixed excise",
          "Total import tax",
        ]}
        rows={[
          ["1,500cc", "Rs 5,175,000", "Rs 10,044,500"],
          ["1,501cc", "Rs 7,204,800", "Rs 12,490,409"],
          ["1,598cc", "Rs 7,670,400", "Rs 13,051,457"],
          ["1,798cc", "Rs 11,327,400", "Rs 17,458,142"],
        ]}
        caption={
          "For a car more than one year old. Calculated from Gazette 2521/43 and the Customs tariff guide."
        }
      />

      <P>
        The extra cc costs <Strong>Rs 2,445,909</Strong> in total, because VAT
        and the social security levy are charged on the excise.
      </P>

      <H2 id="what-it-means">It explains what is on the road</H2>

      <P>
        Cars sold as 1.5 litre sit just under the line, which is where a buyer
        wants them. A 1.8-litre hybrid at the same price costs over Rs 7 million
        more in tax.
      </P>

      <UL>
        <CheckLI>
          Ask for the exact engine capacity, in cc, from the export certificate.
        </CheckLI>
        <CheckLI>
          Compare the whole tax bill and not the purchase price.
        </CheckLI>
        <CheckLI>
          Look again at a plug-in or electric version, which uses a different
          table.
        </CheckLI>
      </UL>

      <P>
        Put two engines side by side in the{" "}
        <InlineLink href="/sri-lanka-vehicle-tax-comparison">
          vehicle tax comparison
        </InlineLink>
        . For battery checks, see{" "}
        <InlineLink href="/blog/importing-hybrids-and-evs-to-sri-lanka">
          importing hybrids and EVs to Sri Lanka
        </InlineLink>
        . The rest of the rules are in{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        Calculated on 1 January 2027 on equal CIF values. Customs assesses each
        car on its own documents and can use a different value.
      </Disclaimer>
    </>
  );
}
