# Current step

**Active step:** 3 — the English SEO catalog of all design skills (`steps-new/3-skill-catalog.md`). Started 2026-12-12.

**Now:** 3-6 stars written, prebuild OK; Roma's yes to the build: «ok go to build» (card 06dc9365, 2026-12-12 11:09). Deploying.
Next: deploy:self → status → curl + eyes → close step 3.

## The person's decisions (verbatim)

- 2026-12-12, Telegram 37: «Добавь в этот проект возможность устанавливать звёздочки для тех дизайнов которые нравятся пользователю хранилище в браузере … карточки дизайн должны содержать в себе звезду, название навыка, ссылку открыть навык, бейдж привью если привью уже существуют».
- 2026-12-12, Telegram 35: «скрипт нужен только один раз чтобы создать статику при сборке … лёгкие и дешёвые статические страницы».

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
