// Draws the 1200×630 figure cards used as hero and share images by the Sri
// Lanka rules cluster: one large figure, what it measures, and where it came
// from. A story about a gazette has no photograph of its own, and a stock car
// photo on two dozen of them would show a car none of them is about.
//
//   node scripts/make-fact-cards.mjs scripts/briefs/sri-lanka-fact-cards.json
//
// The brief is an array of { out, figure, line, source, tone?, size? }; `out`
// is relative to public/. Heroes are cropped to 16:9, which takes 40px off each
// side, so nothing is drawn within 90px of an edge.

import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const W = 1200;
const H = 630;
const X = 96;
const FONT = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";

const TONES = {
  light: { bg: "#fafafa", ink: "#09090b", soft: "#52525b", faint: "#71717a" },
  dark: { bg: "#09090b", ink: "#ffffff", soft: "#d4d4d8", faint: "#a1a1aa" },
};

const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/** Greedy wrap by character count, close enough for one font at one size. */
function wrap(text, max) {
  const lines = [];
  for (const word of text.split(" ")) {
    const last = lines.at(-1);
    if (last !== undefined && `${last} ${word}`.length <= max) {
      lines[lines.length - 1] = `${last} ${word}`;
    } else {
      lines.push(word);
    }
  }
  return lines;
}

function card({ figure, line, source, tone = "light", size }) {
  const c = TONES[tone];
  // The widest figure is "Rs 411.1 billion" at 16 characters.
  const figureSize = size ?? Math.min(210, Math.floor(1700 / figure.length));
  const lines = wrap(line, 44);
  if (lines.length > 3) throw new Error(`Line too long: ${line}`);
  const figureY = 300;
  const text = lines
    .map(
      (l, i) =>
        `<text x="${X}" y="${figureY + 96 + i * 54}" font-family="${FONT}" font-size="42" font-weight="600" fill="${c.soft}">${esc(l)}</text>`,
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="bar" x1="0" x2="1"><stop offset="0" stop-color="#0ea5e9"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="#0ea5e9" stop-opacity="${tone === "dark" ? 0.32 : 0.16}"/><stop offset="1" stop-color="#0ea5e9" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="${c.bg}"/>
  <circle cx="1090" cy="560" r="430" fill="url(#glow)"/>
  <rect x="${X}" y="92" width="72" height="6" rx="3" fill="url(#bar)"/>
  <text x="${X - Math.round(figureSize * 0.05)}" y="${figureY}" font-family="${FONT}" font-size="${figureSize}" font-weight="700" letter-spacing="${-figureSize * 0.035}" fill="${c.ink}">${esc(figure)}</text>
  ${text}
  <text x="${X}" y="552" font-family="${FONT}" font-size="24" fill="${c.faint}">${esc(source)}</text>
  <text x="${W - X}" y="552" text-anchor="end" font-family="${FONT}" font-size="24" font-weight="700" fill="${c.ink}">Providence Auto</text>
</svg>`;
}

const brief = process.argv[2];
if (!brief) {
  console.error("Usage: node scripts/make-fact-cards.mjs <brief.json>");
  process.exit(1);
}

for (const item of JSON.parse(await readFile(brief, "utf8"))) {
  const out = path.join("public", item.out);
  await mkdir(path.dirname(out), { recursive: true });
  await sharp(Buffer.from(card(item)))
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(out);
  console.log(out);
}
