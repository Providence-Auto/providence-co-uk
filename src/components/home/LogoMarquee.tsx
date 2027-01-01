/**
 * An endless row of logos. The second copy makes the loop seamless and is
 * hidden from assistive tech. Styles are .marquee-* in globals.css.
 */
export default function LogoMarquee({
  base,
  logos,
  reverse = false,
  className = "",
}: {
  /** The folder in /public, e.g. "/car_logo". */
  base: string;
  logos: readonly { src: string; alt: string }[];
  reverse?: boolean;
  className?: string;
}) {
  const row = logos.map((logo) => (
    <div key={logo.src} className="marquee-item">
      <img
        src={`${base}/${logo.src}`}
        alt={logo.alt}
        width={96}
        height={96}
        loading="lazy"
        decoding="async"
      />
    </div>
  ));
  const content = `marquee-content ${reverse ? "reverse" : ""}`;

  return (
    <div
      className={`marquee-container ${className}`}
      data-pa-loop
      suppressHydrationWarning
    >
      <div className={content}>{row}</div>
      <div className={content} aria-hidden="true">
        {row}
      </div>
    </div>
  );
}
