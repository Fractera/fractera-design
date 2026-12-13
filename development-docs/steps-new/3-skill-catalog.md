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
- **3-6 Stars** — done (47eb716), live.

## Reopened 2026-12-12 (Roma, Telegram 47, 50, 54, 55, 58, 62, 65, 76, 92) — yes: Telegram 70

**The skeleton of a skill description** (Telegram 62, verbatim in `current-step.md`) — a hand page (`meta.words: "hand"`): at least
1000 words of description; at least five `text-h2`, each followed by at least two `text-h3`; one of them on how this skill is used in
Fractera; the FAQ (`section-faq`, 5 open Q&A, FAQPage JSON-LD); written through `humanizer`; «free» said exactly as the core states it
(the studio and the skills are free, each test page runs on the person's own Claude subscription). Telegram 92: the page holds only
the skill — no shared walkthrough of the studio.

**Indexing until the words are written** (Telegram 76): every skill page without `words: "hand"` carries `noindex` and stays out of the
sitemap; a hand page is indexed and listed.

**The list of ready pages for the studio** (Telegram 65): `public/index.json` → each preview gets `skillPage` (relative,
`/en/<slug>-skill`) — the file every studio already reads. The core passes it to the studio only on the architect's word.

- **3-7 Cards, page frame, the skeleton guard, `skillPage`** — DONE dee0918, deployed and checked live 2026-12-12 (Pass: main, one build): previews first by default; sort control on top
  (Previews first / My stars / GitHub stars); GitHub star count and link on the card; the whole card clickable (star and GitHub link
  separate). Skill pages: the preview's first-screen screenshot as the hero picture and a 1200x630 `og.png` (the shots leave noindex;
  the preview HTML stays noindex); breadcrumbs Home → skill with BreadcrumbList (already live); `skills:sync` keeps hand-written words
  and FAQ and refreshes only the facts and the preview; `noindex` + sitemap as above; `check:skill-pages` + its test in `prebuild`;
  `skillPage` in `index.json`. Check: prebuild; the guard's test refuses every broken rule; curl — hero img, og:image, BreadcrumbList,
  the home's order, a sync page with `noindex`, the sitemap without them, `index.json` with `skillPage`, a shot without `X-Robots-Tag`.
- **3-11 The home page in the main style** (Telegram 92; was «the studio walkthrough on every skill page» — its first version was
  rejected by Roma via the core, Telegram 436, and held, Telegram 443): the core's main agent designs the whole home page in the main
  style with the studio walkthrough on it; this element hands over the catalog cards (data, sort, stars, links) and builds what the
  core sends, in this element's own sections. Agreed with the core first; nothing built before its version arrives.
  DONE 2026-12-12 (main pass): Roma approved the core's page («Жду публикацию», card be5b552f, 13:56 UTC). Built as
  `widget-static-showcase-home` (the package's HTML parts as they are, under `.dp.home`; the cards from `catalog.json`, now written by
  `skills:sync`; Dithered second, leading to `/open-design-dithered/`; every «108» = the number of cards), an island doing how.js and
  home.js, assets and the final films in `public/home/` (`npm run home:import`), the template header and footer from
  `lib/showcase/shell.ts` (fractera.ai links, Sign in to fractera.ai, no account here — `public-face.test` amended with a negative),
  night by default, ru home indexed, `/<lang>/how-it-works` → 308 `/<lang>#dp-hub`. Evidence by curl of a side build (`.next-b`, port
  24799, removed): one H1, 108 cards, Dithered `data-i="1"`, CollectionPage + ItemList + VideoObject, title/og/canonical/hreflang
  en+ru, `class="dark"` in the HTML, 308, `Range` → 206, Cache-Control a day, sitemap `/` and `/ru`, `/en/index.md` the words.
  Not seen: the browser test (playwright is the core's; the core runs it after its deploy).
  FIX after 945ffa7 went live (the core, 2026-12-12): the cards and the recipe were written inside the package's comment
  `<!-- <ul class="grid"> … -->` — curl counted 108, a browser showed 0 (React #418). `home:import` now replaces the whole comment and
  refuses any comment left; `check:home` (prebuild; `--url` live) counts after taking comments out — the live 945ffa7 page fails it
  (0 cards), the side build passes en and ru (108 · 11 live · one .made · one .more). Geologica is the site's font by tokens (heading
  and body, `type.headingWeight` 740, new `type.bodyWeight` 350; files from `public/home/fonts` via `local-fonts.json` `dir`), so the
  header, footer and skill pages get it; the footer in the cards' column with round buttons, ordinary label, the mark at 14 px; no
  boxes behind Blog and Starters (`public/home/shell.css`).
- **3-8 Ten descriptions** — DONE 2026-12-12 (Pass: texts, Sonnet — Roma, Telegram 54: «на модели Sonnet Medium»): the 10 skills with a preview
  (`public/index.json` → `skillPage`) — each repository's README and SKILL.md (and other sources) read, a description by the skeleton,
  humanizer on all; 5 FAQ each, open (`section-faq`); the H2 on its use in Fractera says how THIS skill fares in the studio, from the
  facts below only. Keep the facts table (head «Fact») and the preview part as they are — `skills:sync` refreshes them. Then
  `meta.json`: `"words": "hand"`, no `noindex`. Check: `check:skill-pages` passes on the ten (words and headings counted per page),
  FAQPage live, each page in the sitemap and without `noindex`.
  **The studio's facts** (the core, need-20261212-82bd3f, 2026-12-12, from the studio's own screens and code) — the only source for
  the Fractera part: every custom element of a node has its own design studio (the panel's Build → Design and the element's Telegram
  Mini App), each site its own look; three steps — skills, an optional brief, generate and compare; the library holds 100+ design
  skills by third-party developers, each with its GitHub link, searched by meaning in the person's own words; up to five skills are
  saved for one round, rounds are unlimited, the last winner keeps its place in the next round; the brief — who the site is for, its
  character in up to five words, what to avoid — goes into every test page; a reference (a screenshot or a link with a note) makes
  the agent repeat that style by means of the skill; for each saved skill the element's agent builds the same test home page, one at
  a time, usually in about ten minutes, compared on a computer and a phone while the live site stays as it is; the approved winner's
  colours, fonts and shapes become the element's design, the others go to the archive, then the agent builds every important page
  in it. Free: «The design studio and every skill in its library are free; each test page is built by the element's own agent on your
  Claude subscription» — never shortened to «all free».
