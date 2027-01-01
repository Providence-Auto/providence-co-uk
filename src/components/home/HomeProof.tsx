import OdometerCounter from "@/components/OdometerCounter";
import { Reveal } from "@/components/Reveal";
import { COMPANY_FIGURES } from "@/config/destination-markets";

/**
 * The four figures from /about-us, and the limits of the service in plain words
 * (seo-page-rules.md T-82: CNF to the port, clearance supported not performed,
 * taxes paid by the importer in their own name).
 */
export default function HomeProof() {
  return (
    <section className="pa-clip pa-lacquer relative py-24 text-white md:py-36">
      <img
        src="/home/metal-dark.webp"
        srcSet="/home/metal-dark-900.webp 900w, /home/metal-dark.webp 1600w"
        sizes="100vw"
        alt=""
        aria-hidden="true"
        width={1600}
        height={1000}
        loading="lazy"
        decoding="async"
        className="pa-scroll-drift pointer-events-none absolute top-[-34%] left-[-12%] h-auto w-[124%] max-w-none min-w-[900px] opacity-45"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4">
          {COMPANY_FIGURES.map((figure, i) => (
            <Reveal key={figure.label} y={20} delay={i * 0.08}>
              <OdometerCounter
                value={figure.value}
                suffix={figure.suffix}
                className="text-6xl font-bold tracking-tight md:text-7xl lg:text-8xl"
              />
              <p className="mt-2 max-w-[12em] text-base text-zinc-300 md:text-lg">
                {figure.label}
              </p>
            </Reveal>
          ))}
        </div>
        <Reveal y={16} className="mt-16 md:mt-24">
          <p className="max-w-[40em] text-lg leading-relaxed text-pretty text-zinc-300">
            We ship CNF to your destination port. You pay duty and local taxes
            in your own name, and we support your clearance with the full
            document pack.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
