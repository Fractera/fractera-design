// crops.mjs — the page's pictures, cut from the plates that draw.mjs writes (disc-clay.svg, disc-night.svg: the disc without words,
// its heart empty). No mark is added or moved; a close detail is rendered from the vector, so it stays sharp.
// Run: NODE_PATH=<dir with sharp> node crops.mjs <dir with the two plates> <out dir: ../img>
import { readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const sharp = require("sharp");

const [plates, out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const S = 4800, C = S / 2, RO = 0.48 * S, P = (RO - 0.195 * S) / 24, D = Math.PI / 180;
const at = (h, m) => { const r = RO - P * (h + m / 60 + 0.5), a = (m * 6 - 90) * D; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
const [gx, gy] = at(13, 51);

// [name, plate, x, y, w, h, [widths], avif quality]
const CUTS = [
  ["disc", "disc-clay", 0, 0, S, S, [2600, 1200], 50],          // the first screen; 1200 is the phone's light disc
  ["end", "disc-night", 0, 0, S, S, [1800, 1000], 50],         // the last room: the whole disc on oxblood
  ["band-rim", "disc-clay", 80, 2060, 1440, 360, [2880], 55],   // the bright rim at the left: the night passages, close
  ["band-day", "disc-clay", 1500, 3560, 1800, 450, [2880], 55], // the sparse afternoon turns at the foot
  ["band-ring", "disc-clay", gx - 360, gy - 90, 720, 180, [2880], 55], // 13:51, one giant open ring among wedges
];

for (const [name, plate, x, y, w, h, widths, q] of CUTS) {
  const src = readFileSync(join(plates, `${plate}.svg`), "utf8");
  for (const width of widths) {
    // the window is the viewBox itself: only the cut is rendered, at the width it is written
    const svg = src.replace(`width="${S}" height="${S}" viewBox="0 0 ${S} ${S}"`,
      `width="${width}" height="${Math.round((width * h) / w)}" viewBox="${x.toFixed(2)} ${y.toFixed(2)} ${w} ${h}"`);
    const png = await sharp(Buffer.from(svg)).png().toBuffer();
    await sharp(png).webp({ quality: 80 }).toFile(join(out, `${name}-${width}.webp`));
    await sharp(png).avif({ quality: q }).toFile(join(out, `${name}-${width}.avif`));
  }
}
console.log("cut", CUTS.length);
