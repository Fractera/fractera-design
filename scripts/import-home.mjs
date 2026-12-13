// npm run home:import [-- --film] — takes the core's home-page package (SERVICE_DATA_DIR/from-core/home, step 3-11) into this element:
//   - public/* of the package → public/home/ (css, js, fonts, img, og pictures; the film only with --film, it is filmed last);
//   - parts/<n>.<lang>.html → the widget's parts.ts (addresses made absolute under /home/, recipe put into the library, the grid left as
//     the {{CARDS}} mark the widget fills from catalog.json);
//   - words.json → the widget's words.json (the home's words, the story's words for the markdown twin, the short card lines).
// The package is drawn and approved by Roma (2026-12-12): nothing is redrawn here, only addresses and the cards' place change.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync, copyFileSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname
const DATA = process.env.SERVICE_DATA_DIR || join(ROOT, '..', '..', '..', 'data', 'services', 'tiho3')
const PKG = join(DATA, 'from-core', 'home')
const WIDGET = join(ROOT, 'app', '[lang]', '(publicLayer)', '_widgets', 'static', 'widget-static-showcase-home')
const OUT = join(ROOT, 'public', 'home')
const FILM = process.argv.includes('--film')

if (!existsSync(join(PKG, 'RECIPE.md'))) { console.error(`no package at ${PKG}`); process.exit(1) }
mkdirSync(OUT, { recursive: true })
for (const name of readdirSync(join(PKG, 'public'))) {
  if (name === 'film') continue
  if (/^og-home-/.test(name)) { copyFileSync(join(PKG, 'public', name), join(ROOT, 'public', name)); continue }
  cpSync(join(PKG, 'public', name), join(OUT, name), { recursive: true })
}
if (FILM) cpSync(join(PKG, 'public', 'film'), join(OUT, 'film'), { recursive: true })
// The package's pageCss() rules are written for ITS card count: it leaves home.css here, and the widget writes the rules for its own
// count (pages.ts, step 3-16). The rules run from its comment to the @supports line that ends it.
{
  const css = readFileSync(join(OUT, 'home.css'), 'utf8')
  const from = css.indexOf('/* pages of ')
  const end = css.indexOf('@supports not selector(:has(a)){.dp .pgr{display:none}}', from)
  if (from < 0 || end < 0) throw new Error('no pageCss rules in the package\'s home.css')
  writeFileSync(join(OUT, 'home.css'), css.slice(0, from).trimEnd() + '\n' + css.slice(end + '@supports not selector(:has(a)){.dp .pgr{display:none}}'.length).trimStart())
}

const abs = (h) => h.replace(/(=")(img|film)\//g, '$1/home/$2/')
const read = (n, l) => abs(readFileSync(join(PKG, 'parts', `${n}.${l}.html`), 'utf8').trim())
const parts = {}
for (const l of ['en', 'ru']) {
  let lib = read('3-library', l)
  // The package marks the cards' place with a whole comment (`<!-- <ul class="grid"> your 108 cards … -->`): it is replaced from `<!--`
  // to `-->`. ✗ 945ffa7 filled it from inside — the browser read all the cards and the recipe as one comment (0 cards seen).
  // Since 2026-12-12 (Roma 596 package) the marks are plain `@@CARDS: …@@` and `@@RECIPE: parts/5-recipe@@`; the old comments still pass.
  const grid = /<!--\s*<ul class="grid">[\s\S]*?-->|@@CARDS:[^@]*@@/
  if (!grid.test(lib)) throw new Error(`no grid in 3-library.${l}`)
  lib = lib.replace(grid, '<ul class="grid">{{CARDS}}</ul>')
  const recipe = /<!-- parts\/5-recipe -->|@@RECIPE: parts\/5-recipe@@/
  if (!recipe.test(lib)) throw new Error(`no recipe mark in 3-library.${l}`)
  lib = lib.replace(recipe, read('5-recipe', l))
  // Pages of 20 (Roma 745, step 3-16): the package's pager, anchors and captions are drawn for ITS 108 cards — the widget draws them from
  // this element's own count (pages.ts). Here they become marks, and the pager's words and icons are kept for the widget.
  const anchors = /(?:<i class="pga" id="sk-p\d+" aria-hidden="true"><\/i>)+/
  if (!anchors.test(lib)) throw new Error(`no page anchors in 3-library.${l}`)
  lib = lib.replace(anchors, '{{ANCHORS}}')
  const nav = lib.match(/<nav class="pgr"[\s\S]*?<\/nav>/)
  if (!nav) throw new Error(`no pager in 3-library.${l}`)
  const t = nav[0]
  const label = (t.match(/<nav class="pgr" aria-label="([^"]*)"/) || [])[1]
  const prev = (t.match(/<a class="pgp"[^>]*aria-label="([^"]*)"/) || [])[1]
  const next = (t.match(/<a class="pgn"[^>]*aria-label="([^"]*)"/) || [])[1]
  const prevIcon = (t.match(/<span class="pgp pgo"[^>]*>(<svg[\s\S]*?<\/svg>)/) || [])[1]
  const nextIcon = (t.match(/<span class="pgn pgo"[^>]*>(<svg[\s\S]*?<\/svg>)/) || [])[1]
  const first = (t.match(/<small data-k="1">([^<]*)<\/small>/) || [])[1]
  if (!label || !prev || !next || !prevIcon || !nextIcon || !first) throw new Error(`the pager of 3-library.${l} is not as expected`)
  let k = 0
  const shown = first.replace(/\d+/g, () => ['%A%', '%B%', '%N%'][k++] ?? '')
  if (k !== 3) throw new Error(`the caption «${first}» does not hold three numbers`)
  lib = lib.replace(t, '{{PAGER}}')
  if (/class="(?:mo|more)"|grid all/.test(lib)) throw new Error(`«Show all» is still in 3-library.${l}`)
  parts[l] = { hero: read('1-hero', l), story: read('2-story', l), library: lib, pager: { label, prev, next, prevIcon, nextIcon, shown } }
  for (const [k, v] of Object.entries(parts[l])) if (typeof v === 'string' && v.includes('@@')) throw new Error(`a mark is left in ${k}.${l}: ${v.slice(v.indexOf('@@'), v.indexOf('@@') + 80)}`)
  for (const [k, v] of Object.entries(parts[l])) if (typeof v === 'string' && v.includes('<!--')) throw new Error(`a comment is left in ${k}.${l}: ${v.slice(v.indexOf('<!--'), v.indexOf('<!--') + 80)}`)
}
const head = '// Generated by `npm run home:import` from the core\'s package (from-core/home, step 3-11). Do not edit by hand: import again.\n'
writeFileSync(join(WIDGET, 'parts.ts'), `${head}export type Pager = { label: string; prev: string; next: string; prevIcon: string; nextIcon: string; shown: string }\nexport const PARTS: Record<'en' | 'ru', { hero: string; story: string; library: string; pager: Pager }> = ${JSON.stringify(parts)}\n`)
copyFileSync(join(PKG, 'words.json'), join(WIDGET, 'words.json'))
console.log(`===HOME_IMPORT_OK=== parts en ${Math.round(JSON.stringify(parts.en).length / 1024)} KB, ru ${Math.round(JSON.stringify(parts.ru).length / 1024)} KB; public/home${FILM ? ' with the film' : ' (film not copied: --film)'}`)
