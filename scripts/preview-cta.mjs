#!/usr/bin/env node
// npm run preview:cta [-- <slug>] [-- --check] — the quiet band of the home's three buttons after the end of every preview (step 3-15; Roma 743,
// 2026-12-13: «давай обнови все страницы»; spec from-core/cta/SPEC.md, «Where», 2).
//
// The band stands AFTER the page's own end, right before </body>, between two marks, so a second run replaces it and changes nothing else:
// never fixed or sticky (a preview may have its own bottom bar — the band keeps room under its buttons for it), its styles scoped under
// `.fxcta` so the preview's design is not touched, static HTML that works without a script, no motion on a phone. Its words are the home's
// (the widget's words.json, brought by `home:import`) and the one line of the spec; the skill's name is the title of its skill page.
//   npm run preview:cta              every preview of public/index.json; writes
//   npm run preview:cta -- <slug>    one preview (the recipe next-design-preview, before preview:hand)
//   npm run preview:cta -- --check   writes nothing; exit 1 when a preview has no band or an old one (prebuild)
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..')
const PUBLIC = join(ROOT, 'public')
const PAGES = join(ROOT, 'app', '[lang]', '(publicLayer)', '_pages')
const WORDS = join(ROOT, 'app', '[lang]', '(publicLayer)', '_widgets', 'static', 'widget-static-showcase-home', 'words.json')
const SITE = 'https://design.fractera.ai'
const REPO = 'https://github.com/Fractera/web4-node-starter-kit'
export const START = '<!-- fractera-cta:start -->'
export const END = '<!-- fractera-cta:end -->'

