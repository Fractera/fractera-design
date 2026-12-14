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
const S = 4800, C = S / 2;

// [name, plate, x, y, w, h, [widths], avif quality]
// The bands are chosen by a search (round 2 of the core's look): every edge passes through a gap, no bone wedge and no ring is cut
// by it; only still clay wedges may be. They are 3 : 1, the one proportion where the bright rim can be cut whole.
const PH = (560 * S) / 980;                                     // the phone's window: the middle 560 px of a 980 px disc
const CUTS = [
  ["disc", "disc-clay", 0, 0, S, S, [2600], 50],                // the first screen and the tablet
  ["disc-phone", "disc-clay", C - PH / 2, C - PH / 2, PH, PH, [1680], 50], // only what the phone's window shows, at 3x
  ["rim-phone", "disc-clay", 945.5, 3188, 2909, 1612, [1170], 55], // the lower arc of the rim above the phone's headline, at 3x
  ["end", "disc-night", 0, 0, S, S, [1800, 1000], 50],         // the last room: the whole disc on oxblood
  ["band-rim", "disc-clay", 1624, 4252, 1320, 440, [2400, 1200], 55], // the bright rim at the foot: 34 whole bone wedges
  ["band-day", "disc-clay", 2420, 800, 1050, 350, [2400, 1200], 55],  // the sparse afternoon: six whole wedges
  ["band-ring", "disc-clay", 740, 1380, 900, 300, [2400, 1200], 55],  // 13:51, one giant open ring among wedges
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
