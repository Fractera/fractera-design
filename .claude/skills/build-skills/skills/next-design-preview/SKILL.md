---
name: next-design-preview
description: >
  Builder skill. The person asks for the next design preview («сделай следующий навык», «следующее превью», «покажи дизайн
  <skill>»): one design skill of the Fractera catalog builds Yulia's landing alone, by brief.md, into public/<slug>/ with two
  shots and a line in public/index.json; then deploy and the link with the phone picture to the person. One preview per request.
---

# The next design preview

**Process: build** — one preview is one heavy job, and it starts only on the person's own words (the law «No heavy work without your
person's request»): never the next one by itself, never two in one request.

Why: Roma, 2026-12-11 (Telegram 674, 678): every design skill gets its own preview on our side instead of a link to someone's site; the
studio of every Fractera node reads `public/index.json` of this showcase and shows «Превью» for the skills listed there.

## Steps

1. **Which skill.** The one the person named; else the next one of the catalog's «Design & UI» not yet in `public/index.json`, by the
   catalog's quality, then installs — never one marked «not for the node». Say in one line which and why, with its source and licence.
2. **Its own world, 75 / 25** (Roma, Telegram 714: the first previews came out as twins). Read the skill whole and `brief.md` whole —
   of the other previews only their `fingerprint` lines in `public/index.json`, never their html. Yulia gives 25 %: WHAT is said (the
   promise, the facts after the truth table, the call to action, the objections answered). The skill takes 75 %: HOW — sections, order,
   headings in its words, the first screen, pictures, type, colour, motion. Its engine runs for real: its interview or gate goes to the
   person, its scripts after their yes; the executor's own defaults are banned (`brief.md` §3). A loudness, energy, motion or variance dial is never asked: the loudest,
   by Roma's standing answer (card 095eb87a, `brief.md` §3).
3. **Build** `public/<slug>/index.html` by the frame (`brief.md` §6).
4. **Check** every point of §6 — console without a 404, no horizontal overflow at 360 — then the two shots.
5. **Register** one entry in `public/index.json` → `previews`: `{ id: "<catalog id>", slug, skill, source, licence, page: "/<slug>/",
   shots: { desktop, phone }, made: "<YYYY-MM-DD>", by: "<this node>", fingerprint: { hero, fonts, palette, visual } }`. The list is the only link «skill → preview»: no entry, no
   preview.
6. **Commit, deploy, show**: one commit, the deploy, then the live link and the WHOLE phone page to the person (they read on the phone) — a full 393-px shot laid out in columns as one picture, never the first screen alone (Roma, Telegram 700: «где сам сайт … есть другие экраны?»).
