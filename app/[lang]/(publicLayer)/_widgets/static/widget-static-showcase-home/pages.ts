// @local — pages of 20 under the library (step 3-16; Roma 745, 2026-12-14: pages instead of «Показать все»). The core's package
// (src/build-home.mjs: anchors, pager, pageCss) draws them for its own 108 cards; here the same markup and rules are made from THIS
// element's count, so a new card moves the pages by itself. No script: a number is a link to #sk-p<k>, its anchor above the toolbar is
// :target, and the rules show that page's cards by nth-child; without :has() every card stays and the pager hides.
import type { Pager } from './parts'

export const PER = 20

const keys = (n: number) => [...Array(Math.max(1, Math.ceil(n / PER))).keys()].map((i) => i + 1)

/** The anchors above the toolbar, one per page. */
export function anchorsHtml(n: number): string {
  return keys(n).map((k) => `<i class="pga" id="sk-p${k}" aria-hidden="true"></i>`).join('')
}

/** The pager: ← numbers →, and one caption per page («Skills 21–40 of 108»); the rules show the current page's arrows and caption. */
export function pagerHtml(n: number, p: Pager): string {
  const ks = keys(n), last = ks.length
  const prev = ks.map((k) => (k === 1
    ? `<span class="pgp pgo" data-k="1" aria-hidden="true">${p.prevIcon}</span>`
    : `<a class="pgp" data-k="${k}" href="#sk-p${k - 1}" aria-label="${p.prev}">${p.prevIcon}</a>`)).join('')
  const nums = ks.map((k) => `<a class="pgi" href="#sk-p${k}">${k}</a>`).join('')
  const next = ks.map((k) => (k === last
    ? `<span class="pgn pgo" data-k="${k}" aria-hidden="true">${p.nextIcon}</span>`
    : `<a class="pgn" data-k="${k}" href="#sk-p${k + 1}" aria-label="${p.next}">${p.nextIcon}</a>`)).join('')
  const caps = ks.map((k) => `<small data-k="${k}">${p.shown.replace('%A%', String((k - 1) * PER + 1)).replace('%B%', String(Math.min(k * PER, n))).replace('%N%', String(n))}</small>`).join('')
  return `<nav class="pgr" aria-label="${p.label}"><div class="pgrs">${prev}${nums}${next}</div>${caps}</nav>`
}

/** The rules of the pages — the package's pageCss() over this element's count. */
export function pagesCss(n: number): string {
  const ks = keys(n)
  const on = (k: number) => (k === 1 ? ['.dp .cat:not(.q):not(:has(.pga:target))', '.dp .cat:not(.q):has(#sk-p1:target)'] : [`.dp .cat:not(.q):has(#sk-p${k}:target)`])
  const r: string[] = []
  r.push(`${on(1).map((s) => `${s} .grid>.c:nth-child(n+${PER + 1})`).join(',')}{display:none}`)
  for (const k of ks.slice(1)) r.push(`${on(k)[0]} .grid>.c:not(:nth-child(n+${(k - 1) * PER + 1}):nth-child(-n+${k * PER})){display:none}`)
  for (const k of ks) {
    r.push(`${on(k).map((s) => `${s} .pgr :is(.pgp,.pgn)[data-k="${k}"]`).join(',')}{display:grid}`)
    r.push(`${on(k).map((s) => `${s} .pgr small[data-k="${k}"]`).join(',')}{display:block}`)
    r.push(`${on(k).map((s) => `${s} .pgr .pgi[href="#sk-p${k}"]`).join(',')}{color:#4a1020;background:linear-gradient(180deg,#fff6e4,#ffd9a4);box-shadow:0 12px 22px -10px rgb(20 4 34/.7),0 1.5px 0 #fff inset}`)
    r.push(`${on(k).map((s) => `html:not(.dark) ${s} .pgr .pgi[href="#sk-p${k}"]`).join(',')}{color:#fff;background:linear-gradient(180deg,#e2364c,#b3122f);box-shadow:0 12px 20px -10px rgb(179 18 47/.7)}`)
  }
  return `/* pages of ${PER}, ${ks.length} for ${n} cards — pages.ts */\n${r.join('\n')}\n@supports not selector(:has(a)){.dp .pgr{display:none}}\n`
}
