import RequestScene from "@/components/home/RequestScene";
import { Reveal } from "@/components/Reveal";

const STEP_TITLE =
  "text-3xl font-bold tracking-[-0.03em] md:text-5xl md:leading-[1.05]";
const STEP_TEXT =
  "mt-4 max-w-[34em] text-lg leading-relaxed text-pretty text-zinc-600";

/** Request, export, ship — each step is a scene of its own, and on a laptop each
    one fits under the header: `--pa-screen` caps the picture, not the words. */
export default function HomeSteps() {
  return (
    <section className="bg-white py-20 md:py-32 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal y={24} duration={0.8}>
          <h2 className="max-w-[14em] text-4xl leading-[1.04] font-bold tracking-[-0.035em] text-balance text-black md:text-6xl lg:max-w-none lg:text-5xl xl:text-6xl">
            Here’s how it works — request, export, ship.
          </h2>
        </Reveal>

        <div className="mt-12 space-y-20 md:mt-20 md:space-y-32 lg:mt-8 lg:space-y-24">
          {/* ── Request: the car takes the colour you name ── */}
          <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
            <RequestScene />
            <Reveal y={20}>
              <h3 className={`${STEP_TITLE} text-black`}>Request</h3>
              <p className={STEP_TEXT}>
                Tell us the car you want. Model, colour, trim — as specific as
                you like. We'll come back with a full global sourcing quote
                within 24 hours. No commitment required.
              </p>
            </Reveal>
          </div>

          {/* ── Export: a yard of cars, and the one that is yours ──
              The lit car is the same photograph with the rest cut away, in
              register over it, so the others can go dark without touching it. */}
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
            {/* The finished picture is the default: with motion off, or no
                scroll timeline, the one car is already lit. */}
            <div className="pa-clip pa-yard relative aspect-[5/4] w-full rounded-[1.5rem] bg-lacquer md:rounded-[2rem] lg:order-2 lg:max-h-[calc(var(--pa-screen)-4rem)]">
              <div className="pa-scroll-push absolute inset-0 origin-[62%_51%] [transform:scale(1.7)]">
                <img
                  src="/home/export-yard.webp"
                  alt="Rows of cars parked in a yard, seen from above"
                  width={1300}
                  height={867}
                  loading="lazy"
                  decoding="async"
                  className="pa-scroll-dim absolute inset-0 opacity-20 h-full w-full object-cover object-[78%_50%]"
                />
                <img
                  src="/home/export-yard-one.webp"
                  alt=""
                  width={1300}
                  height={867}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-[78%_50%]"
                />
              </div>
            </div>
            <Reveal y={20}>
              <h3 className={`${STEP_TITLE} text-black`}>Export</h3>
              <p className={STEP_TEXT}>
                We search the seven countries where we have our own teams to
                find your exact spec at the most tax-efficient price, and export
                it from there. Currency, supply, and timing all factored in. You
                see the comparison and approve the quote — nothing moves until
                you do.
              </p>
            </Reveal>
          </div>

          {/* ── Shipping: the scene opens, and the ship crosses it ── */}
          <div className="pa-clip pa-scroll-open rounded-[1.5rem] bg-lacquer text-white md:rounded-[2rem]">
            <div className="pa-clip relative aspect-[4/3] w-full md:aspect-[21/9] lg:max-h-[calc(var(--pa-screen)-14rem)]">
              <img
                src="/home/shipping-dusk-2200.webp"
                srcSet="/home/shipping-dusk-1200.webp 1200w, /home/shipping-dusk-2200.webp 2200w"
                sizes="(min-width: 1280px) 1600px, 130vw"
                alt="A cargo ship leaving port at dusk"
                width={2200}
                height={968}
                loading="lazy"
                decoding="async"
                className="pa-scroll-pan h-full w-[125%] max-w-none object-cover"
              />
            </div>
            {/* The waterline: the voyage runs along the foot of the photo as
                you scroll. The one red line here. */}
            <div aria-hidden className="pa-clip relative h-[3px] bg-white/15">
              <span className="pa-scroll-voyage absolute inset-0 bg-[linear-gradient(90deg,var(--color-racing)_88%,#ff8a97)]" />
            </div>
            <Reveal
              y={20}
              className="grid gap-4 px-6 py-9 md:grid-cols-[1fr_1.35fr] md:gap-16 md:px-12 md:py-14 lg:py-10"
            >
              <h3 className={STEP_TITLE}>Shipping</h3>
              <p className="max-w-[36em] text-lg leading-relaxed text-pretty text-zinc-300">
                Your car is inspected, documented, exported and shipped to your
                destination port, with real-time updates at every stage. It
                arrives with the complete document pack, and our team supports
                you through clearance and registration.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
