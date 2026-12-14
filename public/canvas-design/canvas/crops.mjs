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
// The bands are the core's own cuts (round 3): the arc runs through the whole width, wedges cut by the edge as in the hero.
const PH = (560 * S) / 980;                                     // the phone's window: the middle 560 px of a 980 px disc
const CUTS = [
  ["disc", "disc-clay", 0, 0, S, S, [2600], 50],                // the first screen and the tablet
  ["disc-phone", "disc-clay", C - PH / 2, C - PH / 2, PH, PH, [1680], 50], // only what the phone's window shows, at 3x
  ["rim-phone", "disc-clay", 945.5, 3188, 2909, 1612, [1170], 55], // the lower arc of the rim above the phone's headline, at 3x
  ["end", "disc-night", 0, 0, S, S, [1800, 1000], 50],         // the last room: the whole disc on oxblood
  ["band-rim", "disc-clay", 960, 4076, 2880, 720, [2880, 1440], 55],        // the bright rim at the foot, edge to edge (the core's cut, round 3)
  ["band-rim-phone", "disc-clay", 1500, 3890, 1800, 900, [1170], 55],      // the same rim for a phone, 2 : 1
  ["band-ring", "disc-clay", 3670, 2698.5, 620, 129, [2880, 1440], 55],    // one giant open ring among wedges
  ["band-ring-phone", "disc-clay", 3918, 2698.5, 335, 129, [1170], 55],   // the same ring for a phone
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
