// crops.mjs — the details of the canvas the page stands on: each section sees a part of the same work close.
// Rendered from canvas.svg (the vector the skill drew), so a close detail stays sharp. No mark is added or moved.
// Run from this folder's parent: NODE_PATH=<dir with sharp> node canvas/crops.mjs
import { readFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const sharp = require("sharp");

const here = new URL(".", import.meta.url).pathname;
const svg = readFileSync(here + "canvas.svg");
const out = here + "../img/";
mkdirSync(out, { recursive: true });

// [name, x, y, w, h] in canvas units (4800 × 3200), [widths written]
const CROPS = [
  ["hero", 0, 0, 4800, 3200, [3200, 1600, 800]],
  ["night", 360, 624, 4320, 616, [2880]],      // 00–06: the long passages kept while you slept
  ["ring", 1312, 1328, 896, 256, [1792]],            // 09:17, one ring, close
  ["day", 360, 1672, 4320, 528, [2880]],       // 12–16: the sparse day
  ["legend", 2480, 2800, 1920, 260, [1920]],         // still · kept · waits
  ["quarters", 4300, 600, 500, 2160, [500]],         // the four brackets of the day
  ["foot", 300, 2740, 4300, 400, [2880]],      // 1440 and «a day, drawn»
];

for (const [name, x, y, w, h, widths] of CROPS) {
  for (const width of widths) {
    const density = Math.max(72, Math.ceil((72 * width) / w));
    const scale = density / 72;
    const img = sharp(svg, { density })
      .extract({ left: Math.round(x * scale), top: Math.round(y * scale), width: Math.round(w * scale), height: Math.round(h * scale) })
      .resize({ width });
    const buf = await img.png().toBuffer();
    await sharp(buf).webp({ quality: 82, smartSubsample: true }).toFile(`${out}${name}-${width}.webp`);
    await sharp(buf).avif({ quality: 60 }).toFile(`${out}${name}-${width}.avif`);
  }
}
console.log("crops", CROPS.length);
