// draw.mjs — the canvas of «Quiet Tending», second drawing: the day as one machined disc
// (canvas-design skill, anthropics/skills, Apache 2.0). The first drawing, a table, is draw-table.mjs → table.png.
// One day as 1,440 marks: a spiral of 24 turns, one turn an hour, 60 marks a turn, minute 0 at the top,
// midnight at the outer edge, the evening near the heart: r = Rout − pitch·(hour + minute/60), 6° a minute.
// A drawing, not a record: the marks are placed by hand below.
// Run: NODE_PATH=<dir with opentype.js@1.3.4 and sharp> node draw.mjs <fonts dir> <out dir>
// Fonts (SIL OFL, from the skill's canvas-fonts/): Italiana-Regular.ttf, Jura-Light.ttf — every letter drawn as an outline.
// Writes canvas.svg + canvas.png (the work, 4800 × 4800, «1440» in its heart) and the page's two plates without words:
// disc-clay.svg (the disc on its clay ground) and disc-night.svg (the disc as a clay plate on the night's oxblood).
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
const S = 4800, C = S / 2;
const RO = 0.48 * S, RI = 0.195 * S, P = (RO - RI) / 24;   // the rim, the heart, one turn
const CLAY = "#6E2B1F";      // fired clay
const NIGHT = "#2B0F0A";     // oxblood, the last room
const STILL = "#8F3F2B";     // a slightly lighter clay: the still minute
const BONE = "#F1E5CD";      // what has happened
const COOL = "#9ED8C3";      // the one cool note, kept back for the open rings
const LABEL = "#D9BFA8";     // the whisper of the labels

// ── the hand-placed day ───────────────────────────────────────────────────
const RUNS = [
  [0, 21, 57],
  [1, 2, 47],
  [2, 0, 33], [2, 41, 55],
  [3, 3, 49],
  [4, 0, 58],
  [5, 0, 31], [5, 37, 46],
  [6, 5, 15],
  [7, 50, 53], [8, 28, 31], [10, 5, 9], [11, 44, 48], [13, 20, 24], [15, 1, 4], [16, 34, 39],
  [19, 12, 15], [20, 40, 43], [22, 48, 52], [23, 24, 29],
];
const RINGS = [[6, 42], [9, 17], [13, 51], [18, 8], [21, 33]];
const state = Array.from({ length: 24 }, () => Array(60).fill("still"));
for (const [h, a, b] of RUNS) for (let m = a; m <= b; m++) state[h][m] = "stroke";
for (const [h, m] of RINGS) state[h][m] = "ring";

// ── geometry ──────────────────────────────────────────────────────────────
const D = Math.PI / 180;
const f2 = (n) => n.toFixed(2);
const pt = (r, a) => `${f2(C + r * Math.cos(a))} ${f2(C + r * Math.sin(a))}`;
// a wedge of minute m of hour h: `w` of the minute's 6°, from `k0` to `k1` of the pitch (outer to inner)
function wedge(h, m, w, k0, k1, fill) {
  const t = h + m / 60, r1 = RO - P * (t + k0), r0 = RO - P * (t + k1);
  const a = (m * 6 - 90) * D, d = w * 3 * D;
  return `<path fill="${fill}" d="M${pt(r1, a - d)}A${f2(r1)} ${f2(r1)} 0 0 1 ${pt(r1, a + d)}L${pt(r0, a + d)}A${f2(r0)} ${f2(r0)} 0 0 0 ${pt(r0, a - d)}Z"/>`;
}
export function ringAt(h, m) {           // the centre and radius of an open ring, for the page's overlay
  const t = h + m / 60, r = RO - P * (t + 0.5), a = (m * 6 - 90) * D;
  return { x: C + r * Math.cos(a), y: C + r * Math.sin(a), r: P * 0.68 };
}
function marks(ground) {
  const out = [];
  // the still and the worked first, the rings last, each ring clearing its own ground
  for (let h = 0; h < 24; h++) for (let m = 0; m < 60; m++) {
    const s = state[h][m];
    if (s === "still") out.push(wedge(h, m, 0.3, 0.34, 0.66, STILL));
    else if (s === "stroke") out.push(wedge(h, m, 0.52, 0.1, 0.9, BONE));
  }
  for (const [h, m] of RINGS) {
    const { x, y, r } = ringAt(h, m);
    out.push(`<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(P * 0.95)}" fill="${ground}"/>`);
    out.push(`<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="none" stroke="${COOL}" stroke-width="${f2(P * 0.22)}"/>`);
  }
  return out.join("");
}

