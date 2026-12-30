import {
  Disclaimer,
  H2,
  InlineLink,
  KeyTakeaways,
  Lead,
  P,
  Strong,
  Table,
} from "@/components/blog/prose";

// UK Trade Tariff API, read 31 December 2026: 8703 80 10 10, 8703 60 10 90,
// 8703 40 10 90, 8703 22 10 90, 8703 23 19 90, 8704 51 31 00 and 8704 51 91
// 00. The 0% autonomous suspension carries the footnote "This suspension
// only applies to ambulances falling under this code". EU rates: Regulation
// (EU) 2024/2754.

export default function Body() {
  return (
    <>
      <Lead>
        The UK did not follow Europe in putting an extra tariff on Chinese
        electric cars. That leaves one duty rate for a Chinese-built car,
        whether it runs on a battery, a plug-in hybrid system or petrol. The
        tariff page also shows a 0% figure, which is not what it seems.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            A car built in China pays <Strong>10% UK customs duty</Strong>,
            whatever powers it.
          </>,
          <>
            There is <Strong>no extra UK duty on Chinese electric cars</Strong>,
            unlike in the EU.
          </>,
          <>
            The <Strong>0% line in the tariff is for ambulances</Strong> only.
          </>,
          <>
            <Strong>Import VAT at 20%</Strong> comes on top.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>

      <P>
        Import duty on a Chinese-built car in the UK is 10%. The rate is the
        same for electric, plug-in hybrid, hybrid and petrol cars, and for a new
        goods pickup up to five tonnes with a petrol-electric system. Import VAT
        at 20% is added. No China-specific duty applied on 31 December 2026.
      </P>

      <H2 id="rates">The rate for each type of car</H2>

      <Table
        head={["Type", "Tariff code read", "Duty", "China-specific duty"]}
        rows={[
          ["New battery-electric car", "8703 80 10 10", "10%", "None listed"],
          ["Plug-in hybrid car, petrol", "8703 60 10 90", "10%", "None listed"],
          [
            "Hybrid car without a plug, petrol",
            "8703 40 10 90",
            "10%",
            "None listed",
          ],
          [
            "Petrol car, 1.0 to 1.5 litres",
            "8703 22 10 90",
            "10%",
            "None listed",
          ],
          [
            "Petrol car, 1.5 to 3.0 litres",
            "8703 23 19 90",
            "10%",
            "None listed",
          ],
          [
            "New petrol-electric goods vehicle, up to 5 tonnes",
            "8704 51 31 and 8704 51 91",
            "10%",
            "None listed",
          ],
        ]}
        caption={
          'UK Trade Tariff, read on 31 December 2026. "Third-country duty" applies to every origin without a preference.'
        }
      />

      <P>
        Whether a double-cab pickup is a car (8703) or a goods vehicle (8704) is
        a classification decision about that vehicle. The duty was 10% under
        both headings on the date we read them, but other taxes can treat the
        two differently, so settle the code before the entry is made.
      </P>

      <H2 id="zero-line">Why the tariff also says 0%</H2>

      <P>
        Look up a passenger car and you will see two figures: a third-country
        duty of 10% and an "autonomous tariff suspension" of 0%. The suspension
        started on 18 July 2025 and runs to 31 December 2028. Its footnote says
        it only applies to ambulances falling under the code, and it needs a
        declaration that the goods qualify. An ordinary car pays the 10%.
      </P>

      <H2 id="origin">Duty follows the factory, not the badge</H2>

      <P>
        Customs looks at where the car was made. A car built in China is a
        Chinese car for duty wherever it was first sold and whichever port it
        left from. A Chinese-brand car built in another country is treated by
        that country's rules. The tariff lists no preference for China, so there
        is no certificate that brings the 10% down for a China-built car.
      </P>

      <H2 id="eu">How Ireland and the EU differ</H2>

      <P>
        In the EU, a new battery-electric car built in China pays a
        countervailing duty on top of ordinary customs duty: 17.0% for BYD,
        18.8% for Geely group makers, 20.7% for other makers that cooperated and
        35.3% for the rest, under Regulation (EU) 2024/2754. Ireland applies it.
        See{" "}
        <InlineLink href="/blog/importing-a-chinese-electric-car-to-ireland">
          importing a Chinese electric car to Ireland
        </InlineLink>
        .
      </P>

      <H2 id="example">What 10% means on a real entry</H2>

      <P>
        On a car with a customs value of £25,000, 10% duty is £2,500. The
        customs value normally includes the cost of getting the car to the UK,
        not only its price. VAT is then worked out on a figure that includes the
        duty, so the duty raises the VAT bill as well. That example is
        arithmetic, not a quote.
      </P>

      <P>
        Before you commit to a car, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        with the duty and VAT for that exact model worked into one landed
        figure.
      </P>

      <Disclaimer>
        Rates read on the UK Trade Tariff on 31 December 2026, and EU rates from
        Regulation (EU) 2024/2754. Tariffs change, and classification depends on
        the exact vehicle. Confirm the code and the rate for your car with HMRC
        or a customs agent before you commit.
      </Disclaimer>
    </>
  );
}
