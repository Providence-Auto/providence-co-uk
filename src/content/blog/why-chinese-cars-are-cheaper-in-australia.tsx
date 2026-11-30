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

// Every rate and rule below was read at its primary source on 30 November
// 2026; the sources are listed in src/config/blog-chinese-rhd.ts.

export default function Body() {
  return (
    <>
      <Lead>
        Chinese brands have built a large right-hand-drive range for Australia,
        and the country's tax rules treat those cars — and cars leaving the
        country — in three ways that matter to an importer abroad. Each one is
        set out below as the Australian Border Force and the Australian
        Taxation Office state it.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            Cars originating in China enter Australia <Strong>duty-free</Strong>{" "}
            (Customs Tariff Schedule 12); the general rate is 5%.
          </>,
          <>
            GST is <Strong>10%</Strong>, but goods exported within 60 days of
            payment or invoice are GST-free.
          </>,
          <>
            Luxury car tax is <Strong>33%</Strong> of the value above the
            threshold — and doesn't apply to a car exported as a GST-free
            export.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>
      <P>
        Chinese cars cost less to export from Australia because none of
        Australia's own import and sales taxes need to stay in the price. The
        cars entered Australia without duty under the China–Australia Free
        Trade Agreement, an export can leave the 10% GST behind, and the luxury
        car tax on dearer models does not apply to a car exported GST-free.
      </P>

      <H2 id="duty">No duty on a Chinese-built car</H2>
      <P>
        Australia's Customs Tariff sets a general rate of 5% on passenger cars
        (Schedule 3, chapter 87). Schedule 12, "Chinese originating goods",
        made under the China-Australia Free Trade Agreement Implementation Act
        2015, sets every rate at Free except for a list of exceptions — and
        passenger cars are not on it. A BYD, Chery or Zeekr built in China
        therefore entered Australia without import duty, and its Australian
        price never had one added.
      </P>
      <P>
        Schedule 3 also sets new electric passenger cars valued under the
        fuel-efficient car limit at Free whatever their origin, so for those
        cars the agreement makes no difference; for the rest of the range,
        including plug-in hybrids, it does.
      </P>

      <H2 id="gst">GST, and why an export leaves it behind</H2>
      <P>
        The ATO describes GST as "a broad-based tax of 10%" on goods sold or
        consumed in Australia. Exports are different: exported goods are
        GST-free if they leave Australia within 60 days of the supplier
        receiving any payment or issuing an invoice, whichever comes first, and
        the ATO can extend the period. A car bought for export and shipped
        inside that window does not carry Australian GST.
      </P>

      <H2 id="lct">Luxury car tax, and the export exemption</H2>
      <Table
        head={["Financial year", "Fuel-efficient vehicles", "Other vehicles"]}
        rows={[
          ["2026–27", "$91,661", "$80,809"],
          ["2025–26", "$91,387", "$80,567"],
        ]}
        caption="ATO, Luxury car tax rate and thresholds (updated 1 June 2026). LCT is 33% of the GST-inclusive value above the threshold."
      />
      <P>
        Luxury car tax applies at 33% to the part of a car's value above the
        threshold. The ATO lists "a car exported as a GST-free export" among
        the cases where LCT doesn't apply. For a model priced above the
        threshold, that is the difference between a price with LCT in it and
        one without.
      </P>

      <H2 id="market">A right-hand-drive market the brands chose</H2>
      <P>
        Australia drives on the left, and BYD, Chery, Geely, Jaecoo, Omoda,
        Xpeng and Zeekr all sell right-hand-drive models new there. That gives
        a buyer in another left-driving country current factory cars, in their
        own hand, from one market. When you have one in mind, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import a Chinese RHD car
        </InlineLink>{" "}
        from Australia with the landed figure worked out before you commit.
      </P>

      <Disclaimer>
        Read at their sources on 30 November 2026: the ABF Customs Tariff,
        Schedule 3 chapter 87 (updated 1 July 2026) and Schedule 12 (updated 20
        October 2026); the ATO's "How GST works", "GST-free sales" (updated 14
        September 2026), "When luxury car tax doesn't apply" (updated 16 April
        2024) and "Luxury car tax rate and thresholds" (updated 1 June 2026).
        Your own country's duty and tax apply when the car arrives.
      </Disclaimer>
    </>
  );
}
