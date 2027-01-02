"use client";

import { useEffect, useRef, useState } from "react";
import { REQUEST_PAINTS, REQUEST_TRIM } from "@/config/home";
import { cssSpring } from "@/lib/fluid";

/** What a request names. The words are the ones in the step's own text. */
const VIEWS = ["Model", "Colour", "Trim"] as const;
const MODEL = 0;
const COLOUR = 1;
const TRIM = 2;

/** One pass through the three, the first time the picture is on screen. Under
    five seconds, and the reader's first touch ends it. */
const TOUR: { at: number; view: number; paint: number }[] = [
  { at: 700, view: COLOUR, paint: 3 },
  { at: 1900, view: COLOUR, paint: 1 },
  { at: 3100, view: TRIM, paint: 1 },
  { at: 4500, view: MODEL, paint: 0 },
];

const CAMERA = [
  "scale-100",
  // Less on a laptop, where the frame is wider and the roof would be cut.
  "scale-[1.22] lg:scale-[1.12]",
  // Towards the door, so the cabin reads as stepping inside.
  "scale-[1.4]",
];

/**
 * The Request step: one car, and the three things a request names. Colour
 * repaints the car — each paint is the same photograph, recoloured in the file —
 * with a wipe made of two opposite slides, so only transforms move.
 */
export default function RequestScene() {
  const root = useRef<HTMLDivElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const top = useRef(1);
  const shown = useRef(0);
  const touched = useRef(false);
  const [view, setView] = useState(MODEL);
  const [paint, setPaint] = useState(0);

  const repaint = async (index: number) => {
    setPaint(index);
    if (shown.current === index) return;
    shown.current = index;
    const layer = layers.current[index];
    const picture = layer?.firstElementChild as HTMLImageElement | undefined;
    if (!layer || !picture) return;
    // Never wipe in a picture that is still loading.
    await picture.decode?.().catch(() => {});
    if (shown.current !== index) return;

    top.current += 1;
    layer.style.zIndex = String(top.current);
    layer.style.visibility = "visible";
    if (
      typeof layer.animate !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const { easing, durationMs } = cssSpring("smooth");
    const slide = (el: Element, from: string) => {
      try {
        el.animate(
          [{ transform: `translateX(${from})` }, { transform: "none" }],
          { duration: durationMs, easing },
        );
      } catch {
        // No linear() easing: the new paint simply appears.
      }
    };
    slide(layer, "-100%");
    slide(picture, "100%");
  };

  // The tour reads the latest repaint without re-arming its observer.
  const repaintRef = useRef(repaint);
  repaintRef.current = repaint;

  useEffect(() => {
    const element = root.current;
    if (!element || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const takeOver = () => {
      touched.current = true;
    };
    element.addEventListener("pointerdown", takeOver);
    element.addEventListener("keydown", takeOver);
    const timers: ReturnType<typeof setTimeout>[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        for (const stop of TOUR) {
          timers.push(
            setTimeout(() => {
              if (touched.current) return;
              setView(stop.view);
              repaintRef.current(stop.paint);
            }, stop.at),
          );
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.removeEventListener("pointerdown", takeOver);
      element.removeEventListener("keydown", takeOver);
      for (const timer of timers) clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={root}>
      <div className="pa-clip relative isolate aspect-[5/4] w-full rounded-[1.5rem] bg-silver md:rounded-[2rem] lg:max-h-[calc(var(--pa-screen)-11.5rem)]">
        <div
          className={`absolute inset-0 origin-[62%_60%] transition-transform duration-(--pa-spring-smooth-duration) ease-(--pa-spring-smooth) ${CAMERA[view]}`}
        >
          {REQUEST_PAINTS.map((option, i) => (
            <div
              key={option.name}
              ref={(el) => {
                layers.current[i] = el;
              }}
              className="pa-clip absolute inset-0"
              style={i === 0 ? { zIndex: 1 } : { visibility: "hidden" }}
            >
              <img
                src={`${option.image}.webp`}
                srcSet={`${option.image}-900.webp 900w, ${option.image}.webp 1440w`}
                sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 100vw"
                alt={i === paint ? REQUEST_PAINTS[0].alt : ""}
                width={1440}
                height={1152}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover lg:object-[50%_35%]"
              />
            </div>
          ))}
        </div>
        <img
          src={REQUEST_TRIM.image}
          alt={REQUEST_TRIM.alt}
          width={1200}
          height={960}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 z-10 h-full w-full object-cover transition-[opacity,transform] duration-(--pa-spring-smooth-duration) ease-(--pa-spring-smooth) ${
            view === TRIM ? "scale-100 opacity-100" : "scale-110 opacity-0"
          }`}
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <div className="relative grid basis-full grid-cols-3 sm:max-w-96 sm:flex-1 sm:basis-0">
          {VIEWS.map((label, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={view === i}
              onClick={() => setView(i)}
              className={`min-h-12 border-b border-silver-line text-left text-lg font-semibold tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapphire ${
                view === i ? "text-black" : "text-zinc-500 hover:text-black"
              }`}
            >
              {label}
            </button>
          ))}
          <span
            aria-hidden
            className="absolute bottom-0 left-0 h-0.5 w-1/3 bg-sapphire transition-transform duration-(--pa-spring-snappy-duration) ease-(--pa-spring-snappy)"
            style={{ transform: `translateX(${view * 100}%)` }}
          />
        </div>
        <fieldset className="-mx-2 flex">
          <legend className="sr-only">Colour</legend>
          {REQUEST_PAINTS.map((option, i) => (
            <button
              key={option.name}
              type="button"
              aria-label={option.name}
              aria-pressed={paint === i}
              onClick={() => {
                setView(COLOUR);
                repaint(i);
              }}
              className="group grid size-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-sapphire"
            >
              <span
                className={`transition-feedback size-7 rounded-full ring-offset-2 ring-offset-white group-active:scale-90 ${
                  paint === i
                    ? "ring-2 ring-sapphire"
                    : "ring-1 ring-silver-line group-hover:ring-zinc-500"
                }`}
                style={{ backgroundColor: option.swatch }}
              />
            </button>
          ))}
        </fieldset>
      </div>
    </div>
  );
}
