// The Request step's controls: what a press shows, and that a second press
// redirects the first rather than waiting for it (rule book §5.3).
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import RequestScene from "@/components/home/RequestScene";
import { REQUEST_PAINTS } from "@/config/home";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let host: HTMLDivElement;

beforeEach(async () => {
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  HTMLImageElement.prototype.decode = () => Promise.resolve();
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  await act(async () => root.render(<RequestScene />));
});
afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
  vi.unstubAllGlobals();
});

const button = (name: string) =>
  [...host.querySelectorAll("button")].find(
    (b) => b.textContent === name || b.getAttribute("aria-label") === name,
  ) as HTMLButtonElement;
const press = (name: string) => act(async () => button(name).click());
const layer = (name: string) => {
  const paint = REQUEST_PAINTS.find((p) => p.name === name);
  return host.querySelector(`img[src="${paint?.image}.webp"]`)
    ?.parentElement as HTMLElement;
};

describe("the Request step", () => {
  it("opens on the model, in its own colour", () => {
    expect(button("Model").getAttribute("aria-pressed")).toBe("true");
    expect(button("Red").getAttribute("aria-pressed")).toBe("true");
    expect(layer("Blue").style.visibility).toBe("hidden");
  });

  it("repaints the car and shows the colour view", async () => {
    await press("Blue");
    expect(button("Colour").getAttribute("aria-pressed")).toBe("true");
    expect(layer("Blue").style.visibility).toBe("visible");
    expect(layer("Blue").querySelector("img")?.alt).toContain("Ferrari");
    expect(layer("Red").querySelector("img")?.alt).toBe("");
    expect(Number(layer("Blue").style.zIndex)).toBeGreaterThan(
      Number(layer("Red").style.zIndex),
    );
  });

  it("ends on the last colour pressed, and can go back", async () => {
    await act(async () => {
      button("Blue").click();
      button("Grey").click();
    });
    expect(layer("Grey").style.visibility).toBe("visible");
    expect(layer("Blue").style.visibility).toBe("hidden");
    await press("Red");
    expect(Number(layer("Red").style.zIndex)).toBeGreaterThan(
      Number(layer("Grey").style.zIndex),
    );
  });
});
