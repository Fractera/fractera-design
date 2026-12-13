// node scripts/check-home.mjs [--url <page>] — the showcase's home holds its cards where a browser sees them (step 3-11).
// ✗ 945ffa7: the cards were written inside the package's HTML comment — curl counted 108, a browser showed 0 and React reported #418.
// So every count is made AFTER the comments are taken out of the answer, as a browser reads it.
//   static (prebuild): parts.ts has no comment, the grid is one `<ul class="grid">{{CARDS}}</ul>`, one recipe, one «show all»;
//   --url: the live answer, comments out — li.c = the number of cards, li.c.t = the previews, one .made, one .more.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = join(import.meta.dirname, '..')
const W = join(ROOT, 'app', '[lang]', '(publicLayer)', '_widgets', 'static', 'widget-static-showcase-home')
const fails = []
const no = (m) => fails.push(m)
const count = (s, re) => (s.match(re) ?? []).length
const visible = (html) => html.replace(/<!--[\s\S]*?-->/g, '')

const src = readFileSync(join(W, 'parts.ts'), 'utf8')
const parts = JSON.parse(src.slice(src.indexOf('= ') + 2))
for (const [l, p] of Object.entries(parts)) {
  for (const [k, v] of Object.entries(p)) if (v.includes('<!--')) no(`parts.ts ${l}.${k} holds an HTML comment`)
  if (count(p.library, /<ul class="grid">\{\{CARDS\}\}<\/ul>/g) !== 1) no(`parts.ts ${l}.library: the grid is not one <ul class="grid">{{CARDS}}</ul>`)
  if (count(visible(p.library), /class="made"/g) !== 1) no(`parts.ts ${l}.library: not one recipe (.made)`)
  if (count(visible(p.library), /class="cta more"/g) !== 1) no(`parts.ts ${l}.library: not one «show all» (.more)`)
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
  if (count(html, /class="cta more"/g) !== 1) no(`${url}: ${count(html, /class="cta more"/g)} .more`)
  if (html.includes('%LIVE%')) no(`${url}: the token %LIVE% is left unfilled`)
  if (!fails.length) console.log(`  ${url}: ${c} cards, ${t} live, one recipe, one «show all» — comments taken out first`)
}

if (fails.length) { for (const f of fails) console.log(`  ✗ ${f}`); console.log(`===HOME_FAILED=== ${fails.length}`); process.exit(1) }
console.log('===HOME_OK=== the cards and the recipe stand outside any comment')
