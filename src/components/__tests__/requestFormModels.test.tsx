// The make and model step of the customer form: which makes a page offers, and
// what the customer gets when we hold a list, vPIC has none, or it is slow.

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import RequestForm from "@/components/requestForm";
import { CHINESE_MAKES } from "@/config/chinese-cars";
import { MAKE_MODELS } from "@/config/make-models";

vi.mock("@/actions/request-actions", () => ({
  submitCarRequest: vi.fn(),
  submitContactPreferences: vi.fn(),
}));
vi.mock("next/navigation", () => {
  // One object, as Next returns: the form has effects keyed on it.
  const searchParams = new URLSearchParams();
  return {
    usePathname: () => "/request",
    useSearchParams: () => searchParams,
  };
});

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

const wait = (ms: number) =>
  act(async () => {
    await new Promise((resolve) => setTimeout(resolve, ms));
  });

const input = (placeholder: string) =>
  [...container.querySelectorAll("input")].find((el) =>
    el.placeholder.startsWith(placeholder),
  );

/** Opens a dropdown and returns its option rows. */
async function open(el: HTMLInputElement | undefined) {
  if (!el) throw new Error("dropdown not found");
  await act(async () => {
    el.focus();
    el.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
  });
  const list = el.closest(".relative")?.querySelector(".max-h-64");
  return [...(list?.children ?? [])] as HTMLElement[];
}

async function pickMake(current: string, make: string) {
  const row = (await open(input(current))).find((o) => o.textContent === make);
  if (!row) throw new Error(`${make} is not offered`);
  await act(async () => row.click());
}

const names = (rows: HTMLElement[]) => rows.map((row) => row.textContent);

describe("RequestForm — makes and models", () => {
  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    vi.unstubAllGlobals();
  });

  const stubModels = (byMake: Record<string, { name: string; ms: number }>) =>
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => {
        const hit = Object.entries(byMake).find(([make]) => url.includes(make));
        if (hit) await new Promise((r) => setTimeout(r, hit[1].ms));
        return {
          ok: true,
          status: 200,
          json: async () => ({
            Results: hit ? [{ Model_Name: hit[1].name }] : [],
          }),
        };
      }),
    );

  it("offers only the page's makes, and our models for one", async () => {
    stubModels({});
    await act(async () => root.render(<RequestForm makes={CHINESE_MAKES} />));
    expect(names(await open(input("Select Make")))).toEqual([...CHINESE_MAKES]);

    await pickMake("Select Make", "Jaecoo");
    await wait(600);
    expect(names(await open(input("Select Model")))).toEqual([
      ...MAKE_MODELS.Jaecoo,
    ]);
  });

  it("opens the typing box when there is no list for the make", async () => {
    stubModels({});
    await act(async () => root.render(<RequestForm />));
    await pickMake("Select Make", "Skoda");
    await wait(600);
    expect(input("Type Vehicle Model")).toBeDefined();
    expect(container.textContent).not.toContain("Use dropdown instead");
  });

  it("ignores a slow answer for a make the customer has left", async () => {
    stubModels({ Toyota: { name: "Corolla", ms: 500 } });
    await act(async () => root.render(<RequestForm />));
    await pickMake("Select Make", "Toyota");
    await wait(550); // Toyota's lookup is now in flight.
    await pickMake("Toyota", "BYD");
    await wait(1100); // Both answers are in.
    expect(names(await open(input("Select Model")))).toEqual([
      ...MAKE_MODELS.BYD,
    ]);
  });
});
