import {
  Callout,
  CostTable,
  Disclaimer,
  H2,
  H3,
  InlineLink,
  KeyTakeaways,
  Lead,
  LI,
  P,
  Strong,
  Table,
  UL,
} from "@/components/blog/prose";
import { ConfirmedLedger, Timeline } from "@/components/news/newsProse";

export default function IrelandBudget2027VrtIncreaseBands320() {
  return (
    <>
      <Lead>
        From <Strong>1 January 2027</Strong>, the Vehicle Registration Tax rate
        on every Irish passenger car above 80 g/km of CO&#8322; goes up. The
        Department of Finance says the Category A rates for{" "}
        <Strong>bands 3 to 20</Strong> rise &ldquo;by 1%&rdquo;, while bands 1
        and 2 &mdash; most electric cars and plug-in hybrids &mdash; are
        unchanged, and the &euro;5,000 VRT relief on electric cars now runs to
        the end of 2028. For an importer, the date that decides which rate you
        pay is the day the car is registered, not the day you bought it.
      </Lead>

      <Callout
        title="Updated 29 December 2026: the Act settles it at one percentage point"
        tone="amber"
      >
        <p>
          President Catherine Connolly signed the Finance (No. 2) Bill 2026 into
          law on 22 December 2026. Section 53 sets a new rate table for cars
          registered from 1 January 2027: bands 3 to 20 rise by exactly one
          percentage point, and each of those bands&rsquo; minimum charge rises
          too. Section 54 moves the end of the electric-car relief to 31
          December 2028. This report first showed a second, smaller reading of
          &ldquo;1%&rdquo;; the Act rules it out, so we have removed those
          figures and corrected the passages below.
        </p>
      </Callout>

      <KeyTakeaways
        items={[
          <>
            <Strong>Bands 3 to 20 rise from 1 January 2027.</Strong> That is
            every car over 80 g/km of CO&#8322;, per the Department of
            Finance&rsquo;s note on the Finance (No. 2) Bill 2026, published 19
            October 2026.
          </>,
          <>
            <Strong>Bands 1 and 2 do not change.</Strong> Cars up to 80 g/km
            stay at 7 and 9 per cent of the open market selling price.
          </>,
          <>
            <Strong>&ldquo;1%&rdquo; means one percentage point.</Strong> The
            top band goes from 41 to 42 per cent, and every &euro;10,000 of OMSP
            costs &euro;100 more (Finance (No. 2) Act 2026, section 53).
          </>,
          <>
            <Strong>The registration date decides the rate.</Strong> Revenue
            charges VRT when the car is registered, and a car must be registered
            within 30 days of entering the State.
          </>,
          <>
            <Strong>EV relief is extended to 31 December 2028.</Strong> Up to
            &euro;5,000 off VRT for an electric car with an OMSP up to
            &euro;40,000, and reduced relief between &euro;40,000 and
            &euro;50,000.
          </>,
        ]}
      />

      <H2 id="what-changed">What did Budget 2027 change on VRT?</H2>

      <P>
        Budget 2027 made two VRT changes, both now in the Finance (No. 2) Bill
        2026. From 1 January 2027 the Category A VRT percentage rates for bands
        3 to 20, which cover cars with CO&#8322; emissions of more than 80 g/km,
        increase by 1 per cent, and the rates for bands 1 and 2 stay as they
        are. Separately, the VRT relief for electric vehicles, due to end on 31
        December 2026, is extended for two years to the end of 2028.
      </P>

      <P>
        The Tánaiste and Minister for Finance, Simon Harris, announced both
        measures on Budget Day, 6 October 2026. The Department of Finance
        published the Bill on 19 October 2026 and describes it as implementing
        the Budget Day tax changes. It became law on 22 December 2026, when the
        President signed it.
      </P>

      <Timeline
        items={[
          {
            time: "6 October 2026",
            title: "Budget 2027 announced",
            body: "VRT on bands 3 to 20 to rise from 1 January; EV relief extended.",
          },
          {
            time: "19 October 2026",
            title: "Finance (No. 2) Bill 2026 published",
            body: "79 sections, about 242 pages, implementing the Budget Day changes.",
          },
          {
            time: "22 December 2026",
            title: "Signed into law",
            body: "The Bill becomes the Finance (No. 2) Act 2026.",
          },
          {
            time: "31 December 2026",
            title: "Last day at the 2026 rates",
            body: "A car registered on or before this date pays the earlier table.",
          },
          {
            time: "1 January 2027",
            title: "New rates for bands 3 to 20",
            body: "Bands 1 and 2 unchanged.",
          },
          {
            time: "31 December 2028",
            title: "EV VRT relief ends",
            body: "Unless a later Budget extends it again.",
          },
        ]}
      />

      <H2 id="one-percent">Does &ldquo;1%&rdquo; mean one percentage point?</H2>

      <P>
        Yes. The Department of Finance wrote that the &ldquo;percentage
        rates&rdquo; for bands 3 to 20 &ldquo;will be increased by 1%&rdquo;,
        which left room for doubt until the law was passed. Section 53 of the
        Finance (No. 2) Act 2026 replaces the whole rate table, and every rate
        from band 3 up is one percentage point higher: 9.75 becomes 10.75, and
        41 becomes 42. The minimum charge for each of those bands rises as well,
        from &euro;195 to &euro;215 in band 3 and from &euro;820 to &euro;840 in
        band 20.
      </P>

      <Table
        caption="Category A VRT rates by registration date. To 31 December 2026: Revenue. From 1 January 2027: Finance (No. 2) Act 2026, section 53, read from the Bill as passed. Checked 29 December 2026. VRT is the rate or the minimum, whichever is greater."
        head={[
          "Band",
          "WLTP CO₂ (g/km)",
          "To 31 Dec 2026",
          "From 1 Jan 2027",
          "2027 minimum",
        ]}
        rows={[
          ["1", "Up to 50", "7%", "7%", "€140"],
          ["2", "Over 50, up to 80", "9%", "9%", "€180"],
          ["3", "Over 80, up to 85", "9.75%", "10.75%", "€215"],
          ["4", "Over 85, up to 90", "10.5%", "11.5%", "€230"],
          ["5", "Over 90, up to 95", "11.25%", "12.25%", "€245"],
          ["6", "Over 95, up to 100", "12%", "13%", "€260"],
          ["7", "Over 100, up to 105", "12.75%", "13.75%", "€275"],
          ["8", "Over 105, up to 110", "13.5%", "14.5%", "€290"],
          ["9", "Over 110, up to 115", "15.25%", "16.25%", "€325"],
          ["10", "Over 115, up to 120", "16%", "17%", "€340"],
          ["11", "Over 120, up to 125", "16.75%", "17.75%", "€355"],
          ["12", "Over 125, up to 130", "17.5%", "18.5%", "€370"],
          ["13", "Over 130, up to 135", "19.25%", "20.25%", "€405"],
          ["14", "Over 135, up to 140", "20%", "21%", "€420"],
          ["15", "Over 140, up to 145", "21.5%", "22.5%", "€450"],
          ["16", "Over 145, up to 150", "25%", "26%", "€520"],
          ["17", "Over 150, up to 155", "27.5%", "28.5%", "€570"],
          ["18", "Over 155, up to 170", "30%", "31%", "€620"],
          ["19", "Over 170, up to 190", "35%", "36%", "€720"],
          ["20", "Over 190", "41%", "42%", "€840"],
        ]}
      />

      <P>
        Revenue defines each band as &ldquo;more than&rdquo; the lower figure
        &ldquo;up to and including&rdquo; the upper one, so a car at exactly 80
        g/km stays in band 2 and is unaffected.
      </P>

      <H2 id="cost">How much more VRT will you pay?</H2>

      <P>
        <Strong>&euro;100 for every &euro;10,000</Strong> of open market selling
        price, in every band from 3 to 20. The worked examples below cover the
        CO&#8322; charge only; the separate NOx levy on petrol and diesel cars
        is not part of this change and is left out.
      </P>

      <CostTable
        title="A €30,000 hybrid at 110 g/km (band 8)"
        subtitle="CO₂ charge only, on a €30,000 OMSP"
        rows={[
          {
            label: "Registered by 31 December 2026, at 13.5%",
            value: "€4,050",
          },
          {
            label: "Registered from 1 January 2027, at 14.5%",
            value: "€4,350",
          },
        ]}
        total={{
          label: "Increase",
          value: "€300",
        }}
      />

      <CostTable
        title="A €70,000 diesel SUV at 205 g/km (band 20)"
        subtitle="CO₂ charge only, on a €70,000 OMSP"
        rows={[
          { label: "Registered by 31 December 2026, at 41%", value: "€28,700" },
          {
            label: "Registered from 1 January 2027, at 42%",
            value: "€29,400",
          },
        ]}
        total={{
          label: "Increase",
          value: "€700",
        }}
      />

      <P>
        The OMSP is Revenue&rsquo;s figure for what the car would sell for in
        Ireland, not what you paid for it abroad, so the increase follows the
        car&rsquo;s Irish value rather than your invoice. The Government expects
        the change to raise about &euro;37 million in 2027, according to The
        Irish Times.
      </P>

      <Disclaimer />

      <H2 id="applies">Does this apply to you?</H2>

      <P>
        It applies to anyone registering a car above 80 g/km in Ireland from 1
        January 2027, new or used, bought in Ireland or imported, petrol, diesel
        or hybrid. The Irish Times reports that nine of the ten best-selling new
        cars in Ireland are affected, the Toyota Yaris Cross and the Yaris
        hybrid among them.
      </P>

      <UL>
        <LI>
          <Strong>Not affected:</Strong> battery-electric cars and plug-in
          hybrids at or under 80 g/km, which sit in bands 1 and 2.
        </LI>
        <LI>
          <Strong>Not affected:</Strong> a car already registered in Ireland.
          Revenue charges VRT when a vehicle is registered in the State.
        </LI>
        <LI>
          <Strong>Affected:</Strong> a car you have bought but not yet
          registered, if registration falls on or after 1 January 2027.
        </LI>
      </UL>

      <P>
        Is the car still legal to import? Yes. Nothing in Budget 2027 changes
        what may be registered in Ireland. It changes only what it costs.
      </P>

      <H2 id="timing">Should you rush an import to beat 1 January?</H2>

      <P>
        Usually not. Revenue states that VRT is paid at the time a vehicle is
        registered, and that a motor vehicle must be registered within 30 days
        of entering the State. A car that lands in December can still be
        registered at the 2026 rate, if the NCTS appointment falls before the
        year ends. A car that lands after Christmas cannot.
      </P>

      <P>
        Weigh that against what is at stake. On a &euro;30,000 hybrid the
        increase is &euro;300. Paying for faster freight, or taking a worse car
        because it is available sooner, to save that sum is a bad trade. On a
        &euro;70,000 car in the top band the gap is &euro;700, which is worth
        planning around but not worth compromising the car for. Work back from
        the sailing date on your quote: if the car cannot be registered by 31
        December, price it at the 2027 rate and decide on that number.
      </P>

      <P>
        Our{" "}
        <InlineLink href="/ireland-cost-calculator">
          Ireland import cost calculator
        </InlineLink>{" "}
        uses the table in force in the month you run it, so from 1 January 2027
        it already includes the increase. When you have the car in mind, you can{" "}
        <InlineLink href="/import-japanese-cars-to-ireland#inquiry">
          import a Japanese car to Ireland
        </InlineLink>{" "}
        with the VRT worked out for your registration date before you commit.
      </P>

      <H3>The electric car relief, extended</H3>

      <P>
        The VRT relief for electric cars was due to end on 31 December 2026.
        Budget 2027 extends it to the end of 2028: electric cars with an OMSP up
        to &euro;40,000 keep relief of up to &euro;5,000, and those between
        &euro;40,000 and &euro;50,000 receive reduced relief. Our August report
        on{" "}
        <InlineLink href="/latest-news/ireland-ev-incentives-taper-2026-2028">
          Ireland&rsquo;s EV incentive timetable
        </InlineLink>{" "}
        was written before the Budget and has been updated with this change.
      </P>

      <H2 id="who-benefits">
        Is this just news, or is someone selling you something?
      </H2>

      <P>
        The Government presents the change as an incentive towards
        lower-emission cars. The Society of the Irish Motor Industry called it
        an unnecessary expense for buyers already facing higher fuel costs,
        while welcoming the EV relief extension, according to The Irish Times.
        Both are positions. The arithmetic is the part you can check: &euro;100
        per &euro;10,000 of OMSP. Anyone using 1 January to hurry you into a car
        is selling the deadline, not the car.
      </P>

      <H2 id="unknowns">What we could not confirm</H2>

      <ConfirmedLedger
        confirmed={[
          <>
            Bands 3 to 20 rise by one percentage point from 1 January 2027, with
            higher minimums; bands 1 and 2 unchanged (Finance (No. 2) Act 2026,
            section 53).
          </>,
          <>
            EV VRT relief extended to 31 December 2028 (section 54), up to
            &euro;5,000 at OMSP up to &euro;40,000 (Department of Finance).
          </>,
          <>
            VRT is due at registration, within 30 days of entry into the State
            (Revenue).
          </>,
        ]}
        unconfirmed={[
          <>
            <Strong>Revenue&rsquo;s own 2027 table.</Strong> When we checked on
            29 December 2026, Revenue&rsquo;s page still showed the 2026 rates.
            The 2027 figures here come from the Bill as passed by both Houses.
          </>,
        ]}
      />
    </>
  );
}
