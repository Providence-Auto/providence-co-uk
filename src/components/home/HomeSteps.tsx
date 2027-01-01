import { Reveal } from "@/components/Reveal";

/** What a request names, each shown on a real car rather than described. */
const DETAILS = [
  {
    label: "Model",
    image: "/home/request-model.webp",
    size: [900, 800],
    alt: "A red Ferrari 296 with a Providence Auto plate",
  },
  {
    label: "Colour",
    image: "/home/request-colour.webp",
    size: [640, 480],
    alt: "The red bonnet and headlight of the same Ferrari 296",
  },
  {
    label: "Trim",
    image: "/home/request-trim.webp",
    size: [800, 600],
    alt: "The red leather cabin of a right-hand-drive Ferrari 296",
  },
];

const STEP_TITLE =
  "text-3xl font-bold tracking-[-0.03em] md:text-5xl md:leading-[1.05]";

/** Request, export, ship — each step is a scene that moves with the scroll. */
export default function HomeSteps() {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal y={24} duration={0.8}>
          <h2 className="max-w-[14em] text-4xl leading-[1.04] font-bold tracking-[-0.035em] text-balance text-black md:text-6xl">
            Here’s how it works — request, export, ship.
          </h2>
        </Reveal>

        <div className="mt-14 space-y-20 md:mt-20 md:space-y-32">
          {/* ── Request ── */}
          <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
            <div className="grid grid-cols-2 gap-x-3 gap-y-4 md:grid-cols-[2.05fr_1fr] md:grid-rows-2 md:gap-5">
              {DETAILS.map((detail, i) => (
                <Reveal
                  as="figure"
                  key={detail.label}
                  y={20}
                  delay={i * 0.1}
                  className={`flex min-h-0 flex-col ${i === 0 ? "col-span-2 md:col-span-1 md:row-span-2" : ""}`}
                >
                  <div
                    className={`pa-clip relative rounded-2xl bg-silver md:rounded-[1.75rem] ${i === 0 ? "aspect-[9/8] md:aspect-auto md:min-h-0 md:flex-1" : "aspect-[4/3]"}`}
                  >
                    <img
                      src={detail.image}
                      alt={detail.alt}
                      width={detail.size[0]}
                      height={detail.size[1]}
                      loading="lazy"
                      decoding="async"
                      className="pa-scroll-settle absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 flex items-center gap-2 text-sm font-semibold text-black md:mt-3 md:text-base">
                    <svg
                      viewBox="0 0 16 16"
                      className="size-4 text-sky-600"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m3 8.5 3.2 3.2L13 5" />
                    </svg>
                    {detail.label}
                  </figcaption>
                </Reveal>
              ))}
            </div>
            <Reveal y={20}>
              <h3 className={`${STEP_TITLE} text-black`}>Request</h3>
              <p className="mt-4 max-w-[34em] text-lg leading-relaxed text-pretty text-zinc-600">
                Tell us the car you want. Model, colour, trim — as specific as
                you like. We'll come back with a full global sourcing quote
                within 24 hours. No commitment required.
              </p>
            </Reveal>
          </div>

          {/* ── Export ── */}
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
            <div className="pa-clip relative aspect-[3/2] rounded-[1.75rem] bg-lacquer md:rounded-[2.25rem] lg:order-2">
              <img
                src="/home/export-yard.webp"
                alt="Rows of cars parked in a yard, seen from above"
                width={1300}
                height={867}
                loading="lazy"
                decoding="async"
                className="pa-scroll-settle h-full w-full object-cover"
              />
            </div>
            <Reveal y={20}>
              <h3 className={`${STEP_TITLE} text-black`}>Export</h3>
              <p className="mt-4 max-w-[34em] text-lg leading-relaxed text-pretty text-zinc-600">
                We search the seven countries where we have our own teams to
                find your exact spec at the most tax-efficient price, and export
                it from there. Currency, supply, and timing all factored in. You
                see the comparison and approve the quote — nothing moves until
                you do.
              </p>
            </Reveal>
          </div>

          {/* ── Shipping ── */}
          <div className="pa-clip rounded-[1.75rem] bg-lacquer text-white md:rounded-[2.25rem]">
            <div className="pa-clip relative aspect-[4/3] md:aspect-[21/9]">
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
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-lacquer to-transparent"
              />
            </div>
            <div className="px-6 pb-9 md:px-12 md:pb-14">
              {/* The voyage, drawn as you scroll: the one red line here. */}
              <div aria-hidden className="relative mb-8 h-3 md:mb-10">
                <span className="absolute inset-x-0 top-1/2 h-px bg-white/25" />
                <span className="pa-scroll-draw absolute inset-x-0 top-1/2 -mt-px h-[3px] rounded-full bg-racing" />
                <span className="absolute top-0 left-0 size-3 rounded-full bg-silver" />
                <span className="absolute top-0 right-0 size-3 rounded-full border-2 border-silver bg-lacquer" />
              </div>
              <Reveal
                y={20}
                className="grid gap-4 md:grid-cols-[1fr_1.35fr] md:gap-16"
              >
                <h3 className={STEP_TITLE}>Shipping</h3>
                <p className="max-w-[36em] text-lg leading-relaxed text-pretty text-zinc-300">
                  Your car is inspected, documented, exported and shipped to
                  your destination port, with real-time updates at every stage.
                  It arrives with the complete document pack, and our team
                  supports you through clearance and registration.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
