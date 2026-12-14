# Sources — Canvas Design (anthropics/skills@canvas-design)

Written while the skill was read for its preview (2026-12-14). The description of `/en/canvas-design-skill` is written from this
file alone; what no line here says is not written.

1. The repository — https://github.com/anthropics/skills (the core's task, 2026-12-14)
   - 207,788 stars on 2026-12-14; the skill's folder carries its own LICENSE.txt: Apache License 2.0.
   - The folder — https://github.com/anthropics/skills/tree/main/skills/canvas-design (last changed 2026-04-20, commit b9e19e6 by
     the GitHub API): `SKILL.md` (11.9 KB), `LICENSE.txt`, `canvas-fonts/`.
2. SKILL.md — https://github.com/anthropics/skills/blob/main/skills/canvas-design/SKILL.md (read 2026-12-14)
   - Description: «Create beautiful visual art in .png and .pdf documents using design philosophy … Create original visual designs,
     never copying existing artists' work to avoid copyright violations.»
   - Output only `.md`, `.pdf` and `.png` files. Two steps: a design philosophy (`.md`), then its expression on a canvas (`.pdf` or
     `.png`).
   - The philosophy: name the movement in one or two words («Brutalist Joy», «Chromatic Silence»); 4-6 paragraphs on space and form,
     colour and material, scale and rhythm, composition and balance, visual hierarchy; each aspect once; craftsmanship stressed again
     and again («meticulously crafted», «master-level execution»); generic, without the intention of the art.
   - Five condensed examples: «Concrete Poetry», «Chromatic Language», «Analog Meditation», «Organic Systems», «Geometric Silence».
   - The subtle reference: the subject lives inside the work as a quiet thread — «Think like a jazz musician quoting another song».
   - The canvas: 90 % visual design, 10 % essential text; one page; repeating patterns and perfect shapes; «dense accumulation of
     marks, repeated elements, or layered patterns that build meaning through patient repetition»; sparse, clinical typography and
     systematic reference markers, «a diagram from an imaginary discipline»; a limited palette.
   - Text: mostly thin; nothing falls off the page and nothing overlaps; fonts from `./canvas-fonts`; the typography part of the art.
   - The final step: the user «ALREADY said "It isn't perfect enough…"» — a second pass that adds no graphics and refines what is
     there: «How can I make what's already here more of a piece of art?»
   - A multi-page option: more pages along the same philosophy, «a coffee table book».
3. canvas-fonts — https://github.com/anthropics/skills/tree/main/skills/canvas-design/canvas-fonts (listed 2026-12-14)
   - 81 files: open fonts each with its OFL text (Italiana, Jura, Big Shoulders, Boldonse, Gloock, IBM Plex, Instrument, Work Sans,
     Young Serif and more). This page took Italiana Regular and Jura Light and Medium, with their `-OFL.txt`.
4. LICENSE.txt — https://github.com/anthropics/skills/blob/main/skills/canvas-design/LICENSE.txt (read 2026-12-14)
   - Apache License, Version 2.0, January 2004.

## How the skill ran for this page

- Step 1 — `canvas/philosophy.md`: the movement «Quiet Tending», five paragraphs, generic, the subject not named.
- The subtle reference, chosen by the builder from the brief: one day as 1,440 marks, one per minute, 24 rows of 60; most still,
  some kept while the person slept, a few open rings waiting for a «yes». A drawing, not a record: no real day, no data.
- Step 2 — `canvas/draw.mjs` drew `canvas/canvas.svg` and `canvas/canvas.png` (4800 × 3200): letters as outlines from the fonts.
- The final step — one more pass that added no shape: the head, the field and the foot balanced, the legend set on the baseline of
  the large numeral, the rings a little thicker.
- What the skill does not do: web pages. The page around the picture (sections on crops of the same canvas, `canvas/crops.mjs`) is
  built by the same philosophy by the builder; the skill gave the philosophy and the picture.

## Added for the description (2026-12-14)

5. The two drawings — `canvas/draw-table.mjs` and `canvas/draw.mjs`, their own first lines (read 2026-12-14)
   - The first drawing was a table: one day as 1,440 marks, 24 rows of 60, 4800 × 3200, kept as `canvas/table.png`.
   - The second, the work of the page, is a disc: a spiral of 24 turns, one turn an hour, 60 marks a turn, minute 0 at the top,
     midnight at the outer edge, 6° a minute, 4800 × 4800, «1440» in its heart. «A drawing, not a record.»
   - The philosophy (`canvas/philosophy.md`, 514 words), the picture (`canvas/canvas.png`) and the code are linked from this page
     under «About this work».
6. How the design studio uses a skill — the two descriptions already published on this site, `/en/mattpocock-prototype-skill` and
   `/en/grill-with-docs-skill` (written from their own SOURCES.md; read 2026-12-14)
   - In the Fractera design studio a Claude agent draws a page with each design skill. A round: pick up to five skills, add an
     optional brief, generate and compare on a computer and a phone while the live site stays as it is; the element's own agent builds
     the same test home page for each skill, one at a time, usually in about ten minutes, on your Claude subscription; the studio
     and its skills are free.
   - The approved winner's colours, fonts and shapes become the element's design; the others go to the archive.

## Corrected after the core read the description against SKILL.md (2026-12-14)

7. SKILL.md, section «Deducing the subtle reference» (read by the core 2026-12-14)
   - «Identify the subtle conceptual thread from the original request»: the skill takes the subject from the request itself, before
     it draws anything.
8. SKILL.md, the fonts (read by the core 2026-12-14)
   - «Download and use whatever fonts are needed to make this a reality»: the skill may download a font; the bundled folder is not a limit.
9. SKILL.md, the canvas rules (read by the core 2026-12-14)
   - Nothing overlaps and nothing runs off the page, yet loud type is allowed: «A punk venue poster might have larger, more
     aggressive type». A collage is the poor match, not every loud style.
10. The final pass belongs to the FIRST drawing (the table): it added no shape, balanced the head, the field and the foot, and made the
    rings a little thicker. The disc came after it as a drawing of its own (`canvas/draw-table.mjs`, then `canvas/draw.mjs`).
