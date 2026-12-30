import {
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

// GOV.UK form V267 (updated 18 January 2024), GOV.UK vehicle registration,
// HMRC VAT Notice 728, FRCS customs FAQs and the Mauritius Control of
// Imports Regulations 2017 (GN 160 of 2017), read 31 December 2026. Kenya:
// the KEBS notice of 24 November 2026 as reported by The Star.

export default function Body() {
  return (
    <>
      <Lead>
        A car can leave the factory in the spring, cross an ocean with 40 km on
        the odometer and still be a used car when it lands. Each country has its
        own test, and most of them look at the registration history before the
        mileage. Here is what five authorities say, and what to ask before a new
        car is shipped.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            The <Strong>first registration</Strong> is what most rules turn on,
            not the odometer.
          </>,
          <>
            The UK treats an import as new only if it was{" "}
            <Strong>
              never permanently registered abroad and never sold at retail
            </Strong>
            .
          </>,
          <>
            Kenya and Mauritius both count age{" "}
            <Strong>from the date or year of first registration</Strong>.
          </>,
          <>
            Fiji asks a <Strong>brand-new car</Strong> to meet Euro 4, and keeps
            its licence and age limit for used ones.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>

      <P>
        An imported car usually counts as new only if it has never been
        registered in another country. Registering it abroad, even briefly,
        normally makes it a used car at the border, whatever the odometer says.
        The exact test, and what follows from it, differs from country to
        country.
      </P>

      <H2 id="by-country">What each country looks at</H2>

      <Table
        head={["Country", "What decides it", "What follows"]}
        rows={[
          [
            "United Kingdom, registration",
            "Not permanently registered abroad, not sold at retail, reasonable delivery mileage, and a current model or one that ended in the last two years",
            "New: form V55/4 with proof of newness. Otherwise: form V55/5",
          ],
          [
            "Northern Ireland, VAT on a car from the EU",
            "New until it is both more than 6 months from first use and over 6,000 km",
            "VAT is due in Northern Ireland on a car that counts as new",
          ],
          [
            "Kenya",
            "Year of first registration",
            "Used cars first registered before 2020 are shut out from 1 January 2027",
          ],
          [
            "Fiji",
            "Brand new, or used, second-hand or reconditioned",
            "Brand new: Euro 4. Used: an import licence, an age limit and Euro 4",
          ],
          [
            "Mauritius",
            "Date of first registration, for a second-hand car",
            "The 2017 regulations bar second-hand cars under 18 months or over 4 years old, except the first one an individual imports",
          ],
        ]}
        caption="Read on 31 December 2026 at the sources named at the foot of this guide. The Mauritius row is the 2017 text; ask the authority about later amendments."
      />

      <H2 id="uk">The UK test has four parts</H2>

      <P>
        The DVLA publishes its test on the page for form V267, the declaration
        that a vehicle is new. A vehicle can only be considered new if it:
      </P>

      <UL>
        <LI>has not been permanently registered in any other country;</LI>
        <LI>
          has not been sold at retail, which means outside the motor trade;
        </LI>
        <LI>has reasonable delivery mileage; and</LI>
        <LI>
          is a current model, or one that stopped being produced in the last two
          years.
        </LI>
      </UL>

      <P>
        A new car is registered on form V55/4 with a certificate or declaration
        of newness. A used one goes on V55/5, which also covers older vehicles
        that have never been registered. Vehicle approval is a separate
        question: a car under ten years old generally needs it either way, as
        our guide{" "}
        <InlineLink href="/blog/do-i-need-an-iva-test">
          do I need an IVA test?
        </InlineLink>{" "}
        explains.
      </P>

      <H2 id="short-registration">Why a few weeks on a number plate matters</H2>

      <P>
        A short registration abroad can put a nearly new car in the worst
        position of all. In the UK it fails the first of the DVLA's four
        conditions. Under the Mauritius 2017 regulations, a car registered for
        less than 18 months falls in the barred group, unless it is the first
        vehicle that person imports. In Kenya it starts the age clock.
      </P>

      <P>
        It can also help. A country that allows used cars up to a certain age
        will accept a car registered last month without difficulty. What matters
        is knowing which side of the line the car will be on before it ships.
      </P>

      <H2 id="ask">What to ask before the car ships</H2>

      <OL>
        <LI>
          <Strong>Has this car ever been registered, anywhere?</Strong> Ask for
          the answer in writing.
        </LI>
        <LI>
          <Strong>Who has owned it?</Strong> A retail sale abroad counts against
          newness in the UK.
        </LI>
        <LI>
          <Strong>Which papers prove it?</Strong> A certificate of newness, the
          first invoice and the export documents.
        </LI>
        <LI>
          <Strong>What does your own authority call it?</Strong> Ask your
          registration authority and your customs authority separately. They can
          use different tests.
        </LI>
      </OL>

      <P>
        The same questions apply to any new car. If the one you have in mind
        comes from a Chinese brand, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        new. Ask your own authority the four questions above about that exact
        car before you commit.
      </P>

      <Disclaimer>
        Read on 31 December 2026: GOV.UK, "Declare that a vehicle is new (form
        V267)" and "Vehicle registration"; HMRC VAT Notice 728; Fiji Revenue and
        Customs Service, customs FAQs; Mauritius, Consumer Protection (Control
        of Imports) Regulations 2017. The Kenya rule is the KEBS notice of 24
        November 2026 as reported by The Star. Rules change; confirm them with
        your own authority before you commit.
      </Disclaimer>
    </>
  );
}