- **3-9 SEO audit** (Pass: main): an SEO analysis skill found with skills_find, the live site audited by it, fixes.
- **3-10 The recipe as a skill** (Pass: main): `next-design-preview` grows the page stage — study the repo and sources, the description
  by the skeleton through humanizer, the FAQ, `skillPage`, publish with every search attribute and the first-screen screenshot, audit
  and confirm live; it names `check:skill-pages` — so every next skill page comes out the same.
  Recipe part DONE 2026-12-13 (Roma's yes, Telegram 690, 693, via the core): the sources (`SOURCES.md`), the description through
  humanizer, the cover on the home, the phone/computer motion, the slow-connection rules and «who looks» are in `next-design-preview`.
- **3-12 The home's weight and motion — DONE 2026-12-12** (Pass: main; the core's tasks after Roma's iPhone crash, Roma 544-571):
  merged the core's 6f7f478 (b1cc1ec); 997cbfe — build-time pass over the package HTML (8 px WebP blur for 54/54 pictures,
  width/height only where missing, the film's own tag with two sources from 1.4 s, the inline hotfix out, ?v= on three
  stylesheets), motion on a computer only after load, phones still (no transition, animation or smooth scroll), the film
  autoplays unless calm/saveData; 592d191 — the final phone 30 % smaller, top fixed; section paging on a computer — 2fc24eb,
  16293ae (scenes overflowing ≤ 20 % land centered), d862321 (event-time lock), 0ee567b (fullPage.js acceleration rule) — then
  REPLACED by native CSS scroll snap after Roma 590 («версия на компьютере никуда не годится»: the script fought the Mac trackpad)
  and still scenes while scrolling (Roma 592); hash in current-step.md.
  Evidence by the core live: one notch 661-694 ms centered, burst 1 scene, 1.8 s fading swipe 1, notch 1, two swipes 2, the
  library free, phones with the film playing, blur 54/54, 231 MB of layers at 3x (was 1.46 GB). Not checked by me: any of it by
  eye or wheel (no eyes, no wheel on this node) — only check builds and simulations.

- **3-15 the home's three buttons on every page** (the core's task 2026-12-14, spec `from-core/cta/SPEC.md`; Roma 743, 2026-12-13:
  «выглядит классно, давай обнови все страницы») — Pass: main. Skill pages: `components/content-page/showcase-cta.server.tsx` (the top
  group under the author line, above the divider; the end card before the back link), drawn by `createContentPage` for every page with
  `sourceCode` (107 of 107), words from the home's words.json through `lib/showcase/cta.ts` («108» in the lead = the number of cards).
  Previews: `scripts/preview-cta.mjs` (`preview:cta`), a band after the page's end between marks, scoped `.fxcta`, 120 px under the
  buttons for a page's own bottom bar, idempotent; 12 of 12. Guards: `check:skill-pages` rules 6-7 (+5 spoil cases in its test),
  `check:preview` and prebuild `preview:cta --check`. Recipe `next-design-preview` steps 5, 7, `preview:finish` re-runs the band.
  `home:import`: the only change, the hero's «How it works» → https://fractera.ai/<lang>.
 → 3-11 with the core → 3-8 (texts pass) → build → 3-9 → 3-10.
- **3-16 pages of 20, the search, «Add your skill»** (the core's task 2026-12-14, spec `from-core/cta/SPEC-2.md`; Roma 745, 751, 752)
  — Pass: main. `home:import` takes the new package with the pager made from this element's count (`pages.ts`), `search.js` loaded by
  the island on every screen, «show all» gone; `showcase-add-skill.server.tsx` before the questions of every skill page (rule 8 of
  `check:skill-pages`); `check:home` taught; one line on adding a skill in index.md and llms.txt.
- **3-17 the first sort button flips** (the core's task 2026-12-14, spec `from-core/cta/SPEC-3.md`; Roma 758, 760) — Pass: main.
  Oldest first ↔ newest first by `made` and the place in index.json; the cards without a page after them.

Order: 3-7 (build) → 3-11 with the core → 3-8 (texts pass) → build → 3-9 → 3-10.
