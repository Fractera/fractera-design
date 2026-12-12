# Current step

**Active step:** 3 — the English SEO catalog of all design skills (`steps-new/3-skill-catalog.md`). Started 2026-12-12.

**Now:** 3-1…3-4 in code (one build for all of it). Next: prebuild → ask Roma for the build → deploy → outside check.

## The person's decisions (verbatim)

- 2026-12-12, Telegram 24: «Пока соберём до минималках. Язык только английский … Кнопки создаем сразу все на все имеющиеся навыки
  описания создаем сразу все … те страницы которые уже получили дизайн получают этот дизайн а те которые не получили дизайн пока
  получают надпись дизайн скоро будет добавлен … дизайнерскую часть страницы нужно заблокировать индексацию».
- 2026-12-12, Telegram 31: «Ты всё понял верно Приступай к работе».
- 2026-12-12, Telegram 26: «Домен design.fractera.ai ок» — asked (Telegram 28) whether it means the current designs.fractera.ai;
  no answer yet → building on designs.fractera.ai.

## Decisions of mine

- Addresses: `/en/<slug>-skill` — the page tree allows one level in the public branch, and `-skill` keeps them clear of the previews
  `/<slug>/` even if the core's CONFIG later turns on single-language mode (no prefix). Languages are the core CONFIG's env: ru stays
  enabled but untranslated → noindex by the built rule; the switcher is hidden.
- Descriptions: the catalog's own words (summary = «What it does», why = «Fractera's review») + facts; impeccable (base item, no catalog
  text) gets a hand-written override. A texts pass may polish them later.

**Queue:** empty. Dropped card a6960e9c (superseded).
