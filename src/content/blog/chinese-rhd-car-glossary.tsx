import {
  Disclaimer,
  H2,
  InlineLink,
  KeyTakeaways,
  LI,
  Lead,
  P,
  Strong,
  Table,
  UL,
} from "@/components/blog/prose";

// Brand terms as used on BYD's, Chery's, Jaecoo's, Omoda's, Geely's, Xpeng's
// and Zeekr's right-hand-drive pages, read 31 December 2026. Customs and
// shipping terms in their ordinary trade meaning.

export default function Body() {
  return (
    <>
      <Lead>
        Listings for Chinese cars are full of abbreviations, and some of them
        change what you pay or whether you can charge at home. This glossary
        explains the ones you will meet when importing a right-hand-drive
        Chinese car, grouped by where you will see them.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>Affects your tax:</Strong> BEV, PHEV, HEV and the HS code.
          </>,
          <>
            <Strong>Affects your charging:</Strong> GB/T, CCS2 and Type 2.
          </>,
          <>
            <Strong>Affects what you compare:</Strong> CLTC, NEDC and WLTP.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>

      <P>
        The Chinese car terms that matter most when importing are the powertrain
        type (BEV, PHEV or HEV), the range test (CLTC, NEDC or WLTP), the
        charging plug (GB/T or CCS2) and RHD, meaning right-hand drive. The
        first decides your tax, the second what you can compare, and the third
        where you can charge.
      </P>

      <H2 id="powertrain">Powertrain terms</H2>

      <Table
        head={["Term", "What it means", "Where you see it"]}
        rows={[
          [
            "BEV",
            "Battery electric vehicle. No engine; it must be plugged in.",
            "BYD Sealion 7, Zeekr 7X, Xpeng G6",
          ],
          [
            "PHEV",
            "Plug-in hybrid. Drives on electricity after charging, then on petrol.",
            "BYD Sealion 6, Jaecoo J7 SHS",
          ],
          [
            "HEV",
            "Self-charging hybrid. No socket; the battery fills as you drive.",
            "Jaecoo J5 Hybrid, Chery Tiggo 4 Hybrid",
          ],
          [
            "EREV",
            "Range-extended electric car. The engine only makes electricity and does not turn the wheels.",
            "Some Li Auto models",
          ],
          [
            "DM-i, DMO",
            "BYD's Dual Mode plug-in hybrid systems: DM-i for economy, DMO for off-road.",
            "Sealion 6, Shark 6",
          ],
          [
            "SHS, SHS-P",
            "Super Hybrid System, the plug-in hybrid system of Jaecoo and Omoda.",
            "J7 SHS, J8 SHS, C9 SHS",
          ],
          [
            "DHT",
            "Dedicated hybrid transmission: a gearbox designed to blend an engine and electric motors.",
            "Chery, Jaecoo and Omoda hybrids",
          ],
        ]}
        caption="Terms as the makers use them on their right-hand-drive pages, read on 31 December 2026."
      />

      <H2 id="battery">Battery and charging terms</H2>

      <UL>
        <LI>
          <Strong>LFP:</Strong> lithium iron phosphate, a battery type found in
          most of the cars we list. It is long-lasting and generally copes well
          with being charged to full.
        </LI>
        <LI>
          <Strong>NCM:</Strong> nickel, cobalt and manganese. It stores more
          energy for its weight, so it appears in long-range versions such as
          the Zeekr 7X Long Range.
        </LI>
        <LI>
          <Strong>Blade Battery:</Strong> BYD's name for its own LFP battery,
          which uses long, flat cells.
        </LI>
        <LI>
          <Strong>kWh and kW:</Strong> kWh is how much energy the battery holds,
          like the size of a tank. kW is how fast it charges or how strong the
          motor is.
        </LI>
        <LI>
          <Strong>800-volt:</Strong> a higher-voltage electrical system that
          allows faster charging at a powerful enough charger.
        </LI>
        <LI>
          <Strong>GB/T:</Strong> the charging socket used on cars built for
          China. Public chargers in most right-hand-drive countries do not fit
          it.
        </LI>
        <LI>
          <Strong>CCS2 and Type 2:</Strong> the sockets used in the UK, Ireland
          and many other markets, for fast and slow charging. Our guide to{" "}
          <InlineLink href="/blog/gbt-vs-ccs2-chinese-ev-charging">
            GB/T and CCS2
          </InlineLink>{" "}
          shows how to tell them apart.
        </LI>
        <LI>
          <Strong>V2L:</Strong> vehicle to load. The car can power tools or
          appliances from its battery.
        </LI>
      </UL>

      <H2 id="range">Range and fuel tests</H2>

      <UL>
        <LI>
          <Strong>CLTC:</Strong> the Chinese domestic test cycle. It usually
          gives the highest range figure.
        </LI>
        <LI>
          <Strong>NEDC:</Strong> an older European cycle still used in some
          countries. Generous by today's standards.
        </LI>
        <LI>
          <Strong>WLTP:</Strong> the current European cycle, stricter than NEDC.
          See{" "}
          <InlineLink href="/blog/nedc-vs-wltp-range-chinese-cars">
            NEDC and WLTP compared
          </InlineLink>
          .
        </LI>
        <LI>
          <Strong>L/100 km:</Strong> litres of fuel used to drive 100 km. Lower
          is better. On a plug-in hybrid, the figure counts electric driving
          too.
        </LI>
        <LI>
          <Strong>State of charge (SOC):</Strong> how full the battery is, as a
          percentage.
        </LI>
      </UL>

      <H2 id="paperwork">Import and paperwork terms</H2>

      <UL>
        <LI>
          <Strong>RHD:</Strong> right-hand drive. The steering wheel is on the
          right, for countries that drive on the left.
        </LI>
        <LI>
          <Strong>CNF:</Strong> cost and freight. A price that covers the car
          and its shipping to your port, but not your duty, taxes or clearance
          there.
        </LI>
        <LI>
          <Strong>HS code:</Strong> the customs number that classifies a car.
          The powertrain changes the code, and the code decides the duty rate.
        </LI>
        <LI>
          <Strong>Type approval:</Strong> proof that a car meets a country's
          safety and emissions rules. Some countries need it before
          registration.
        </LI>
        <LI>
          <Strong>New or used:</Strong> customs and registration offices each
          have their own test for this. See{" "}
          <InlineLink href="/blog/is-an-imported-car-new-or-used">
            whether an imported car counts as new or used
          </InlineLink>
          .
        </LI>
        <LI>
          <Strong>Kerb weight:</Strong> the weight of the empty car, which can
          affect registration tax. Makers do not all measure it the same way.
        </LI>
      </UL>

      <P>
        Once the terms make sense, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        with the powertrain, the grade and the charging socket all named on the
        quote.
      </P>

      <Disclaimer>
        Brand names and systems change between model years, and tax rules differ
        by country. Definitions checked on 31 December 2026. Confirm the exact
        specification and your own country's rules before you commit.
      </Disclaimer>
    </>
  );
}
