#!/usr/bin/env node
// npm run check:preview -- <slug> — the static guard of a preview page (brief.md §4-5, step 3-13 A3): the mistakes are found here, before
// the core opens the page. Without a slug (prebuild) it judges every preview that has its small file in `previews/`; the eleven older
// pages have none and are not judged.
//   - `noindex, nofollow`, no canonical;
//   - no address from «/» and no outside host in any `src`, in the `href` of <link>, in `url()` (ordinary <a> links are free);
//   - the two real links (install, code);
//   - `lang` on <html>, a <title>, one <h1> per view (`views` of the small file);
//   - the phone query `(max-width:68rem),(hover:none)` and `prefers-reduced-motion`;
//   - every <img> with width, height and its inline blur;
//   - CREDITS.md and SOURCES.md beside the page;
//   - none of the false words of brief.md §2 in the visible text;
//   - no t.me / telegram.me link at all (Roma 817: every call leads to https://fractera.ai);
//   - index.html under 350 KB;
//   - the band of the home's three buttons after the page's end (step 3-15, `npm run preview:cta -- <slug>`).
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { PUBLIC, attr, falseWords, misleadingLinks, previewSlugs, readPreview, telegramLinks, visibleText } from './preview-lib.mjs'

const LINKS = ['https://fractera.ai', 'https://github.com/Fractera/web4-node-starter-kit']
const MAX = 350 * 1024

export function judge(slug) {
  const no = []
  let p
  try { p = readPreview(slug) } catch (e) { return [e.message] }
  const dir = join(PUBLIC, slug)
  const page = join(dir, 'index.html')
  if (!existsSync(page)) return [`no public/${slug}/index.html`]
  const html = readFileSync(page, 'utf8')
  const bad = (where, v) => /^\/(?!\/)/.test(v) || /^(https?:)?\/\//i.test(v)

  if (!/<meta\s+name=["']robots["']\s+content=["']noindex,\s*nofollow["']/i.test(html)) no.push('no <meta name="robots" content="noindex, nofollow">')
  if (/rel=["']canonical["']/i.test(html)) no.push('a canonical stands on the page')

  for (const m of html.matchAll(/<(\w+)\b[^>]*>/g)) {
    const tag = m[0], name = m[1].toLowerCase()
    const src = attr(tag, 'src')
    if (src && bad('src', src)) no.push(`<${name} src="${src}"> leaves the folder (from «/» or another host)`)
    const poster = attr(tag, 'poster')
    if (poster && bad('poster', poster)) no.push(`<${name} poster="${poster}"> leaves the folder`)
    if (name === 'link') { const href = attr(tag, 'href'); if (href && bad('href', href)) no.push(`<link href="${href}"> leaves the folder`) }
    const srcset = attr(tag, 'srcset')
    if (srcset) for (const s of srcset.split(',').map((x) => x.trim().split(/\s+/)[0])) if (bad('srcset', s)) no.push(`srcset «${s}» leaves the folder`)
  }
  for (const m of html.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g)) {
    const v = m[2].replace(/&quot;/g, '')
    if (!v.startsWith('data:') && !v.startsWith('#') && bad('url', v)) no.push(`url(${v.slice(0, 60)}) leaves the folder`)
  }
  for (const l of LINKS) if (!html.includes(`href="${l}"`)) no.push(`the real link ${l} is missing`)
  // Every call leads to https://fractera.ai, never to Telegram (Roma, Telegram 817, 2026-12-14); the one allowed address is his order 745.
  for (const l of telegramLinks(html)) no.push(`a Telegram link stands on the page: ${l} (every call leads to https://fractera.ai)`)
  for (const w of misleadingLinks(html)) no.push(`a link to fractera.ai says «${w}»: its words must not name Telegram`)

  if (!/<html\b[^>]*\slang=["'][a-z-]+["']/i.test(html)) no.push('<html> has no lang')
  if (!/<title>[^<]{3,}<\/title>/i.test(html)) no.push('no <title>')
  const h1 = (html.match(/<h1\b/gi) ?? []).length
  if (h1 !== p.views.length) no.push(`${h1} <h1> for ${p.views.length} view(s): one per view`)

  const css = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n').replace(/\s+/g, '')
  if (!css.includes('(max-width:68rem),(hover:none)')) no.push('no phone query @media (max-width:68rem),(hover:none)')
  if (!css.includes('prefers-reduced-motion')) no.push('no prefers-reduced-motion')

  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = m[0], src = attr(tag, 'src') ?? '(no src)'
    if (!attr(tag, 'width') || !attr(tag, 'height')) no.push(`<img src="${src}"> has no width and height (npm run preview:optimize)`)
    if (!(attr(tag, 'style') ?? '').includes('data:image/svg+xml')) no.push(`<img src="${src}"> has no inline blur (npm run preview:optimize)`)
  }

  for (const f of ['CREDITS.md', 'SOURCES.md']) if (!existsSync(join(dir, f))) no.push(`no public/${slug}/${f}`)

  const text = visibleText(html)
  const { anywhere, whole } = falseWords()
  const flat = text.replace(/\s+/g, ' ').toLowerCase()
  for (const w of anywhere) if (flat.includes(w.toLowerCase())) no.push(`false words of brief.md §2 on the page: «${w}»`)
  const nodes = new Set(text.split('\n').map((t) => t.trim().toLowerCase()).filter(Boolean))
  for (const w of whole) if (nodes.has(w.toLowerCase())) no.push(`false words of brief.md §2 (the hosted column) on the page: «${w}»`)

  const size = statSync(page).size
  if (size >= MAX) no.push(`index.html is ${Math.round(size / 1024)} KB, the limit is 350 KB`)
  if (!html.includes('<!-- fractera-cta:start -->')) no.push(`no band of the three buttons after the page's end — npm run preview:cta -- ${slug}`)
  return no
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const one = process.argv.slice(2).find((a) => !a.startsWith('--'))
  const slugs = one ? [one] : previewSlugs()
  let fails = 0
  for (const s of slugs) {
    const no = judge(s)
    fails += no.length
    if (no.length) { console.log(`  ✗ ${s}`); for (const n of no) console.log(`    - ${n}`) }
    else console.log(`  ✓ ${s}`)
  }
  // The older pages and the boards have no previews/<slug>.json, but the rule is for every page of public/ (Roma 817): scan them all.
  if (!one) for (const d of readdirSync(PUBLIC, { withFileTypes: true })) {
    if (!d.isDirectory()) continue
    for (const f of [join(PUBLIC, d.name, 'index.html'), join(PUBLIC, d.name, 'five-styles', 'index.html')]) {
      if (!existsSync(f)) continue
      for (const w of misleadingLinks(readFileSync(f, 'utf8'))) { fails++; console.log(`  ✗ public/${d.name}: a link to fractera.ai says «${w}» (its words must not name Telegram)`) }
      for (const l of telegramLinks(readFileSync(f, 'utf8'))) { fails++; console.log(`  ✗ public/${d.name}: a Telegram link ${l} (every call leads to https://fractera.ai)`) }
    }
  }
  if (fails) { console.log(`===PREVIEW_FAILED=== ${fails} defect(s)`); process.exit(1) }
  console.log(`===PREVIEW_OK=== ${slugs.length} preview(s) with a small file pass brief.md §4-5${slugs.length ? '' : ' (none yet)'}`)
}
