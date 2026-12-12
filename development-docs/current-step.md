# Current step

**Active step:** 3 reopened (`steps-new/3-skill-catalog.md`), substep **3-7** — cards, page frame, the skeleton guard, `skillPage`;
yes: Telegram 70 (card 48adce68 closed by his words), the build of 3-7 included.

**Next action:** prebuild → commit 3-7 → `deploy:self` on Telegram 70 «запускай в работу» → curl checks → github:self → then agree
the hand-over of the home page with the core's main agent (Telegram 92).
In this build: the catalog (previews first, sort, GitHub stars and link, the whole card clickable), the hero picture and `og.png` of the
10 previews, the shots open to search, `noindex` + out of the sitemap for every skill page without hand words (Telegram 76),
`check:skill-pages` + its test in prebuild, `index.json` → `previews[].skillPage` (10 linked). Breadcrumbs Home → skill with
BreadcrumbList were already live before 3-7.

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
