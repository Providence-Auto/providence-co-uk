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

// The UK category B weight limit applied to each Patrol. The rule is GOV.UK's,
// read 31 December 2026. Two figures are published for the last Y62
// (3,505 kg on carsales for the 2025 car, 3,500 kg on CarExpert), so the
// page reports both and sends the reader to the car's own plate.

export default function Body() {
  return (
    <>
      <Lead>
        Not the new one, if you passed your UK car test on or after 1 January
        1997. That licence covers petrol and diesel vehicles up to 3,500 kg, and
        the Nissan Patrol Y63 is rated at 3,550 kg. You need category C1. If you
        passed before 1997, you can usually drive it already.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            The limit is <Strong>3,500 kg maximum authorised mass</Strong>, the
            most the car is allowed to weigh fully loaded.
          </>,
          <>
            <Strong>Every Australian Y63 is 3,550 kg.</Strong> The grade makes
            no difference.
          </>,
          <>
            <Strong>The Y62 sits on the line.</Strong> Published figures say
            both 3,500 kg and 3,505 kg, so check the plate on the car.
          </>,
          <>
            Adding C1 takes a <Strong>medical form signed by a doctor</Strong>{" "}
            and a further driving test.
          </>,
        ]}
      />

      <H2 id="what-it-measures">What does the 3,500 kg limit measure?</H2>
      <P>
        It measures the maximum authorised mass, or MAM: the car plus the most
        people, luggage and fuel it is allowed to carry. Australian documents
        call the same thing gross vehicle mass, or GVM. The figure is fixed for
        the car and printed on its plate.
      </P>
      <P>
        That is why driving alone with an empty boot does not help. A Y63 weighs
        between 2,702 and 2,816 kg empty, well under 3,500 kg, but the licence
        rule looks at the 3,550 kg it is rated to carry.
      </P>

      <H2 id="by-generation">Which Nissan Patrols are over 3,500 kg?</H2>
      <Table
        head={["Patrol", "Rated weight", "On a post-1997 car licence?"]}
        rows={[
          [
            "Y61",
            "Around 3,000 kg on the Australian wagon listings we checked",
            "Usually yes. Check the plate",
          ],
          [
            "Y62 Ti and Ti-L",
            "3,500 kg or 3,505 kg, depending on the source",
            "Only if the plate says 3,500 kg or less",
          ],
          ["Y62 Warrior", "3,620 kg", "No"],
          [<Strong key="y63">Y63, all six grades</Strong>, "3,550 kg", "No"],
        ]}
        caption="Y63: Nissan Australia, 19 November 2026. Y62: carsales, 2025 Ti-L (3,505 kg), and CarExpert, 23 November 2026 (3,500 kg, and 3,620 kg for the Warrior)."
      />
      <Callout title="Five kilograms can decide it" tone="amber">
        <p>
          Carsales lists the 2025 Y62 Ti-L at 3,505 kg and CarExpert gives 3,500
          kg. On a car licence from 1997 onwards the first is over the limit and
          the second is not. Ask for a photograph of the plate on the actual car
          before you commit to one.
        </p>
      </Callout>

      <H2 id="before-1997">What if you passed your test before 1997?</H2>
      <P>
        GOV.UK says drivers who passed before 1 January 1997 are usually allowed
        to drive a vehicle and trailer combination of up to 8,250 kg. A Y63 on
        its own is well inside that. Check that your own photocard still lists
        C1 before you rely on it.
      </P>

      <H2 id="add-c1">How do you add C1 to your licence?</H2>
      <P>
        C1 covers vehicles between 3,500 and 7,500 kg. You need a full car
        licence first, then:
      </P>
      <UL>
        <CheckLI>
          <Strong>Apply for provisional C1</Strong> with form D2 and form D4.
          The D4 is a medical report that a doctor fills in.
        </CheckLI>
        <CheckLI>
          <Strong>Send both with your photocard licence</Strong> to the DVLA.
          There is no application fee, though the doctor may charge.
        </CheckLI>
        <CheckLI>
          <Strong>Pass the driving test</Strong> for the new category.
        </CheckLI>
      </UL>

      <H2 id="towing">Does towing change the answer?</H2>
      <P>
        Not for the car itself. A category B licence lets you tow a trailer of
        up to 3,500 kg, but only behind a vehicle that is within your licence. A
        3,550 kg Patrol is outside category B with or without a trailer. A
        trailer over 750 kg behind a C1 vehicle needs C1E.
      </P>

      <H2 id="electric">Does the 4,250 kg allowance cover a Patrol?</H2>
      <P>
        No. The higher 4,250 kg limit is for zero-emission vehicles only,
        meaning electric or hydrogen. Every Patrol runs on petrol or diesel.
      </P>

      <H2 id="other-countries">Is it the same outside the UK?</H2>
      <P>
        This page covers UK licences. Other countries set their own limits, and
        we have not been able to confirm the Irish or New Zealand rule at its
        official source. Ask your licensing authority, and give it the rated
        weight from the plate.
      </P>
      <P>
        If you are still choosing between generations,{" "}
        <InlineLink href="/blog/nissan-patrol-uk">
          which Nissan Patrols can you import to the UK
        </InlineLink>{" "}
        sets out approval and tax for each. If you hold C1 or passed before
        1997, you can{" "}
        <InlineLink href="/b2c/gallery/nissan-patrol-y63">
          import a Nissan Patrol
        </InlineLink>{" "}
        Y63 with a landed quote worked out before you commit.
      </P>

      <H2 id="sources">Sources</H2>
      <UL>
        <CheckLI>
          <InlineLink href="https://www.gov.uk/driving-licence-categories">
            GOV.UK, Driving licence categories
          </InlineLink>
          , read 31 December 2026
        </CheckLI>
        <CheckLI>
          <InlineLink href="https://www.gov.uk/become-lorry-bus-driver/applying-for-a-bus-or-lorry-provisional-entitlement">
            GOV.UK, Applying for a provisional bus or lorry entitlement
          </InlineLink>
          , read 31 December 2026
        </CheckLI>
        <CheckLI>
          <InlineLink href="https://australia.nissannews.com/en-AU/releases/weighed-measured-and-ready-to-go-full-specifications-for-the-all-new-nissan-patrol-confirmed">
            Nissan Australia, full specifications for the all-new Patrol
          </InlineLink>
          , 19 November 2026
        </CheckLI>
        <CheckLI>
          <InlineLink href="https://www.carexpert.com.au/car-news/nissan-denies-raising-patrol-gvm-to-bypass-emissions-rules">
            CarExpert, on the Patrol&rsquo;s rated weight
          </InlineLink>
          , 23 November 2026
        </CheckLI>
        <CheckLI>
          <InlineLink href="https://www.carsales.com.au/research/nissan/patrol/2025/ti-l/">
            carsales, 2025 Nissan Patrol Ti-L specifications
          </InlineLink>
          , read 31 December 2026
        </CheckLI>
      </UL>

      <Disclaimer>
        Licence rules change, and yours depends on when you passed and what your
        photocard shows. Check your own categories with the DVLA before you
        commit to a car.
      </Disclaimer>
    </>
  );
}