// ── type as drawing ───────────────────────────────────────────────────────
function textPath(font, str, x, y, size, { track = 0, anchor = "start" } = {}) {
  const scale = size / font.unitsPerEm;
  const glyphs = font.stringToGlyphs(str);
  const adv = glyphs.map((g, i) => g.advanceWidth * scale + (i < glyphs.length - 1 ? track : 0));
  const width = adv.reduce((s, a) => s + a, 0);
  let pen = anchor === "end" ? x - width : anchor === "middle" ? x - width / 2 : x;
  let d = "";
  glyphs.forEach((g, i) => { d += g.getPath(pen, y, size).toPathData(2); pen += adv[i]; });
  return d;
}
const t = (font, str, x, y, size, fill, opt) => `<path fill="${fill}" d="${textPath(font, str, x, y, size, opt)}"/>`;

// ── the work ──────────────────────────────────────────────────────────────
const M = 150;                      // the corners' margin
const work = [];
work.push(`<rect width="${S}" height="${S}" fill="${CLAY}"/>`, marks(CLAY));
// the heart: the large numeral, the movement under it, the figure above
work.push(t(ITALIANA, "1440", C, C + 150, 460, BONE, { anchor: "middle", track: 28 }));
work.push(t(JURA, "FIG. 1", C, C - 330, 34, LABEL, { anchor: "middle", track: 14 }));
work.push(t(JURA, "QUIET TENDING", C, C + 330, 34, LABEL, { anchor: "middle", track: 14 }));
// (the final pass took away the rim's quarter numerals: they stood a hair from the edge)
// the corners: the figure's head, its count, the legend drawn with the marks themselves, the last word
work.push(t(JURA, "QUIET TENDING", M, M + 30, 34, LABEL, { track: 10 }));
work.push(t(JURA, "TWENTY-FOUR TURNS OF SIXTY", S - M, M + 30, 34, LABEL, { anchor: "end", track: 10 }));
work.push(t(JURA, "a day, drawn", M, S - M, 34, LABEL, { track: 3 }));
const legend = [["still", "still"], ["stroke", "kept while you slept"], ["ring", "waits for your yes"]];
legend.forEach(([kind, word], i) => {
  const y = S - M - 11 - (2 - i) * 64, x = S - M - 470;
  if (kind === "still") work.push(`<rect x="${x - 7}" y="${y - 9}" width="14" height="18" rx="1" fill="${STILL}"/>`);
  else if (kind === "stroke") work.push(`<rect x="${x - 11}" y="${y - 22}" width="22" height="44" rx="1" fill="${BONE}"/>`);
  else work.push(`<circle cx="${x}" cy="${y}" r="16" fill="none" stroke="${COOL}" stroke-width="5.5"/>`);
  work.push(t(JURA, word, x + 44, y + 11, 34, LABEL, { track: 3 }));
});

const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">${body}</svg>`;
const workSvg = svg(work.join(""));
writeFileSync(join(outDir, "canvas.svg"), workSvg);
await sharp(Buffer.from(workSvg)).png({ compressionLevel: 9, palette: true, colours: 64 }).toFile(join(outDir, "canvas.png"));

// ── the page's plates: no words, the heart empty ─────────────────────────
writeFileSync(join(outDir, "disc-clay.svg"), svg(`<rect width="${S}" height="${S}" fill="${CLAY}"/>${marks(CLAY)}`));
writeFileSync(join(outDir, "disc-night.svg"),
  svg(`<rect width="${S}" height="${S}" fill="${NIGHT}"/><circle cx="${C}" cy="${C}" r="${f2(RO + P * 0.9)}" fill="${CLAY}"/>${marks(CLAY)}`));
const ring = ringAt(6, 42);
console.log("drawn", S, "x", S, "marks", 24 * 60, "ring 06:42", JSON.stringify({ x: +f2(ring.x), y: +f2(ring.y), r: +f2(ring.r), stroke: +f2(P * 0.22) }));
