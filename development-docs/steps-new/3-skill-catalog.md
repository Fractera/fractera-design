# Step 3 — the English SEO catalog of all design skills

Request: Roma, Telegram 24 (2026-12-12); «yes»: Telegram 31 «Ты всё понял верно Приступай к работе».
Serves: no product quiz (a native's service job; the quiz is not run for it).

The list is the core's door `GET /api/node/my-design?target=site&library=1` (core answer 2026-12-12): the Mini App's order, the
catalog «Design & UI» minus «not for the node». 108 items today; the base twin of a catalog item is dropped.

## Substeps

- **3-1 Indexing** (Pass: main): the element-wide `X-Robots-Tag: noindex, nofollow` narrows to the previews, the boards, the shared
  preview assets and `index.json`; the language switcher off (English only; full single-language mode is the core CONFIG's setting).
  Check: curl a description page → no noindex; curl `/<slug>/` → `X-Robots-Tag: noindex`.
- **3-2 Sync script** (Pass: main): `npm run skills:sync` reads the door and writes one data folder per skill,
  `_pages/<slug>-skill/` (`meta.json` with `sourceCode`, `en.json` in one typed sequence), and the home's catalog; folders of
  skills that left the list are removed. Check: 107 folders, `check:page-sequence`.
- **3-3 Sections** (Pass: main, by Roma's go — plain shadcn, no design skill): `section-skill-catalog` (the home's list, a button per
  skill, «Design ready» / «Coming soon»), `section-design-preview` (a wide «View design» button; the preview loads in an iframe below
  only on press; no preview → «Design coming soon»). Check: eyes desktop + phone.
- **3-4 JSON-LD** (Pass: main): `meta.sourceCode` → schema.org `SoftwareSourceCode`. Check: curl shows it.
- **3-5 Build, deploy, outside check**: prebuild, Roma's yes to the build, deploy, curl from outside, sitemap lists all pages.
- **3-6 Stars** (Pass: main; Roma, Telegram 37): each home card — a star (toggle, kept in the visitor's browser), the skill's name,
  «Open skill», the «Preview» badge when a preview exists. A client island; no server, no database. Check: eyes — star on, reload, still on.
