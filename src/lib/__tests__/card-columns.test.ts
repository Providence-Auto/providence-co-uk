import { describe, expect, it } from "vitest";
import { cardColumns } from "@/lib/card-columns";

describe("cardColumns", () => {
  it("never leaves one card alone on the last laptop row", () => {
    for (let count = 2; count <= 12; count++) {
      const match = cardColumns(count).match(/(?:lg|md):grid-cols-(\d)$/);
      const columns = Number(match?.[1]);
      expect(columns, `${count} cards`).toBeGreaterThan(1);
      expect(count % columns, `${count} cards`).not.toBe(1);
    }
  });
});
