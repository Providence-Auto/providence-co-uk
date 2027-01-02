/**
 * Short metal line that runs out to a red tip, like a tail light — the one red
 * detail of a section (2027-01-02; it was a sky→violet hairline). It sits where
 * an eyebrow label used to. Section
 * headings carry their own label inside the sentence (see CLAUDE.md, "Heading
 * language"), so this rule is what re-establishes the visual step down from
 * one section to the next.
 *
 * Shared by /about-us, /import-cars-from and every country page so the three
 * read as one site rather than three generations of the same idea.
 */
export default function SectionRule({
  align = "center",
}: {
  align?: "center" | "left";
}) {
  return (
    <span
      aria-hidden
      className={`mb-6 block h-0.5 w-12 rounded-full bg-gradient-to-r from-zinc-900 via-steel via-60% to-racing ${
        align === "center" ? "mx-auto" : ""
      }`}
    />
  );
}