/** The one line of the band — the spec's own words (SPEC.md, «Where», 2). */
const LINE = {
  ru: (s) => `Эту страницу по навыку ${s} нарисовал агент Claude в дизайн-студии Fractera.`,
  en: (s) => `A Claude agent drew this page with the ${s} skill in the Fractera design studio.`,
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const readJson = (p) => { try { return JSON.parse(readFileSync(p, 'utf8')) } catch { return null } }

/** The skill's name as its skill page titles it («Prototype — design skill by mattpocock» → «Prototype»); else from the catalog's skill id. */
export function skillName(entry) {
  const page = entry?.skillPage ? String(entry.skillPage).replace(/\/+$/, '').split('/').pop() : null
  const title = page ? readJson(join(PAGES, page, 'en.json'))?.title : null
  if (title) return String(title).split(/\s+[—–-]\s+/)[0].trim()
  const raw = String(entry?.skill ?? entry?.slug ?? '').replace(/\s*\(.*\)\s*/g, ' ').trim()
  return raw.split(/[-\s]+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(' ')
}

const GH = '<svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>'
const ARROW = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>'
const PALETTE = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/></svg>'

// Scoped: every rule starts with `.fxcta.fxcta` (two classes beat a preview's tag and single-class rules) and sets what a preview's body
// could pass down (font, colour, alignment, case, spacing). No transition, no transform; a hover only on a computer wider than 68rem.
const CSS = `.fxcta.fxcta{all:initial;display:block;box-sizing:border-box;width:100%;clear:both;position:relative;z-index:0;margin:0;padding:44px 24px 120px;background:radial-gradient(90% 140% at 85% 0%,rgb(209 32 58/.22),transparent 60%),radial-gradient(70% 120% at 0% 100%,rgb(124 58 237/.22),transparent 60%),#0d1526;box-shadow:inset 0 1px 0 rgb(255 255 255/.12);font:400 16px/1.6 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#cbd5e1;text-align:left;-webkit-font-smoothing:antialiased}
.fxcta.fxcta *{box-sizing:border-box;margin:0;padding:0;font:inherit;color:inherit;letter-spacing:normal;text-transform:none;text-shadow:none;transition:none;animation:none}
.fxcta.fxcta .fxcta-in{display:block;max-width:72rem;margin:0 auto}
.fxcta.fxcta .fxcta-k{display:inline-flex;align-items:center;gap:9px;font-weight:600;font-size:.9rem;color:#e2e8f0;letter-spacing:.01em}
.fxcta.fxcta .fxcta-k i{display:grid;place-items:center;width:28px;height:28px;border-radius:9px;background:rgb(168 85 247/.22);color:#e9d5ff;box-shadow:inset 0 0 0 1px rgb(192 132 252/.45);font-style:normal}
.fxcta.fxcta .fxcta-l{display:block;max-width:44rem;margin:14px 0 22px;font-size:1.0625rem;line-height:1.6;color:#cbd5e1}
.fxcta.fxcta .fxcta-g{display:flex;flex-wrap:wrap;gap:12px}
.fxcta.fxcta a.fxcta-b{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:56px;padding:0 24px;border-radius:18px;background:#d1203a;color:#fff;font-weight:640;font-size:1.0938rem;line-height:1.2;text-decoration:none;white-space:nowrap;box-shadow:0 20px 36px -14px rgb(209 32 58/.7);cursor:pointer}
.fxcta.fxcta a.fxcta-b.q{background:rgb(255 255 255/.1);box-shadow:inset 0 0 0 1.5px rgb(255 255 255/.34)}
.fxcta.fxcta a.fxcta-b.i{width:56px;padding:0}.fxcta.fxcta a.fxcta-b.i span{display:none}
.fxcta.fxcta a.fxcta-b svg{display:block;flex:none}
.fxcta.fxcta a.fxcta-b:focus-visible{outline:2px solid #fff;outline-offset:3px}
@media (hover:hover) and (min-width:68rem){.fxcta.fxcta a.fxcta-b:hover{filter:brightness(1.1)}}
@media (max-width:44rem){.fxcta.fxcta{padding:28px 20px 120px}.fxcta.fxcta .fxcta-g{flex-direction:column;gap:10px}.fxcta.fxcta a.fxcta-b,.fxcta.fxcta a.fxcta-b.i{width:100%;padding:0 24px}.fxcta.fxcta a.fxcta-b.i span{display:inline}}`

/** The band for one preview, in the preview's own language. */
export function band(entry, lang, words) {
  const l = lang === 'ru' ? 'ru' : 'en'
  const w = words[l]
  const k = w.story.open.tag
  const h = w.home
  return [
    START,
    `<style>${CSS}</style>`,
    `<aside class="fxcta" lang="${l}" data-block="q3c10" aria-label="${esc(k)}"><div class="fxcta-in" data-block="q3c11">`,
    `<div class="fxcta-k" data-block="q3c12"><i>${PALETTE}</i>${esc(k)}</div>`,
    `<p class="fxcta-l">${esc(LINE[l](skillName(entry)))}</p>`,
    `<div class="fxcta-g" data-block="q3c13">`,
    `<a class="fxcta-b" href="${SITE}/${l}#skills">${esc(h.choose)} ${ARROW}</a>`,
    `<a class="fxcta-b q" href="https://fractera.ai/${l}">${esc(h.how)}</a>`,
    `<a class="fxcta-b q i" href="${REPO}" target="_blank" rel="noopener" aria-label="${esc(h.code)}">${GH}<span>${esc(h.code)}</span></a>`,
    `</div></div></aside>`,
    END,
  ].join('\n')
}

/** The page with its band in place (an old band replaced); null when the page has no </body>. */
export function withBand(html, entry, words) {
  const lang = (html.match(/<html\b[^>]*\blang=["']([a-zA-Z-]+)/) || [])[1]?.slice(0, 2).toLowerCase() || 'en'
  const b = band(entry, lang, words)
  const s = html.indexOf(START), e = html.indexOf(END)
  if (s >= 0 && e > s) return html.slice(0, s) + b + html.slice(e + END.length)
  const at = html.lastIndexOf('</body>')
  if (at < 0) return null
  return `${html.slice(0, at)}${b}\n${html.slice(at)}`
}

function main() {
  const args = process.argv.slice(2)
  const check = args.includes('--check')
  const only = args.find((a) => !a.startsWith('--'))
  const words = readJson(WORDS)
  const index = readJson(join(PUBLIC, 'index.json'))
  if (!words || !index) { console.log('===PREVIEW_CTA_FAILED=== no words.json of the home or no public/index.json'); process.exit(1) }
  const bySlug = new Map((index.previews ?? []).map((p) => [p.slug, p]))
  const slugs = only ? [only] : [...bySlug.keys()]
  const bad = []
  let done = 0, same = 0
  for (const slug of slugs) {
    const page = join(PUBLIC, slug, 'index.html')
    if (!existsSync(page)) { bad.push(`${slug}: no public/${slug}/index.html`); continue }
    const html = readFileSync(page, 'utf8')
    const entry = bySlug.get(slug) ?? readJson(join(ROOT, 'previews', `${slug}.json`)) ?? { slug }
    const next = withBand(html, entry, words)
    if (next === null) { bad.push(`${slug}: no </body>`); continue }
    if (next === html) { same++; continue }
    if (check) { bad.push(`${slug}: ${html.includes(START) ? 'the band is old' : 'no band'} — npm run preview:cta -- ${slug}`); continue }
    writeFileSync(page, next)
    done++
  }
  if (bad.length) {
    console.log(`===PREVIEW_CTA_FAILED=== ${bad.length} of ${slugs.length}:`)
    for (const b of bad) console.log(`  ${b}`)
    console.log('The band of the three buttons: step 3-15, Roma 743; the recipe — skill next-design-preview.')
    process.exit(1)
  }
  console.log(`===PREVIEW_CTA_OK=== ${slugs.length} preview(s): ${done} written, ${same} already carry the band`)
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main()
