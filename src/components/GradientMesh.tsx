/**
 * Soft metal light for a section background: silver, with the brand's blue as
 * a reflection, and the liquid metal shape across it. It never sits over a
 * photograph (2027-01-02). Renders absolutely-positioned, non-interactive
 * layers; drop it inside any `relative` section behind `z-10` content.
 *
 * - `fade` (default true): a bottom fade to white, so the hero meets the page.
 * - `animated` (default false): four drifting blobs in place of the painted mesh.
 */
/**
 * The four colour stops of `.pa-mesh`, restated as movable blobs.
 *
 * Positions are deliberately outside the box on at least one edge — a blob whose
 * whole circle is visible reads as a circle, however heavily it is blurred. The
 * durations are mutually prime-ish so the four never resynchronise into an
 * obvious loop.
 */
const MESH_BLOBS = [
  {
    colour: "rgba(190, 195, 203, 0.5)",
    left: "-15%",
    top: "-20%",
    size: "70%",
    animation: "pa-drift-a",
    duration: "13s",
    delay: "0s",
  },
  {
    colour: "rgba(21, 70, 200, 0.1)",
    left: "55%",
    top: "-25%",
    size: "75%",
    animation: "pa-drift-b",
    duration: "17s",
    delay: "-3s",
  },
  {
    colour: "rgba(190, 195, 203, 0.42)",
    left: "35%",
    top: "45%",
    size: "80%",
    animation: "pa-drift-c",
    duration: "11s",
    delay: "-6s",
  },
  {
    colour: "rgba(138, 171, 255, 0.2)",
    left: "-10%",
    top: "40%",
    size: "68%",
    animation: "pa-drift-d",
    duration: "19s",
    delay: "-9s",
  },
] as const;

export default function GradientMesh({
  fade = true,
  animated = false,
  className = "",
}: {
  fade?: boolean;
  /** Drifting blobs instead of the static painted mesh. */
  animated?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {animated ? (
        <div data-pa-loop className="absolute inset-0">
          {MESH_BLOBS.map((blob) => (
            <div
              key={blob.animation}
              className="pa-mesh-blob"
              style={{
                background: blob.colour,
                left: blob.left,
                top: blob.top,
                width: blob.size,
                height: blob.size,
                animation: `${blob.animation} ${blob.duration} linear infinite`,
                animationDelay: blob.delay,
              }}
            />
          ))}
        </div>
      ) : (
        <div className="pa-mesh absolute inset-0" />
      )}
      <img
        src="/home/metal-silver.webp"
        srcSet="/home/metal-silver-900.webp 900w, /home/metal-silver.webp 1600w"
        sizes="(min-width: 768px) 80vw, 720px"
        alt=""
        width={1600}
        height={1000}
        decoding="async"
        className="pa-scroll-sweep absolute top-[4%] right-[-14%] h-auto w-[80%] max-w-none min-w-[720px] opacity-[0.16] md:opacity-35"
      />
      {fade && (
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-white" />
      )}
    </div>
  );
}
