// draw-table.mjs — the FIRST drawing of «Quiet Tending», a table (kept as table.png; the work is now the disc of draw.mjs) (canvas-design skill, anthropics/skills, Apache 2.0).
// One day drawn as 1,440 marks, 24 rows of 60. A drawing, not a record: the marks are placed by hand below.
// Run: NODE_PATH=<dir with opentype.js@1.3.4 and sharp> node draw.mjs <fonts dir> <out dir>
// Fonts (SIL OFL, from the skill's canvas-fonts/): Italiana-Regular.ttf, Jura-Light.ttf.
// Every letter is drawn as an outline, so the picture needs no font on the viewer's computer.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const opentype = require("opentype.js");
const sharp = require("sharp");

const [fontsDir, outDir] = process.argv.slice(2);
const load = (f) => opentype.parse(readFileSync(join(fontsDir, f)).buffer);
const ITALIANA = load("Italiana-Regular.ttf");
const JURA = load("Jura-Light.ttf");

// ── the field ──────────────────────────────────────────────────────────────
const W = 4800, H = 3200;
const GROUND = "#6E2B1F";          // fired clay
const BONE = "#EEE2CB";            // the stroke: what has happened
const STILL = "#B07E68";           // bone at 40 % on the clay, mixed by hand: the still minute
const COOL = "#9ED8C3";            // the one cool note: the open ring, kept back for it alone
const LABEL = "#D9BFA8";           // the whisper of the labels

const X0 = 576, PX = 64;           // 60 columns
const Y0 = 664, PY = 88;           // 24 rows
const cx = (m) => X0 + m * PX;
const cy = (h) => Y0 + h * PY;

// ── the hand-placed day ───────────────────────────────────────────────────
// runs of strokes: [hour, from minute, to minute] — the night passages are long, the day ones short
const RUNS = [
  [1, 41, 47],
  [2, 6, 33], [2, 51, 55],
  [3, 0, 4], [3, 18, 49],
  [4, 2, 58],
  [5, 9, 31], [5, 44, 46],
  [6, 12, 15],
  [8, 30, 31], [10, 5, 7], [11, 48, 48], [13, 20, 22], [15, 2, 3], [16, 36, 39],
  [19, 14, 15], [22, 50, 52], [23, 26, 29],
];
// the open rings: few, each waiting for a «yes»
const RINGS = [[6, 42], [9, 17], [13, 51], [18, 8], [21, 33]];

const state = Array.from({ length: 24 }, () => Array(60).fill("still"));
for (const [h, a, b] of RUNS) for (let m = a; m <= b; m++) state[h][m] = "stroke";
for (const [h, m] of RINGS) state[h][m] = "ring";

// ── type as drawing ───────────────────────────────────────────────────────
function textPath(font, str, x, y, size, { track = 0, anchor = "start" } = {}) {
  const scale = size / font.unitsPerEm;
  const glyphs = font.stringToGlyphs(str);
  const adv = glyphs.map((g, i) => g.advanceWidth * scale + (i < glyphs.length - 1 ? track : 0));
  const width = adv.reduce((s, a) => s + a, 0);
  let pen = anchor === "end" ? x - width : anchor === "middle" ? x - width / 2 : x;
  let d = "";
  glyphs.forEach((g, i) => { d += g.getPath(pen, y, size).toPathData(2); pen += adv[i]; });
  return { d, width };
}
const t = (font, str, x, y, size, fill, opt) => `<path fill="${fill}" d="${textPath(font, str, x, y, size, opt).d}"/>`;

// ── the marks ─────────────────────────────────────────────────────────────
const mark = (kind, x, y) =>
  kind === "still" ? `<circle cx="${x}" cy="${y}" r="5" fill="${STILL}"/>`
  : kind === "stroke" ? `<rect x="${x - 4.5}" y="${y - 20}" width="9" height="40" rx="4.5" fill="${BONE}"/>`
  : `<circle cx="${x}" cy="${y}" r="17" fill="none" stroke="${COOL}" stroke-width="5.5"/>`;

const out = [];
out.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`);
out.push(`<rect width="${W}" height="${H}" fill="${GROUND}"/>`);

for (let h = 0; h < 24; h++) for (let m = 0; m < 60; m++) out.push(mark(state[h][m], cx(m), cy(h)));

// hours at the left margin, right-aligned to one edge
for (let h = 0; h < 24; h++)
  out.push(t(JURA, String(h).padStart(2, "0"), X0 - 72, cy(h) + 11, 32, LABEL, { anchor: "end", track: 2 }));

// minutes above the field: four quarters and the last minute, each with a hairline tick
for (const m of [0, 15, 30, 45, 59]) {
  out.push(t(JURA, String(m).padStart(2, "0"), cx(m), Y0 - 92, 28, LABEL, { anchor: "middle", track: 2 }));
  out.push(`<rect x="${cx(m) - 1}" y="${Y0 - 70}" width="2" height="22" fill="${LABEL}"/>`);
}

// the quarters of the day: hairline brackets at the right margin, small roman numerals
const BX = cx(59) + 96;
["i", "ii", "iii", "iv"].forEach((n, q) => {
  const ya = cy(q * 6) - 22, yb = cy(q * 6 + 5) + 22;
  out.push(`<path fill="none" stroke="${LABEL}" stroke-width="2" d="M${BX - 14} ${ya}H${BX}V${yb}H${BX - 14}"/>`);
  out.push(t(ITALIANA, n, BX + 34, (ya + yb) / 2 + 14, 44, LABEL));
});

// head: the figure number and the movement, whispered
out.push(t(JURA, "FIG. 1", X0 - 72, 324, 30, LABEL, { anchor: "end", track: 8 }));
out.push(t(JURA, "QUIET TENDING", X0, 324, 30, LABEL, { track: 12 }));
out.push(t(JURA, "TWENTY-FOUR ROWS OF SIXTY", cx(59), 324, 30, LABEL, { anchor: "end", track: 12 }));
out.push(`<rect x="${X0}" y="372" width="${cx(59) - X0}" height="2" fill="${LABEL}" opacity=".5"/>`);

// foot: one large numeral as the weight, and the legend drawn with the marks themselves
const FOOT = 3016;
out.push(t(ITALIANA, "1440", X0 - 12, FOOT, 312, BONE, { track: 18 }));
const LX = cx(31);
const legend = [["still", "still"], ["stroke", "kept while you slept"], ["ring", "waits for your yes"]];
legend.forEach(([kind, word], i) => {
  const y = FOOT - 11 - (2 - i) * 72;  // the last line sits on the numeral's baseline
  out.push(mark(kind, LX, y));
  out.push(t(JURA, word, LX + 56, y + 11, 34, LABEL, { track: 3 }));
});
out.push(t(JURA, "a day, drawn", cx(59), FOOT, 34, LABEL, { anchor: "end", track: 3 }));
out.push("</svg>");

const svg = out.join("\n");
writeFileSync(join(outDir, "canvas.svg"), svg);
await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true, colours: 64 }).toFile(join(outDir, "canvas.png"));
console.log("drawn", W, "x", H, "marks", 24 * 60);
