// The preview road (step 3-13, Roma 697): what the four preview scripts share — the folders, the small file of a preview
// (`previews/<slug>.json`, outside public: the one place its facts are typed), the <img> tags of a page and the truth table of brief.md §2.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
export const PUBLIC = join(ROOT, 'public')
export const PREVIEWS = join(ROOT, 'previews')
export const BRIEF = join(ROOT, '.claude', 'skills', 'build-skills', 'skills', 'next-design-preview', 'brief.md')

/** The node's data folder of this element: the process env, else `.env.local`, else the node's default place. */
export function dataDir() {
  if (process.env.SERVICE_DATA_DIR) return process.env.SERVICE_DATA_DIR
  try {
    const m = readFileSync(join(ROOT, '.env.local'), 'utf8').match(/^SERVICE_DATA_DIR=(.*)$/m)
    if (m) return m[1].trim().replace(/^["']|["']$/g, '')
  } catch { /* no .env.local */ }
  return join(ROOT, '..', '..', '..', 'data', 'services', 'tiho3')
}

export const REQUIRED = ['id', 'slug', 'skill', 'source', 'licence', 'made', 'by', 'fingerprint', 'tone', 'line', 'views']

/** `previews/<slug>.json` read and checked: every field of A1, `tone` two colours, `line` both languages, `views` a list. */
export function readPreview(slug) {
  const file = join(PREVIEWS, `${slug}.json`)
  if (!existsSync(file)) throw new Error(`no previews/${slug}.json — the small file of the preview comes first`)
  const p = JSON.parse(readFileSync(file, 'utf8'))
  const miss = REQUIRED.filter((k) => p[k] === undefined || p[k] === null || p[k] === '')
  if (miss.length) throw new Error(`previews/${slug}.json lacks ${miss.join(', ')}`)
  if (p.slug !== slug) throw new Error(`previews/${slug}.json names the slug ${p.slug}`)
  if (!Array.isArray(p.tone) || p.tone.length !== 2 || !p.tone.every((c) => /^#[0-9a-f]{6}$/i.test(c))) throw new Error(`previews/${slug}.json: tone is not two #rrggbb colours`)
  if (!p.line?.en || !p.line?.ru) throw new Error(`previews/${slug}.json: line needs en and ru`)
  if (!Array.isArray(p.views) || !p.views.length) throw new Error(`previews/${slug}.json: views is not a list`)
  for (const k of ['hero', 'fonts', 'palette', 'visual']) if (!p.fingerprint?.[k]) throw new Error(`previews/${slug}.json: fingerprint.${k} is missing`)
  return p
}

/** Every slug that has its small file. */
export const previewSlugs = () => (existsSync(PREVIEWS) ? readdirSync(PREVIEWS).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5)).sort() : [])

/** The slug from the command line (`-- <slug>`), or the end with a usage line. */
export function slugArg(usage) {
  const slug = process.argv.slice(2).find((a) => !a.startsWith('--'))
  if (!slug || !/^[a-z0-9][a-z0-9-]*$/.test(slug)) { console.error(`usage: ${usage}`); process.exit(2) }
  return slug
}

/** The attributes of one tag, in order, each with where its value stands — read token by token, so a word inside a quoted value
 *  (the blur SVG holds `width='100%'`) is never taken for an attribute. */
export function attrs(tag) {
  const out = []
  const re = /\s([^\s=>/"']+)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s>"']+))?/g
  re.lastIndex = tag.search(/[\s>]/)
  for (let m; (m = re.exec(tag));) {
    const raw = m[2]
    out.push({ name: m[1].toLowerCase(), value: raw === undefined ? '' : raw.replace(/^["']|["']$/g, ''), start: m.index, end: m.index + m[0].length })
  }
  return out
}
export const attr = (tag, name) => attrs(tag).find((a) => a.name === name.toLowerCase())?.value
/** The tag with one attribute set: replaced where it stands, else added right after the tag's name. */
export function setAttr(tag, name, value) {
  const a = attrs(tag).find((x) => x.name === name.toLowerCase())
  if (a) return `${tag.slice(0, a.start)} ${name}="${value}"${tag.slice(a.end)}`
  const at = tag.search(/[\s>/]/)
  return `${tag.slice(0, at)} ${name}="${value}"${tag.slice(at)}`
}

/** The words a visitor reads: scripts, styles and tags out, entities of the common kind back. */
export function visibleText(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ').replace(/<style\b[\s\S]*?<\/style>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, '\n')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&rsquo;/g, '’')
}

/**
 * The false words of brief.md §2, read from the table itself (nothing typed twice): each «…» of the left cell is a phrase that must not
 * stand on a page. The hosted column (`hosted: …`) holds short cells — «Closed», «Waitlist» — false only as a whole text node, since
 * their true forms contain them («Usually closed»).
 */
export function falseWords() {
  const md = readFileSync(BRIEF, 'utf8')
  const sec = md.slice(md.indexOf('## 2.'), md.indexOf('## 3.'))
  const anywhere = [], whole = []
  for (const row of sec.split('\n').filter((l) => l.startsWith('| «') || l.startsWith('| hosted'))) {
    const left = row.split('|')[1]
    const list = [...left.matchAll(/«([^»]+)»/g)].map((m) => m[1].trim())
    ;(/^\s*hosted/.test(left) ? whole : anywhere).push(...list)
  }
  return { anywhere, whole }
}

// Roma, Telegram 817, 2026-12-14: «все кнопки в проекте должны вести на сайт корень Fractera https://fractera.ai … ни одной ссылки,
// которая ведёт на группу». Every call leads to https://fractera.ai, never to Telegram. The one exception is his own order (745):
// «Add your skill» → the link below. Any other t.me / telegram.me / telegram.dog address is refused by check:preview and check:home.
export const TELEGRAM_ALLOWED = 'https://t.me/claude_ai_agents_in_telegram?direct'
// A link to fractera.ai must say where it leads: its words never name Telegram (Roma, 2026-12-14).
export function misleadingLinks(text) {
  const out = []
  for (const m of String(text).matchAll(/<a\b[^>]*\bhref=["']https:\/\/fractera\.ai\/?["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    const words = m[1].replace(/<[^>]*>/g, '').trim()
    if (/telegram/i.test(words)) out.push(words)
  }
  return out
}

export function telegramLinks(text) {
  const found = String(text).match(/(?:https?:)?(?:\/\/)?(?:t\.me|telegram\.me|telegram\.dog)\/[^\s"'<>)\\]*/gi) ?? []
  return found.filter((l) => l !== TELEGRAM_ALLOWED)
}

