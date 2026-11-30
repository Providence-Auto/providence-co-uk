import {
  Disclaimer,
  H2,
  InlineLink,
  KeyTakeaways,
  Lead,
  LI,
  P,
  Strong,
  Table,
  UL,
} from "@/components/blog/prose";

// Model figures from BYD Australia's model pages and brochures (Shark 6
// version 260525, Sealion 7 01.0D, Sealion 6 02.02), read 30 November 2026.

export default function Body() {
  return (
    <>
      <Lead>
        BYD sells a wide right-hand-drive range in Australia, from a plug-in
        hybrid ute to compact electric SUVs. Four of the models are set out
        below with the figures BYD Australia publishes for them, followed by how
        one gets from an Australian dealer to your port.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            The <Strong>Shark 6</Strong> and <Strong>Sealion 6</Strong> are
            plug-in hybrids; the <Strong>Sealion 7</Strong> and{" "}
            <Strong>Atto 3 EVO</Strong> are fully electric.
          </>,
          <>
            BYD Australia lists <Strong>CCS2</Strong> DC and{" "}
            <Strong>Type 2</Strong> AC charging on the Sealion 7 and Shark 6.
          </>,
          <>
            Every BYD here is built in China, so your country's rate for a{" "}
            <Strong>China-built car</Strong> applies when it lands.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>
      <P>
        You can import a BYD in right-hand drive by buying the Australian
        specification new from a BYD dealer for export and shipping it to your
        port. The Shark 6, Sealion 7, Sealion 6 and Atto 3 EVO are all sold in
        right-hand drive in Australia.
      </P>

      <H2 id="models">The four models, side by side</H2>
      <Table
        head={["Model", "Powertrain", "Output", "Battery", "Range"]}
        rows={[
          [
            "Shark 6",
            "Plug-in hybrid ute, AWD",
            "321 kW (1.5L) / 350 kW (2.0L) combined",
            "29.6 kWh",
            "100 km electric (NEDC, 1.5L)",
          ],
          [
            "Sealion 7",
            "Electric SUV, RWD or AWD",
            "230 kW / 390 kW",
            "82.56 kWh",
            "482 / 456 km (WLTP)",
          ],
          [
            "Sealion 6",
            "Plug-in hybrid SUV, FWD or AWD",
            "160 kW / 253 kW combined",
            "18.3 or 26.6 kWh",
            "Up to 140 km electric (NEDC)",
          ],
          [
            "Atto 3 EVO",
            "Electric compact SUV, FWD or RWD",
            "150 kW / 230 kW",
            "60.48 / 74.88 kWh",
            "420 / up to 510 km (WLTP)",
          ],
        ]}
        caption="BYD Australia model pages and brochures, read 30 November 2026. Ranges are on the test cycle BYD names."
      />

      <H2 id="electric">The electric BYDs</H2>
      <P>
        The <Strong>Sealion 7</Strong> is a mid-size SUV on an 82.56 kWh BYD
        Blade Battery: the rear-wheel-drive Premium makes 230 kW and 380 Nm with
        a 482 km WLTP range, and the all-wheel-drive Performance 390 kW and 690
        Nm, reaching 100 km/h in 4.5 seconds. It has a 500-litre boot and a
        58-litre front boot.
      </P>
      <P>
        The <Strong>Atto 3 EVO</Strong> is the compact one: the
        front-wheel-drive Dynamic has a 60.48 kWh battery and 150 kW, the
        rear-wheel-drive Premium 74.88 kWh, 230 kW and 800-volt DC charging at
        up to 220 kW.
      </P>

      <H2 id="hybrid">The plug-in hybrid BYDs</H2>
      <P>
        The <Strong>Shark 6</Strong> is a dual-cab ute with all-wheel drive on
        every grade, towing 2,500 kg braked with the 1.5-litre engine and 3,500
        kg with the 2.0-litre Performance. The <Strong>Sealion 6</Strong> is a
        five-seat SUV whose Dynamic Extended quotes up to 140 km of electric
        range on the NEDC cycle. See our{" "}
        <InlineLink href="/blog/byd-shark-6-import-guide">
          BYD Shark 6 import guide
        </InlineLink>{" "}
        for the ute's grades in full.
      </P>

      <H2 id="route">From an Australian dealer to your port</H2>
      <UL>
        <LI>
          The car is bought new from a BYD dealer in Australia for export.
        </LI>
        <LI>
          Exported within 60 days of payment or invoice, the sale is GST-free
          under the ATO's rules.
        </LI>
        <LI>
          It ships from an Australian port to yours, and your duty and tax for a
          China-built car are paid in your name on arrival.
        </LI>
      </UL>
      <P>
        If one of these is the car, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import a Chinese RHD car
        </InlineLink>{" "}
        like it from Australia with the landed figure agreed before you commit.
      </P>

      <Disclaimer>
        Figures from BYD Australia's model pages and brochures, and the GST rule
        from the ATO's "GST-free sales", read 30 November 2026. Ranges are
        laboratory figures on the cycle named. Confirm your own country's duty
        and approval rules before you commit.
      </Disclaimer>
    </>
  );
}
