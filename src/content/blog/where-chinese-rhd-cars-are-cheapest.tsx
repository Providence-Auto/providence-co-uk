import {
  Callout,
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

// Every rate and rule below was read at its primary source on 30 November
// 2026; the sources are listed in src/config/blog-chinese-rhd.ts.

export default function Body() {
  return (
    <>
      <Lead>
        The same Chinese car carries a different price in every market, and
        most of the difference is tax: import duty paid when the car entered
        that country, and the consumption tax inside a consumer price. A car
        bought for export sheds some of those layers and not others. This guide
        sets out which, market by market, so you can see why Australia and New
        Zealand are where right-hand-drive Chinese cars start cheapest.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            Australia charges <Strong>no import duty</Strong> on a
            Chinese-built car; New Zealand charges none on any passenger car.
          </>,
          <>
            Both let an export <Strong>leave GST behind</Strong>: GST-free in
            Australia within 60 days, zero-rated in New Zealand within 28.
          </>,
          <>
            Australia's <Strong>33% luxury car tax</Strong> doesn't apply to a
            car exported as a GST-free export.
          </>,
          <>
            A Chinese car sold in the UK already paid the UK's{" "}
            <Strong>10% duty</Strong> on entry; one sold in Ireland carries EU
            duty, and an EV the EU's extra duty too.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>
      <P>
        For a buyer in a country that drives on the left, Chinese
        right-hand-drive cars start cheapest in Australia and New Zealand. The
        reason is not that the cars are built for less there: it is that
        neither country charged import duty on them when they arrived, and
        both let an exported car leave its GST behind. Your own duty and tax
        still apply when the car reaches you.
      </P>

      <H2 id="layers">The tax layers inside a car's price</H2>
      <UL>
        <LI>
          <Strong>Import duty</Strong>, paid when the car entered the market it
          is sold in, and built into every price after that.
        </LI>
        <LI>
          <Strong>Consumption tax</Strong> — GST or VAT — inside a consumer
          price, which an export can usually leave behind.
        </LI>
        <LI>
          <Strong>Car-specific taxes</Strong>, such as Australia's luxury car
          tax or Ireland's VRT, charged at sale or registration.
        </LI>
      </UL>

      <H2 id="by-market">The layers, market by market</H2>
      <Table
        head={[
          "Market",
          "Duty paid on a China-built car on entry",
          "Consumption tax on an export",
          "Other",
        ]}
        rows={[
          [
            "Australia",
            "Free (Schedule 12), against a 5% general rate",
            "GST-free if exported within 60 days of payment or invoice",
            "Luxury car tax (33% above the threshold) doesn't apply to a GST-free export",
          ],
          [
            "New Zealand",
            "Free on passenger cars, from any origin",
            "Zero-rated if exported within 28 days",
            "—",
          ],
          [
            "United Kingdom",
            "10% third-country duty, no preference for China",
            "—",
            "Already inside a UK price",
          ],
          [
            "Ireland (EU)",
            "EU customs duty, plus 17.0%–35.3% countervailing duty on a battery-electric car",
            "—",
            "VRT at registration",
          ],
        ]}
        caption="ABF Customs Tariff; ATO; NZ Customs Working Tariff; IRD; UK Trade Tariff; Regulation (EU) 2024/2754. Read 30 November 2026."
      />
      <P>
        The Australian and New Zealand rows are the ones that matter for an
        export: they show a price that never had import duty added and a sale
        that can leave the local consumption tax behind. The UK and Irish rows
        explain why the same cars bought locally there already carry the duty
        paid when they entered.
      </P>

      <H2 id="prices">Reading a listed price</H2>
      <P>
        Prices on a manufacturer's site are set for local buyers, so they are
        stated with the local taxes the site says are in them. Omoda Jaecoo
        New Zealand, for example, listed the Jaecoo J7 SHS EX+ 2WD from
        NZ$46,990 and the Omoda E5 BX from NZ$39,990 on 30 November 2026, each
        marked "Price does NOT include ORC" (on-road costs).
      </P>
      <Callout title="Compare like with like" tone="amber">
        Where a price includes GST, the GST share is the rate divided by 100
        plus the rate: one-eleventh at Australia's 10%, three twenty-thirds at
        New Zealand's 15%. A comparison is only fair once every price is on the
        same basis, in the same currency, on the same day. A landed quote does
        that for one car, to your port.
      </Callout>

      <H2 id="your-border">What still applies at your border</H2>
      <P>
        Duty is charged on a car's origin. A Chinese car exported from
        Australia is still a China-built car in your country, so your rate for
        China-built cars applies — in Ireland that includes the EU's
        countervailing duty on a battery-electric car. What buying in Australia
        or New Zealand saves is the tax that would otherwise sit in the price
        before the car ever leaves. When you have a model in mind, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        with that figure worked out first.
      </P>

      <Disclaimer>
        Rates and rules were read at their official sources on 30 November
        2026 — the ABF Customs Tariff (Schedules 3 and 12), the ATO, New
        Zealand Customs, Inland Revenue, the UK Trade Tariff and Regulation
        (EU) 2024/2754 — and listed prices on Omoda Jaecoo New Zealand's site
        the same day. They change. Confirm your own case before you commit.
      </Disclaimer>
    </>
  );
}
