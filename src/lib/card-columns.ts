/**
 * How many columns a row of equal cards takes on a laptop, so the last row is
 * never left with one card on its own: 3 and 6 go three across, 4, 7 and 8 go
 * four across, 5 goes five across. Whole class names, so Tailwind finds them.
 */
export function cardColumns(count: number): string {
  if (count <= 1) return "";
  if (count === 2) return "md:grid-cols-2";
  if (count === 5) return "md:grid-cols-2 lg:grid-cols-5";
  if (count % 3 === 0) return "md:grid-cols-2 lg:grid-cols-3";
  if (count % 4 === 0 || count % 3 === 1) {
    return "md:grid-cols-2 lg:grid-cols-4";
  }
  return "md:grid-cols-2 lg:grid-cols-3";
}
