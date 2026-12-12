# Migration «block → section» — 2026-12-12

Node step 717-2: one word, «section», for a designed part of a page; a section is one folder `components/sections/<kind>/`; a page's
list is `body`. «Block» keeps one meaning — the address of a container (`data-block`, `#block=`, `npm run blocks:ids`).
Script `scripts/migrate-sections.mjs`, map `scripts/migrate-sections.map.json`.

## Done (1)

- rewritten `development-docs/current-step.md`

## For your eye (0)

Each line: change the sense «section» to «section» (in Russian «секция»), keep the address; a line that is right as it is stays.


## Then

`npm run prebuild`, `npx tsc --noEmit`, the build, `npm run eyes` on a page with sections, one commit.
