# Current step

**Active step:** 3 reopened. **3-12 done** 2026-12-12 — the home's weight and motion (details and commits in
`steps-new/3-skill-catalog.md`, 3-12); the core verified 0ee567b live and closed it; Roma got the result from the core.
**3-12 reopened → native snap** (Roma 590 on his MacBook: «версия на компьютере никуда не годится» — the scripted paging fought the trackpad; Roma 592: «отрабатывается две анимации … одновременно с этим тяжелые объекты неспособны работать в таком режиме»): every wheel/key handler, the lock, the scrollTo animation and preventDefault removed; CSS scroll snap on a computer only, not calm (`HOME_SNAP_CSS`: html y mandatory, fitting scenes center + stop always, taller ones start, `.cat` start, footer end; the island marks `data-snap` by the 20 % rule and sets scroll-padding-top from the header); `.on` on scrollend (150 ms fallback) at ≥ 60 % seen; no scroll-linked lean (--p stays 0), no pointer tilt while scrolling. Check build exit 0, check:home OK, `scroll-snap-type:y mandatory` in /en, no `preventDefault`/`wheel` left in the widget. Commit a4ce007.
**Hover-only scene life** (Roma 594: «анимация срабатывает только тогда когда курсор мыши попадает на изображение … пока мы прокручиваем картинки статические … без зависимости от позиционирования»; replaces the settle trigger): the island never adds `js`, so every scene stands in its final picture; no `.on` by scroll, settle or visibility, no --p. `live` on pointerenter/move over a scene's `.v` (not while scrolling) plays the package's micro-animations (spin, blink, press, toast, star — `HOME_SNAP_CSS`) and the lean to the pointer; pointerleave eases back; a scroll stops `live` at once and freezes the lean until it settles, then a hovered picture wakes, the others ease back. Snap stays. Check build exit 0, check:home OK.
**Open source in the hero** (Roma 596, the core's package): `home:import` now also reads the package's new `@@CARDS…@@` / `@@RECIPE…@@` marks (and refuses a left `@@`); the hero has the badge a.os and the third button a.cta.gh.ico, both to https://github.com/Fractera/web4-node-starter-kit (public, MIT; never this element's private repository), target _blank rel noopener; words.json home.open/home.code, story.end.free with the open source; the markdown twin gained the open-source line and the end scene. Check build: /en and /ru — 2 repo links in the hero, both _blank noopener, badge «Open source» / «Открытый исходный код», the end text, 0 links to the own repository, blur 54/54, snap and ?v= kept; index.md has the line. The package already carries the film's own tag (my transform is a no-op on it).
**The site names itself** (Roma 605 via the config element, A2A c6b3638a: «я на этом сайте вижу везде названия Fractera а должно быть название дизайн»; agreed: the name lives here and beats CONFIG, everything else still from CONFIG): `lib/showcase/site-name.ts` («Дизайн» on ru, «Design» elsewhere) — `configValueForLang` asks it first for name, og.siteName and seo.titleTemplate (so CONFIG's value and its i18n lose); create-content-page titles, og:site_name and isPartOf; WebSite JSON-LD with the page's name, the home's meta description and inLanguage; the home's CollectionPage; the header via a new optional `ShellData.siteName` (the footer's © keeps `brand`); /api/menu/<lang> brand. Unchanged: © Fractera, Powered by Fractera, Organization, page texts, brand() (it fills %SITE% in texts). Check build + a local serve of it: /ru, /en, ru and en impeccable-skill — title «… | Дизайн/Design», og:site_name, WebSite name and inLanguage, header; Organization and footer as before.
**Next action:** none asked. Postponed by Roma («later», card b1523f9c): 3-9 SEO audit, Dithered's own skill page, then 3-10.
**Queue:** empty.

## Before 3-12
**Active step:** 3 reopened. **3-11 done** 2026-12-12 — the core's approved home built (details and evidence in
`steps-new/3-skill-catalog.md`, 3-11); committed and pushed (hash in the reply to the core); the core deploys and runs its browser test.
**The move to design.fractera.ai is live** (checked 2026-12-12 16:04 UTC by curl, Telegram 111 «Работаем»): home, `/en/impeccable-skill`,
`index.json`, `llms.txt`, `robots.txt`, the sitemap — 200 and 0 references to designs.fractera.ai; canonical, og:url, og:image on the new
host; designs.fractera.ai silent as agreed. No build was needed (hosts come from the node). CLAUDE.md §11 «Face» updated.
**3-9 and Dithered postponed** (Roma, card b1523f9c «later»; Telegram 115: «нам сейчас не до аудита у нас проект слишком тяжелый с точки зрения ресурсов и мы будем его оптимизировать») — the core's main agent sends the optimization task; Roma 16:00: «согласуй с строителем ядра что делает он что делаешь ты».
**Small fix waiting for a build:** the final phone of the home (`.dp .end .g`) 30% smaller, top fixed (Roma, Telegram photo 15:34: «уменьши его по высоте на 30% и зафиксируй верхнюю точку»), appended to `public/home/how.css`; public files are served from the build, so it goes live with the next build (rides with the optimization). The core's package copy (`from-core/home/public/how.css`) is not writable here — the core was told, so a re-import keeps it. `how.css` is cached 1 day: the link needs `?v=` in the same build.
**Merged 6f7f478** (the core's emergency fix: the home closed itself on Roma's iPhone, 1.46 GB of 3D layers; flat edges and no motion on `(max-width:68rem),(hover:none)`, an inline hotfix in parts.ts) — merge clean, my final-phone rule kept after it; the core deploys.
**Optimization a–e built and checked** (check build `.next-check`, prebuild exit 0, check:home OK; /en and /ru: 54 of 54 <img> in .dp with an inline SVG blur, 0 `data-film`, 1 <video> with 2 <source #t=1.4> and its script after it, 0 hotfix, how/home/shell.css with ?v=; home gzip 85 KB vs 75 KB live — 8 px WebP placeholders, a 12 px PNG was +56 KB). Additions in the same build: shell.css — no transition, animation or smooth scroll on `(hover:none),(max-width:68rem)` (Roma 568); the film autoplays on every screen unless calm/saveData (Roma 570-571 «Видео это очень хорошо когда само запускается»). Not seen: the look (no eyes here) — the core measures after its deploy.
**Was in build:** (the core's YES 2026-12-12 ~17:10, with two traps: keep width/height already in the HTML; open the scenes in view before `js`): `home-html.ts` (blur, film tag, hotfix strip), `lib/showcase/versioned.ts` (?v=), the island (desk-only motion after load, scenes on `.v` ≥ 0.6, film from its tag); check build into `.next-check`.
**Optimization pushed as 997cbfe** (the core deploys and measures). **Paging: the acceleration rule** (core measure of d862321: a 1.8 s momentum swipe, 60 events fading 40 → 1, moved four scenes; gaps cannot tell inertia from a new swipe): fullPage.js's rule — the last 70 |deltaY|, a move only while the wheel accelerates (mean of 10 ≥ mean of 70, the 10 together ≥ 50 px) and never within 300 ms after a move; the buffer clears after 1 s of silence. Simulated: 22×9 px burst 1 move, the swipe 1, the swipe with coalesced events 1, a notch 1, two notches 1.5 s apart 2. **Was: one gesture = one scene** (core measure of 16293ae: a Mac trackpad burst, 22 events of 9 px every 18 ms, moved two scenes in one glide; cause not reproduced here — no wheel): the wheel lock now uses the event's own timeStamp, swallows every event made while a move runs or before its end, and every event of the same gesture after it (gaps < 150 ms, momentum included); a running move is never retargeted; `scroll-behavior` is set to auto on <html> during a move (scroll-smooth would make each frame's scrollTo a glide). **Paging centered** (core measure at 1440x900: 944 px scenes in an 843 px room counted as tall, the first notch scrolled inside): a scene with overflow ≤ 20 % of the room pages directly and lands centered (top − header + overflow/2), up the same; more overflow (compare, end) scrolls inside and pages at its edges. Simulated with the measured heights at 900 and 1080: hero → hub at 1014 (900) / 963 (1080). **Paging built** (2fc24eb) (request moved to `pre-steps/handled/12-12-2026_17-20-00.md`): in the island, computer only after load — a wheel gesture past 50 px or PageDown/PageUp/Space/arrows → one 0.7 s ease-in-out-cubic scroll to the next/previous scene top under the sticky header; input swallowed while moving and until the wheel is quiet 150 ms; the scene observer is silent while moving, scenes open when the move ends (≥ 60 % seen); a scene taller than the window scrolls inside and pages at its edges; below the last scene (library, footer) the wheel is free. Check build exit 0, check:home OK. Not seen: the feel (no eyes, no wheel here) — the core checks after its deploy.
**Was:** the optimization (core task a–e): plan sent to the core (reply-core + tell-core, 2026-12-12 ~16:20 UTC) — build-time transform, parts.ts untouched; waiting for its yes, then one build.

## Before 3-11

**Active step:** 3 reopened (`steps-new/3-skill-catalog.md`). **3-7 done** — commit dee0918, deployed 2026-12-12 by `deploy:self` on
Telegram 70 «запускай в работу» (built in 99 s, «собран в .next-a без остановки службы»), pushed (`===GITHUB_PUSH_OK===`).
Evidence, curl of https://designs.fractera.ai after the deploy: the home lists the 10 previews first (impeccable … top-design, then
cline-frontend-design), the three sort buttons are in the HTML, 106 GitHub links, home transfer 36.6 KB compressed; `/en/impeccable-skill`
— `noindex, follow`, og:image `/impeccable/og.png`, the hero img (alt «The first screen of the Impeccable design preview», 1440x900),
BreadcrumbList; a sync page (`/en/cline-frontend-design-skill`) — `noindex, follow`; the sitemap — 5 URLs, 0 skill pages;
`/impeccable/desktop.png` and `og.png` — 200 without `X-Robots-Tag`, `/impeccable/` and `/index.json` keep `noindex, nofollow` (CORS `*`);
`index.json` — `skillPage` on 10 of 11 previews (open-design-dithered has no skill page). Not seen: the look and clicks of the sort and
the cards (no eyes on this node) — Roma sees them.

**3-8 done** (texts pass, 2026-12-12): ten hand pages written from each skill's README and SKILL.md, humanizer rules applied (no dashes, no
staged contrasts, no inflated words; the Fractera H2 only from the studio's facts, «free» exactly as the core states it). `meta.json`
`words: "hand"`, no `noindex`; `check:skill-pages` OK on 10, `blocks:ids`, `check:page-sequence`, `pages:refresh` OK. Live by curl: each page has
FAQPage, 7 h2, no noindex; the sitemap lists 15 URLs (5 + the 10). Not checked: a person's eye on the look (no eyes here); the
words were not checked by a second reader.

**Next action:** 3-9 SEO audit (main pass), then 3-10 the recipe skill, then 3-11 when the core answers.
**Waiting:** the core's answer to the home hand-over question (asked 2026-12-12 ~13:10 UTC, ask-core) — if it arrives in the texts
session, record it here under 3-11 and go on with the texts; 3-11 is built in the main pass.

**Cases of the 3-7 build (skill before-a-build):** plane — this server behind nginx (the only one); address — designs.fractera.ai as
it is (the rename is the core's act; `skillPage` links are relative, so they survive it); callers — a visitor's browser (the sort
island, the clickable card, the star: no eyes here, proven by the home's HTML order and the types, seen by Roma), the internet (curl:
`noindex` on a sync page, the sitemap without them, hero img, og:image, BreadcrumbList, a shot without `X-Robots-Tag`), other cores
(curl `index.json`: `skillPage` added, CORS unchanged). Proven before: prebuild exit 0, the guard's test 8 cases. Nothing else is
ready to ride (3-8 texts, 3-11 waits for the core): build now.

**The design-studio walkthrough leaves the skill pages (Telegram 92):** the home page gets it, designed whole «в главном стиле» by the
core's main agent, which also styles the catalog cards this element hands over; a skill page keeps only the skill. Before that the
core passed Roma's rejection of the first version (panel screens; Telegram 436) and a STOP until the agreed text (Telegram 443);
`from-core/how/` stays as the core left it. The first version's code (island, robots line, static page) is kept outside git in the
scratchpad (`section-held/`); it was pulled from this build. The skeleton guard no longer asks for the walkthrough on a skill page.

**Queue:** empty.

## The person's latest decisions (verbatim)

- 2026-12-12, Telegram 92: «я хочу чтобы твой руководитель, который построил весь этот проект картинок и видео доделал в том числе и все что касается дизайнер главной страницы где должны находиться твои кнопки точки поэтому пожалуйста договорись с ней так чтобы ты передал ему кнопки и он оформил всю страницу в главном стиле. Те заключаются в том что теперь мы не будем внутри внутренней страницы с навыками показыватьвкладку о том как работает системы дизайн. Все будет находиться на главной странице а внутри навыка остается только навык».
- 2026-12-12, Telegram 89: «Поехали работать, хватит спать , да?» → 3-7 ships without the studio walkthrough.
- 2026-12-12, via the core (Telegram 436 to the main bot): «Я говорил про эти экраны, телефончики должны стоять то справа то слева и последовательно на английском языке описывать процедуру работы с дизайном от начало до конца. То что ты щас прислал это законченная уродство никакого дизайна стиля оформление. Никакой последовательности понимания процесса и преимущества работы с дизайна»; then the core: STOP until the agreed text arrives (Telegram 443).

- 2026-12-12, Telegram 79: «Пришли мне сюда экран Desktop то есть секции которые прислал тебе ядро» → the 3 cropped screens sent (Telegram 80-83).
- 2026-12-12, Telegram 76: «Ещё небольшая поправка в карту сайта и в робот попадать страницы получили ревью и обновления описание. Те которые по умолчанию сейчас созданы и имеют компактные описание пока должны быть закрыты от индексации» → folded into 3-7: `meta.noindex` on every skill page without `words: "hand"`, the sitemap skips `noindex`.

- 2026-12-12, Telegram 70: «У меня щас нету доступа к пульту поэтому я подтверждаю словами запускай в работу» — the yes to the plan 3-7…3-11 and to the build of 3-7.

- 2026-12-12, Telegram 65: «Чтобы посмотреть как встроенный дизайн системы Fractera ты скорее всего должен просто отправить это задание агенту ядра? У тебя вряд ли есть доступ к дизайн системе так как находится в другом элементе? … тот самый другой кастомный элемент должен получать ссылки именно на те страницы которые уже содержат превью … об этом знает агент ядра значит он и должен синхронизировать эту работу, значит просто ты должен ему отправить это задание которое тебе дал на секцию а у тебя должен вернуть секцию и должен каким-то образом от тебя получать список готовых страниц я имею в виду из тех страниц у которых уже есть привью» → need-20261212-82bd3f sent; the list = `index.json` → `previews[].skillPage`.

- 2026-12-12, Telegram 62: «В требованиях к описанию расширяем минимум 1000 слов, минимум пять заголовков второго уровня внутри которого минимум по два заголовка третьего уровня такой каркас и скелет описания навыков, обязательное требования к использованию навыка humanize , обязательная секция вопроса ответа … как это используется в Fractera … как устроена дизайн система Fractera … если можешь закрой индексацию потому что он на всех страх наверно будет одинаковой … Добавь скриншоты в виде слайдера пять – 10 экранов как работает дизайн система … выбирайте подходящие навыки отмечаете их звёздочкой не больше пяти, создайте бриф прикрепляете референс запускайте тестирование … справа картинка слева текст ниже наоборот слева картинка справа текст … Не забудь написать что это всё бесплатно» (the studio walkthrough part: see Telegram 92 — it moves to the home page).

- 2026-12-12, Telegram 58: «Помни что мы делаем абсолютно идеальную поисковую оптимизацию … добавь вниз секцию вопросы ответ ответы пять вопросов пять ответов раскрыты … JSON Ld … хлебными крошками. Все эти страницы должны быть на 100% идеальными. Скриншот … первого экрана … найди навык поискового анализа и перепроверить … преврати это в навык чтобы в будущем страницы создавались именно такими одинаковыми».

- 2026-12-12, Telegram 47: «Отсортировать по умолчанию вверху должны быть карточки которые уже имеют привью. Добавьте кабельность самой карточки … сделать так чтобы мажор на карточку открылась».
- 2026-12-12, Telegram 50: «Добавь вверху сортировку, по количеству звёзд, которое мне нравится, и скажи можешь ли ты вернуть количество звёзд в карточке? А также ссылку на GitHub».

- 2026-12-12, Telegram 45: «design.fractera.ai - 100% безусловно что за глупый вопрос как ты вообще мог поставить на таком прямом доме» → the rename is the core's act; passed with tell-core (index.json readers named). After it: rebuild, check canonical/sitemap host, curl old and new address.

- 2026-12-12, Telegram 37: stars on the cards, kept in the browser. Build: «ok go to build» (card 06dc9365).
- 2026-12-12, Telegram 35: «скрипт нужен только один раз чтобы создать статику при сборке».
