// node scripts/check-home.mjs [--url <page>] — the showcase's home holds its cards where a browser sees them (step 3-11).
// ✗ 945ffa7: the cards were written inside the package's HTML comment — curl counted 108, a browser showed 0 and React reported #418.
// So every count is made AFTER the comments are taken out of the answer, as a browser reads it.
//   static (prebuild): parts.ts has no comment, the grid is one `<ul class="grid">{{CARDS}}</ul>`, one recipe, one {{ANCHORS}} and one
//   {{PAGER}} (pages of 20, step 3-16), one search field, one «Add your skill», no «show all», the flipping sort button (3-17), the hero's two cards div.pv (spoiled once on every run);
//   --url: the live answer, comments out — li.c = the number of cards, li.c.t = the previews, one .made, one nav.pgr with ceil(cards/20)
//   page anchors and numbers, one search field, one .skadd, no .more.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { telegramLinks } from './preview-lib.mjs'

const ROOT = join(import.meta.dirname, '..')
const W = join(ROOT, 'app', '[lang]', '(publicLayer)', '_widgets', 'static', 'widget-static-showcase-home')
const fails = []
const no = (m) => fails.push(m)
const count = (s, re) => (s.match(re) ?? []).length
const visible = (html) => html.replace(/<!--[\s\S]*?-->/g, '')

const src = readFileSync(join(W, 'parts.ts'), 'utf8')
const decl = src.indexOf('export const PARTS')
const parts = JSON.parse(src.slice(src.indexOf('= ', decl) + 2))
// The hero's two design cards are framed by .pv (2026-12-14: a rename of the pager's classes turned them into .pgp — unframed, full size,
// over «Choose a skill» on a phone). The rule spoils itself first: a hero with .pgp instead of .pv must be refused, or the guard is blind.
const heroProblem = (hero) => (count(hero, /<div class="pv"/g) !== 2 || /class="pgp"/.test(hero) ? 'the two design cards are not div.pv (and no .pgp in the hero)' : '')
for (const [l, p] of Object.entries(parts)) if (!heroProblem(p.hero.replace(/class="pv"/g, 'class="pgp"'))) no(`check-home itself: a spoiled hero ${l} (.pv → .pgp) passed`)
// No call of the home leads to Telegram but the one «Add your skill» (Roma 745); every other button leads to https://fractera.ai (Roma 817,
// 2026-12-14). The rule spoils itself on every run: a group link must be refused, the allowed one must pass.
if (!telegramLinks('<a href="https://t.me/hello_agentic_world">').length) no('check-home itself: a spoiled group link passed')
if (telegramLinks('<a href="https://t.me/claude_ai_agents_in_telegram?direct">').length) no('check-home itself: the allowed «Add your skill» link was refused')
for (const f of ['parts.ts', 'words.json', 'markdown.ts', 'home-html.ts', 'pages.ts', 'cards.ts', 'index.tsx']) {
  for (const t of telegramLinks(readFileSync(join(W, f), 'utf8'))) no(`${f}: a Telegram link ${t} (every call leads to https://fractera.ai)`)
}
for (const [l, p] of Object.entries(parts)) {
  if (heroProblem(p.hero)) no(`parts.ts ${l}.hero: ${heroProblem(p.hero)}`)
  for (const [k, v] of Object.entries(p)) if (typeof v === 'string' && v.includes('<!--')) no(`parts.ts ${l}.${k} holds an HTML comment`)
  if (count(p.library, /<ul class="grid">\{\{CARDS\}\}<\/ul>/g) !== 1) no(`parts.ts ${l}.library: the grid is not one <ul class="grid">{{CARDS}}</ul>`)
  if (count(visible(p.library), /class="made"/g) !== 1) no(`parts.ts ${l}.library: not one recipe (.made)`)
  if (count(visible(p.library), /class="cta more"/g) !== 0) no(`parts.ts ${l}.library: «show all» (.more) is back — pages of 20 replace it`)
  if (count(p.library, /\{\{ANCHORS\}\}/g) !== 1 || count(p.library, /\{\{PAGER\}\}/g) !== 1) no(`parts.ts ${l}.library: not one {{ANCHORS}} and one {{PAGER}}`)
  if (count(p.library, /<label class="srch">/g) !== 1) no(`parts.ts ${l}.library: not one search field`)
  if (count(p.library, /class="skadd" id="add-skill"/g) !== 1) no(`parts.ts ${l}.library: not one «Add your skill»`)
  if (!p.pager || !/%A%.*%B%.*%N%/.test(p.pager.shown ?? '')) no(`parts.ts ${l}.pager: no caption with %A%, %B%, %N%`)
  // 3-17: the flipping first sort button the island and index.tsx expect — `data-sort="added"` with the full and the short words.
  if (count(p.library, /data-sort="added"><span class="sfull">[^<]+<\/span><span class="sshort">[^<]+<\/span><\/button>/g) !== 1) no(`parts.ts ${l}.library: not one sort button data-sort="added" with span.sfull and span.sshort, no icon`)
}

const at = process.argv.indexOf('--url')
if (at > 0) {
  const url = process.argv[at + 1]
  const catalog = JSON.parse(readFileSync(join(W, 'catalog.json'), 'utf8')).items
  const previews = JSON.parse(readFileSync(join(ROOT, 'public', 'index.json'), 'utf8')).previews.filter((p) => p.page)
  const listed = new Set(catalog.map((i) => i.preview).filter(Boolean))
  const cards = catalog.length + previews.filter((p) => !listed.has(p.slug)).length
  const html = visible(await (await fetch(url)).text())
  const c = count(html, /<li class="c[ "]/g), t = count(html, /<li class="c t[ "]/g)
  if (c !== cards) no(`${url}: ${c} li.c seen, ${cards} expected`)
  if (t !== previews.length) no(`${url}: ${t} li.c.t seen, ${previews.length} expected`)
  if (count(html, /class="made"/g) !== 1) no(`${url}: ${count(html, /class="made"/g)} .made`)
  if (count(html, /class="cta more"/g) !== 0) no(`${url}: ${count(html, /class="cta more"/g)} .more — pages of 20 replace it`)
  const pages = Math.ceil(cards / 20)
  if (count(html, /<i class="pga" id="sk-p\d+"/g) !== pages) no(`${url}: ${count(html, /<i class="pga"/g)} page anchors, ${pages} expected`)
  if (count(html, /<a class="pgi" href="#sk-p\d+"/g) !== pages) no(`${url}: ${count(html, /<a class="pgi"/g)} page numbers, ${pages} expected`)
  if (count(html, /<nav class="pgr"/g) !== 1) no(`${url}: not one pager`)
  if (count(html, /<label class="srch">/g) !== 1) no(`${url}: not one search field`)
  if (count(html, /class="skadd" id="add-skill"/g) !== 1) no(`${url}: not one «Add your skill»`)
  if (html.includes('%LIVE%')) no(`${url}: the token %LIVE% is left unfilled`)
  if (!fails.length) console.log(`  ${url}: ${c} cards, ${t} live, one recipe, pages, search and «Add your skill» — comments taken out first`)
}

if (fails.length) { for (const f of fails) console.log(`  ✗ ${f}`); console.log(`===HOME_FAILED=== ${fails.length}`); process.exit(1) }
console.log('===HOME_OK=== the cards and the recipe stand outside any comment')
