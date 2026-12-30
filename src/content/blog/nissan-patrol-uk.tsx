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

// Which Nissan Patrol can be imported into the UK, sorted by age because age
// decides vehicle approval. Approval, licence and import steps are from GOV.UK
// and the duty rate from the UK Trade Tariff, all read on 31 December 2026.
// The contextual landing-page link (brand-position.md §12) closes "which one".

export default function Body() {
  return (
    <>
      <Lead>
        Nissan does not sell the Patrol new in the UK, but you can import one.
        The car&rsquo;s age decides how: a Patrol over ten years old needs no
        vehicle approval, a newer one does, and the current Y63 also weighs more
        than a standard car licence covers.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Over ten years old:</Strong> no vehicle approval. That
            covers nearly every Y61 and the first Y62s.
          </>,
          <>
            <Strong>Under ten years old:</Strong> the car needs Individual
            Vehicle Approval (IVA) before the DVLA will register it.
          </>,
          <>
            <Strong>The new Y63</Strong> is rated at 3,550 kg. A car licence
            from 1997 onwards stops at 3,500 kg, so you need category C1.
          </>,
          <>
            Plan on <Strong>10% customs duty and 20% VAT</Strong>, whichever
            Patrol you choose.
          </>,
        ]}
      />

      <H2 id="can-you-buy">Can you buy a Nissan Patrol in the UK?</H2>
      <P>
        Not new from Nissan. The Patrol is not among the new cars on Nissan
        UK&rsquo;s website, checked on 31 December 2026, and we have found no
        announcement that the Y63 will be sold here. A UK buyer who wants one
        either finds a used car already registered in Britain or imports one.
      </P>

      <H2 id="routes">Your three routes, by the age of the car</H2>
      <Table
        head={["Patrol", "Where from", "Vehicle approval", "Car licence"]}
        rows={[
          [
            "Y61, and any Y62 over ten years old",
            "Australia for both; Japan for the Y61, sold there as the Safari",
            "Not needed",
            "Check the car's plate",
          ],
          [
            "Y62 under ten years old",
            "Australia",
            "IVA needed",
            "At or just over the limit: check the car's plate",
          ],
          [
            "Y63, the current model",
            "Australia, where deliveries began in December 2026",
            "IVA needed",
            "Over the limit: C1 needed",
          ],
        ]}
        caption="Approval: GOV.UK, exemptions from vehicle approval. Licence: GOV.UK, driving licence categories. Both read 31 December 2026."
      />
      <P>
        Nissan launched the right-hand-drive Y62 in Australia in{" "}
        <InlineLink href="https://web1.goauto.com.au/nissan/patrol/new-nissan-patrol-rolls-in/2013-02-05/4998.html">
          February 2013
        </InlineLink>
        , so the earliest cars have already passed ten years. The date that
        matters is on the car&rsquo;s own registration papers, not the model
        year in the advert.
      </P>

      <H2 id="approval">Does an imported Patrol need vehicle approval?</H2>
      <P>
        GOV.UK exempts cars with eight passenger seats or fewer, not counting
        the driver, once they are{" "}
        <InlineLink href="https://www.gov.uk/vehicle-approval/exemptions-from-vehicle-approval">
          over ten years old
        </InlineLink>
        . The exemption for cars sets no weight limit, so a heavy Patrol
        qualifies on age like any other car.
      </P>
      <P>
        A younger one goes through IVA. There are two levels, and the car
        decides which:
      </P>
      <UL>
        <CheckLI>
          <Strong>Normal IVA</Strong> is the level for a right-hand-drive Patrol
          imported from Australia, unless you lived there and are bringing your
          own car home. It needs documents proving the car meets the standards
          as well as an inspection.
        </CheckLI>
        <CheckLI>
          <Strong>Basic IVA</Strong> is open to left-hand-drive cars, which
          includes a Patrol from the Gulf. It is mainly a visual inspection.
        </CheckLI>
      </UL>
      <P>
        DVSA&rsquo;s inspection fee for a car is £199 in working hours. The
        proof of compliance is the harder part, because Nissan does not sell the
        Patrol here. Our guide to the{" "}
        <InlineLink href="/blog/iva-test-requirements">
          IVA test requirements
        </InlineLink>{" "}
        lists what the examiner checks.
      </P>

      <H2 id="licence">Can you drive a Patrol on your licence?</H2>
      <P>
        If you passed your car test on or after 1 January 1997, you can drive a
        petrol or diesel vehicle with a maximum authorised mass of up to 3,500
        kg. Nissan rates every Australian Y63 at 3,550 kg. The limit is about
        the rated figure on the car&rsquo;s plate, so driving it empty does not
        help.
      </P>
      <P>
        If you passed before 1 January 1997, you can usually drive a vehicle and
        trailer up to 8,250 kg combined, which covers a Y63. We set out the
        weights by model, and how to add C1, in{" "}
        <InlineLink href="/blog/nissan-patrol-car-licence-weight">
          can you drive a Nissan Patrol on a car licence?
        </InlineLink>
      </P>

      <H2 id="tax">What tax do you pay on an imported Patrol?</H2>
      <Table
        head={["Charge", "Rate", "Charged on"]}
        rows={[
          [
            "Customs duty",
            "10%",
            "The value of the car, including shipping to the UK",
          ],
          ["Import VAT", "20%", "The car, delivery and the customs duty"],
          [
            "Road tax, general rate",
            "£375 a year",
            "A car with an engine over 1,549cc that is registered without a CO₂ certificate",
          ],
        ]}
        caption="Duty: UK Trade Tariff, heading 8703 24, petrol cars over 3,000cc, new and used. VAT: GOV.UK, importing vehicles into the UK. Road tax: Vehicle Excise and Registration Act 1994, Schedule 1. All read 31 December 2026."
      />
      <Callout
        title="Don't count on 0% duty for a Japan-built Patrol"
        tone="amber"
      >
        <p>
          The Y63 is built in Japan, and the UK charges no duty on cars that
          qualify under its trade deal with Japan. Qualifying takes proof of
          origin, and goods passing through another country have to stay under
          customs control on the way. A car that has been sold in Australia may
          not meet that. Ask HMRC before you budget for anything below 10%.
        </p>
      </Callout>
      <P>
        Road tax can work differently on a young car whose approval certificate
        shows a CO₂ figure. Our{" "}
        <InlineLink href="/blog/japanese-import-road-tax-uk">
          guide to road tax on imports
        </InlineLink>{" "}
        explains the case that the DVLA has not published an answer to. Weight
        is a second question for a Y63: motorhomes over 3,500 kg are taxed in a
        different class, and we found no equivalent rule for cars, so ask the
        DVLA which class it will use.
      </P>

      <H2 id="steps">The steps after the car lands</H2>
      <UL>
        <CheckLI>
          An import declaration is made and the duty and VAT are paid at the
          border.
        </CheckLI>
        <CheckLI>
          HMRC is told within 14 days of the car arriving, through NOVA.
        </CheckLI>
        <CheckLI>
          The car goes through IVA if it is under ten years old, and an MOT if
          it is old enough to need one.
        </CheckLI>
        <CheckLI>
          You register and tax it with the DVLA, then insure it before driving.
        </CheckLI>
      </UL>
      <P>
        The full process, with the forms, is in{" "}
        <InlineLink href="/blog/registering-an-imported-car-in-the-uk">
          registering an imported car in the UK
        </InlineLink>
        .
      </P>

      <H2 id="which-one">Which Patrol suits you?</H2>
      <UL>
        <CheckLI>
          <Strong>For the simplest registration,</Strong> a Y61 or an early Y62
          that is over ten years old. There is no approval to pass.
        </CheckLI>
        <CheckLI>
          <Strong>For the V8 with fewer miles,</Strong> a later Y62. Get the
          rated weight in writing first and allow for IVA.
        </CheckLI>
        <CheckLI>
          <Strong>For the current car,</Strong> a Y63, if you hold C1 or passed
          your test before 1997, and you accept being early to put one through
          IVA.
        </CheckLI>
      </UL>
      <P>
        If the Y63 is the one, you can{" "}
        <InlineLink href="/b2c/gallery/nissan-patrol-y63">
          import a Nissan Patrol
        </InlineLink>{" "}
        in any of its six Australian grades with a landed quote worked out
        before you commit.
      </P>

      <H2 id="sources">Sources</H2>
      <UL>
        <CheckLI>
          <InlineLink href="https://www.gov.uk/importing-vehicles-into-the-uk">
            GOV.UK, Importing vehicles into the UK
          </InlineLink>
          , read 31 December 2026
        </CheckLI>
        <CheckLI>
          <InlineLink href="https://www.gov.uk/vehicle-approval">
            GOV.UK, Vehicle approval
          </InlineLink>
          , read 31 December 2026
        </CheckLI>
        <CheckLI>
          <InlineLink href="https://www.gov.uk/government/publications/individual-vehicle-approval-inspection-fees/vehicle-approval-test-costs-cars">
            DVSA, Vehicle approval test costs: cars
          </InlineLink>
          , updated 30 October 2026
        </CheckLI>
        <CheckLI>
          <InlineLink href="https://www.gov.uk/driving-licence-categories">
            GOV.UK, Driving licence categories
          </InlineLink>
          , read 31 December 2026
        </CheckLI>
        <CheckLI>
          <InlineLink href="https://www.trade-tariff.service.gov.uk/headings/8703">
            UK Trade Tariff, heading 8703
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
          <InlineLink href="https://torquecafe.com/car-news-y62-nissan-patrol-running-out-australia/">
            TorqueCafe, on the first Y63 deliveries in Australia
          </InlineLink>
          , 11 December 2026
        </CheckLI>
      </UL>

      <Disclaimer>
        Duty, VAT, road tax and approval rules change, and the right answer
        depends on the exact car. Confirm the current position with HMRC, the
        DVLA and DVSA before you commit.
      </Disclaimer>
    </>
  );
}
