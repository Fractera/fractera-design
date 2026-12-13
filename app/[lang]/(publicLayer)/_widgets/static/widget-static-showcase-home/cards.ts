// @local — the cards of the showcase's home (step 3-11): this element's catalog in the look of the core's approved package (parts/card.html).
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import catalog from './catalog.json'
import index from '@/public/index.json'
import words from './words.json'

type Item = { id?: string; name: string; by: string; href: string; ready: boolean; preview?: string; note?: string; stars?: number }
type Preview = { id: string; slug: string; skill?: string; source?: string; page?: string; skillPage?: string; made?: string }
/** `made` and `place` (step 3-17): the day a card's live page was added and its place in index.json — the order «added». */
export type Card = { name: string; by: string; href: string; live: boolean; slug?: string; stars: number | null; line: string; made?: string; place?: number }
export type Lang = 'en' | 'ru'

// The panel behind each live card: the preview's own two colours (RECIPE.md, «The library»; TONE of the package's build-home.mjs).
// A new preview without its pair gets the last line's quiet pair until its colours are chosen.
const TONE: Record<string, [string, string]> = {
  impeccable: ['#12706a', '#0b3f3c'], 'design-taste-frontend': ['#e2364c', '#8d1024'], 'open-design-frontend-design': ['#3b4a12', '#141a06'],
  'ui-ux-pro-max': ['#ff8a3d', '#d94a06'], hallmark: ['#22a06b', '#0a5a39'], 'huashu-design': ['#ffcf4a', '#dd9412'],
  'brand-landingpage': ['#ffa6ea', '#b964d8'], 'bencium-innovative-ux-designer': ['#8fb9b1', '#3d6a66'], 'antislop-ui': ['#8f86ff', '#4a3fd6'],
  'top-design': ['#ffb25a', '#5a3a78'], 'open-design-dithered': ['#4f7df5', '#16205c'],
}
const QUIET: [string, string] = ['#4f5b8a', '#1b2040']

// The road of step 3-13 (Roma 697): a preview's small file `previews/<slug>.json` carries its card's two colours and short line, read
// before TONE and the package's cardLines, so a new card never waits for the core's package. The element's folder as in home-html.ts.
const ELEMENT = process.env.ELEMENT_DIR?.trim() || process.cwd()
type Own = { tone?: [string, string]; line?: { en?: string; ru?: string } }
const OWN: Record<string, Own> = (() => {
  const dir = join(ELEMENT, 'previews')
  if (!existsSync(dir)) return {}
  return Object.fromEntries(readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => [f.slice(0, -5), JSON.parse(readFileSync(join(dir, f), 'utf8')) as Own]))
})()
const toneOf = (slug: string) => OWN[slug]?.tone ?? TONE[slug]
// The live cards' own pictures (public/home/img): the package's eleven, and a new preview's once `preview:finish` put them there; a
// preview without them shows its own shots.
const pictured = (slug: string) => slug in TONE || existsSync(join(ELEMENT, 'public', 'home', 'img', `${slug}-desk.webp`))

const LINES = (words as unknown as { cardLines: Record<string, [string, string]> }).cardLines
/** The number of live pages, counted from the cards (Roma 697): the package's catLead says `%LIVE%`, the page and its twin fill it. */
export const LIVE = /%LIVE%/g
export const liveCount = (all: Card[]) => String(all.filter((c) => c.live).length)
const title = (s: string) => s.replace(/\s*\(.*\)\s*$/, '').replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

/** All cards in the «previews first» order: the catalog's order, and a preview the catalog does not list (Dithered, Roma Telegram 504)
 *  stands second — it leads to its live page until its skill page is written. */
