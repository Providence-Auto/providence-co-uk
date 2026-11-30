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

// Read on EUR-Lex on 30 November 2026: Commission Implementing Regulation
// (EU) 2024/2754 of 29 October 2024, Article 1.

export default function Body() {
  return (
    <>
      <Lead>
        Ireland drives on the left, which makes right-hand-drive Chinese cars
        from Australia and New Zealand an obvious idea. It is also in the
        European Union, and since October 2024 the EU has charged an extra duty
        on battery-electric cars made in China. That duty decides whether a
        Chinese EV import adds up, so it comes first here.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            New battery-electric cars made in China pay an EU{" "}
            <Strong>countervailing duty of 17.0%–35.3%</Strong>, by maker, on
            top of customs duty.
          </>,
          <>
            It follows <Strong>origin</Strong>: buying the car in Australia does
            not avoid it.
          </>,
          <>
            <Strong>Plug-in hybrids</Strong> are outside it; they pay the normal
            duty, VAT and VRT.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>
      <P>
        A Chinese battery-electric car imported into Ireland pays customs duty,
        the EU's countervailing duty for its maker, VAT and then VRT at
        registration. A Chinese plug-in hybrid pays the same apart from the
        countervailing duty.
      </P>

      <H2 id="cvd">The EU's countervailing duty, by maker</H2>
      <Table
        head={["Maker", "Countervailing duty"]}
        rows={[
          ["BYD group", "17.0%"],
          ["Geely group", "18.8%"],
          ["SAIC group", "35.3%"],
          ["Tesla (Shanghai)", "7.8%"],
          [
            "Other cooperating companies (listed in the regulation's annex)",
            "20.7%",
          ],
          ["All other companies", "35.3%"],
        ]}
        caption="Commission Implementing Regulation (EU) 2024/2754, Article 1, read on EUR-Lex 30 November 2026."
      />
      <P>
        The regulation covers new battery-electric vehicles for nine or fewer
        people, propelled solely by electric motors — including those with a
        range extender — under CN code 8703 80 10, originating in China. The
        rate applies to the net, free-at-Union-frontier price before duty, and
        the regulation says the normal customs duty provisions still apply, so
        it comes on top of customs duty, not instead of it. A maker's rate only
        applies with the invoice declaration the regulation prescribes; without
        it, the all-others rate applies.
      </P>

      <H2 id="origin">Why buying in Australia doesn't avoid it</H2>
      <P>
        The duty applies to cars "originating in the People's Republic of
        China". A BYD Sealion 7 or Zeekr 7X bought in Australia was made in
        China, so it is a Chinese-origin car when it reaches an Irish port, and
        the duty for its maker applies.
      </P>

      <H2 id="hybrids">Plug-in hybrids are outside it</H2>
      <P>
        A plug-in hybrid such as the Jaecoo J7 SHS or BYD Sealion 6 is driven by
        an engine as well as electric motors, so it does not fall under a
        regulation written for cars "propelled solely by one or more electric
        motors". For an Irish buyer, that makes the plug-in hybrids the Chinese
        cars where the right-hand-drive route from Australia or New Zealand is
        simplest to price — see{" "}
        <InlineLink href="/blog/chinese-plug-in-hybrids-in-right-hand-drive">
          Chinese plug-in hybrids in right-hand drive
        </InlineLink>
        .
      </P>

      <H2 id="vrt">Then VAT and VRT</H2>
      <P>
        Revenue charges VAT on an import from outside the EU and VRT when the
        car is registered, both in the registered owner's name; our guide to{" "}
        <InlineLink href="/blog/vrt-explained-ireland">VRT</InlineLink> sets out
        how it is calculated. When you have a model in mind, you can{" "}
        <InlineLink href="/import-chinese-rhd-cars">
          import Chinese RHD cars
        </InlineLink>{" "}
        with every one of these lines worked into the landed figure first.
      </P>

      <Disclaimer>
        Rates read in Commission Implementing Regulation (EU) 2024/2754 on
        EUR-Lex on 30 November 2026. Trade measures can be amended or replaced;
        confirm the rate in force for your exact car, and the customs duty, VAT
        and VRT on it, with Revenue before you commit.
      </Disclaimer>
    </>
  );
}
