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

export default function SriLankaBatteryImportLevy2027() {
  return (
    <>
      <Lead>
        Sri Lanka removed a <Strong>10% ports levy</Strong> from two types of
        battery on <Strong>1 January 2027</Strong>. It did not remove customs
        duty, and it did not cover all vehicle batteries, as some early reports
        said. The order is Gazette Extraordinary 2520/27 of 24 December 2026.
      </Lead>

      <H2 id="what-was-cut">Two tariff lines lost one levy</H2>

      <Table
        head={["Battery", "Tariff code", "What changed"]}
        rows={[
          ["Other lead-acid", "8507.20.90", "Ports levy removed"],
          ["Other lithium-ion", "8507.60.90", "Ports levy removed"],
          [
            "Starter battery for an engine",
            "8507.10",
            "Not listed in the order",
          ],
        ]}
        caption={"Source: reports of Gazette 2520/27 in Daily FT and Onlanka."}
      />

      <P>
        The levy is charged under the Ports and Airports Development Levy Act,
        No. 18 of 2011. It is a different tax from customs duty.
      </P>

      <H2 id="the-mix-up">How the story got wider than the gazette</H2>

      <P>
        Several outlets reported that customs duty had been scrapped on all
        vehicle batteries. Lanka Newspapers added a correction on 28 December,
        which says the exemption applies only to the ports levy. The purpose
        given in the Budget was storage for rooftop solar power.
      </P>

      <H2 id="for-owners">What it means for hybrid and electric car owners</H2>

      <P>
        A complete imported car does not pay the ports levy, so its tax is the
        same as before. A replacement lithium-ion pack could cost less if it
        comes in under the exempted code.
      </P>

      <UL>
        <CheckLI>
          Ask the supplier for the tariff code on the import declaration.
        </CheckLI>
        <CheckLI>
          Ask whether the quote was worked out before or after 1 January.
        </CheckLI>
        <CheckLI>
          On a used hybrid or electric car, get a battery test before you pay
          for the car.
        </CheckLI>
      </UL>

      <P>
        Battery checks are explained in{" "}
        <InlineLink href="/blog/importing-hybrids-and-evs-to-sri-lanka">
          importing hybrids and EVs to Sri Lanka
        </InlineLink>
        . The rates for the cars themselves are in{" "}
        <InlineLink href="/latest-news/sri-lanka-electric-car-excise-duty-age">
          the electric car tax story
        </InlineLink>{" "}
        and{" "}
        <InlineLink href="/blog/sri-lanka-vehicle-import-rules">
          the full import rules guide
        </InlineLink>
        .
      </P>

      <Disclaimer>
        The gazette is cited here through press reports. Confirm the tariff code
        of a battery with Sri Lanka Customs before you order.
      </Disclaimer>
    </>
  );
}
