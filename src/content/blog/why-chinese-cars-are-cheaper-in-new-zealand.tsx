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
        New Zealand is a small market with an unusually open door: it charges
        no customs duty on passenger cars from anywhere, and it zero-rates GST
        on goods that leave the country. Chinese brands — Jaecoo, Omoda and
        Xpeng among them — sell right-hand-drive cars new there. Here is what
        those rules mean for a car bought to export.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            Passenger cars enter New Zealand at a normal tariff of{" "}
            <Strong>Free</Strong>, whatever their origin.
          </>,
          <>
            Exported goods can be <Strong>zero-rated for GST</Strong> — goods
            entered for export must leave within 28 days of the supply.
          </>,
          <>
            Road user charges, paid by EVs and plug-in hybrids since 1 April
            2024, are a charge for using New Zealand's roads.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>
      <P>
        Chinese cars start cheap in New Zealand for export because no import
        duty was ever added to them there, and the GST in a New Zealand price
        can be left behind when the car is exported. Your own country's duty
        and tax still apply when it arrives.
      </P>

      <H2 id="duty">No customs duty on passenger cars</H2>
      <P>
        New Zealand Customs' Working Tariff Document, effective 20 October
        2026, lists passenger cars under heading 87.03 — the petrol, hybrid
        and electric car lines alike — at a normal tariff of Free. The
        preferential rate for China is Free as well, so the trade agreement
        makes no difference to the rate: no passenger car pays duty entering
        New Zealand.
      </P>

      <H2 id="gst">GST, and zero-rating an export</H2>
      <P>
        Inland Revenue describes zero-rated supplies as "supplies that have GST
        charged at 0% where certain requirements are met", and lists exported
        goods among them. Goods entered for export must leave within 28 days of
        the time of supply, unless Inland Revenue agrees an extension. A car
        exported inside that window leaves New Zealand without its GST.
      </P>

      <H2 id="ruc">Road user charges, and why they stay behind</H2>
      <P>
        NZ Transport Agency Waka Kotahi announced that light electric vehicles
        and plug-in hybrids would pay road user charges from 1 April 2024. A
        road user charge is paid for distance driven on New Zealand's roads, so
        it is a cost of running a car there — not part of the price of a new
        car bought to export.
      </P>

      <H2 id="prices">Reading a New Zealand price</H2>
      <Table
        head={["Model and grade", "Listed from", "Basis stated on the page"]}
        rows={[
          ["Jaecoo J7 SHS EX+ 2WD", "NZ$46,990", "Price does NOT include ORC"],
          ["Jaecoo J7 SHS EX+ AWD", "NZ$50,990", "Price does NOT include ORC"],
          ["Omoda E5 BX", "NZ$39,990", "Price does NOT include ORC"],
          ["Omoda E5 EX", "NZ$43,990", "Price does NOT include ORC"],
        ]}
        caption="omodajaecoo.co.nz, read 30 November 2026. Not converted; on-road costs excluded, as the page states."
      />
      <P>
        These are prices for New Zealand buyers, on the basis the page states.
        A price for an export is worked out on its own basis — without the
        on-road costs a local registration carries, and with the GST position
        of an export. When you have a model in mind, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import a Chinese RHD car
        </InlineLink>{" "}
        from New Zealand with the landed figure in front of you before you
        commit.
      </P>

      <Disclaimer>
        Read at their sources on 30 November 2026: New Zealand Customs, Working
        Tariff Document, Section XVII (effective 20 October 2026); Inland
        Revenue, "Zero-rated supplies" (updated 22 June 2026); NZ Transport
        Agency Waka Kotahi, media release on road user charges for electric
        vehicles and plug-in hybrids from 1 April 2024; and Omoda Jaecoo New
        Zealand's listed prices. Your own country's duty and tax apply when the
        car arrives.
      </Disclaimer>
    </>
  );
}