export function cards(lang: Lang): Card[] {
  const items = (catalog as { items: Item[] }).items
  const previews = (index as { previews: Preview[] }).previews
  const line = (key: string, alt: string, fallback: string) => OWN[key]?.line?.[lang] ?? (LINES[key] ?? LINES[alt])?.[lang === 'ru' ? 1 : 0] ?? fallback
  const out: Card[] = items.map((i) => ({
    name: i.name,
    by: i.by,
    href: i.href,
    live: i.ready && !!i.preview,
    slug: i.preview,
    stars: i.stars ?? null,
    line: line(i.preview ?? '', `${i.name}|${i.by}`, i.note ?? ''),
  }))
  const listed = new Set(items.map((i) => i.preview).filter(Boolean))
  const extra: Card[] = previews
    .filter((p) => p.page && !listed.has(p.slug))
    .map((p) => ({
      name: title(p.skill ?? p.slug),
      by: p.source ?? '',
      href: p.page!,
      live: true,
      slug: p.slug,
      stars: items.find((i) => i.by === p.source && i.stars != null)?.stars ?? null,
      line: line(p.slug, '', ''),
    }))
  out.splice(Math.min(1, out.length), 0, ...extra)
  // The order «added», oldest first (step 3-17; Roma 758, 760; spec from-core/cta/SPEC-3.md): the cards with a live page by the day
  // their page was added (`made` of index.json), within a day by their place there; the cards without a page after them, in the order
  // they had. The HTML is this order; the island flips the live ones for «newest first».
  const place = new Map(previews.map((p, i) => [p.slug, i]))
  for (const c of out) if (c.live && c.slug && place.has(c.slug)) { c.place = place.get(c.slug); c.made = previews[c.place!].made ?? '' }
  const key = (c: Card) => [c.made ?? '9999', c.place ?? Number.MAX_SAFE_INTEGER] as const
  const live = out.filter((c) => c.live).sort((a, z) => { const [am, ap] = key(a), [zm, zp] = key(z); return am < zm ? -1 : am > zm ? 1 : ap - zp })
  return [...live, ...out.filter((c) => !c.live)]
}

const STAR = (s: number) => `<svg class="sr on" viewBox="0 0 24 24" width="${s}" height="${s}" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>`
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const num = (n: number, lang: Lang) =>
  n >= 1000 ? (lang === 'ru' ? `${(Math.round(n / 100) / 10).toString().replace('.', ',')} тыс.` : `${Math.round(n / 100) / 10}K`) : String(n)

/** One card, as parts/card.html draws it. */
export function cardHtml(c: Card, i: number, lang: Lang): string {
  const w = (words as unknown as Record<Lang, { home: { live: string; soon: string; star: string } }>)[lang].home
  const t = c.live && c.slug ? toneOf(c.slug) ?? QUIET : null
  const own = c.slug && pictured(c.slug)
  const pic = t && c.slug
    ? `<div class="pic" aria-hidden="true"><img class="wd2" src="${own ? `/home/img/${c.slug}-desk.webp` : `/${c.slug}/desktop.png`}" alt="" loading="lazy" decoding="async"><span class="mph"><img src="${own ? `/home/img/${c.slug}-phone.webp` : `/${c.slug}/phone.png`}" alt="" loading="lazy" decoding="async"></span></div>`
    : ''
  const meta = c.stars === null ? '<span>GitHub</span>' : `<span>${STAR(15)}${num(c.stars, lang)}</span>`
  return `<li class="c${t ? ' t' : ''}${c.name.length > 23 ? ' two' : ''}" data-i="${i}"${c.live ? ` data-made="${c.made ?? ''}" data-add="${c.place ?? -1}"` : ''} data-gh="${c.stars ?? -1}" data-id="${esc(c.href)}"${t ? ` style="--k:${t[0]};--q:${t[1]}"` : ''}>${pic}<div class="tx"><h3><a href="${esc(c.href)}">${esc(c.name)}</a></h3><p class="by">${esc(c.by)}</p><p class="ln">${esc(c.line)}</p><p class="mt">${meta}<b class="${t ? 'lv' : 'sn'}">${t ? w.live : w.soon}</b></p></div><button class="my" type="button" aria-pressed="false" aria-label="${esc(`${w.star}: ${c.name}`)}">${STAR(19)}</button></li>`
}
