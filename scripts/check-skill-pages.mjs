#!/usr/bin/env node
// check:skill-pages — the skeleton of a hand-written skill page (step 3-7, Roma 2026-12-12, Telegram 62: «минимум 1000 слов, минимум пять
// заголовков второго уровня внутри которого минимум по два заголовка третьего уровня … обязательная секция вопроса ответа», and a
// mandatory part on how the skill is used in Fractera). Telegram 92: the page of a skill holds only the skill — the walkthrough of the
// design studio lives on the home page, so it is not asked here.
//
// A skill page whose `meta.json` says `words: "hand"` (`app/[lang]/(publicLayer)/_pages/<slug>-skill/`) must have, in `en.json`:
//   1. at least 1000 words of description — the text items (`text-lead`, `text-p`, `text-h2…h4`, `text-list`, `text-quote`); tables, code,
//      and the FAQ do not count;
//   2. at least five `text-h2`, and every `text-h2` followed by at least two `text-h3` before the next `text-h2`;
//   3. one `text-h2` about its use in Fractera (the words «used in Fractera»);
//   4. `section-faq` with at least five questions, each with its answer;
//   5. no `noindex` in `meta.json` — a hand page is the one that goes to search (Roma, Telegram 76).
// The humanizer pass is the recipe's (skill `next-design-preview`), not a thing a guard can read.
//
//   node scripts/check-skill-pages.mjs     every hand page; exit 1 with the reasons
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const PAGES = join(ROOT, 'app', '[lang]', '(publicLayer)', '_pages')

export const MIN_WORDS = 1000
export const MIN_H2 = 5
export const MIN_H3_PER_H2 = 2
export const MIN_FAQ = 5

const COUNTED = new Set(['text-lead', 'text-p', 'text-h2', 'text-h3', 'text-h4', 'text-list', 'text-quote', 'text-small'])
const wordsOf = (s) => String(s ?? '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`#>]/g, ' ').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length

/** The words of the description (what rule 1 counts). */
export function descriptionWords(body) {
  let n = 0
  for (const b of body ?? []) {
    if (!COUNTED.has(b.kind)) continue
    n += b.kind === 'text-list' ? (b.items ?? []).reduce((k, it) => k + wordsOf(it), 0) : wordsOf(b.text)
  }
  return n
}

/** Every reason a hand page breaks the skeleton; [] when it holds. */
export function problemsOf(meta, words) {
  const out = []
  const body = Array.isArray(words?.body) ? words.body : []
  const count = descriptionWords(body)
  if (count < MIN_WORDS) out.push(`${count} words of description, at least ${MIN_WORDS}`)

  const h2 = []
  for (const b of body) {
    if (b.kind === 'text-h2') h2.push({ text: String(b.text ?? ''), h3: 0 })
    else if (b.kind === 'text-h3' && h2.length) h2[h2.length - 1].h3++
  }
  if (h2.length < MIN_H2) out.push(`${h2.length} text-h2, at least ${MIN_H2}`)
  for (const h of h2) if (h.h3 < MIN_H3_PER_H2) out.push(`text-h2 «${h.text}» has ${h.h3} text-h3, at least ${MIN_H3_PER_H2}`)
  if (!h2.some((h) => /used in fractera/i.test(h.text))) out.push('no text-h2 about its use in Fractera (the words «used in Fractera»)')

  const faq = body.find((b) => b.kind === 'section-faq')
  const answered = (faq?.items ?? []).filter((f) => String(f?.q ?? '').trim() && String(f?.a ?? '').trim()).length
  if (!faq) out.push('no section-faq')
  else if (answered < MIN_FAQ) out.push(`section-faq has ${answered} answered questions, at least ${MIN_FAQ}`)

  if (meta?.noindex) out.push('meta.json carries noindex — a hand page goes to search')
  return out
}

function main() {
  const readJson = (p) => { try { return JSON.parse(readFileSync(p, 'utf8')) } catch { return null } }
  let hand = 0
  const failed = []
  for (const dir of existsSync(PAGES) ? readdirSync(PAGES, { withFileTypes: true }) : []) {
    if (!dir.isDirectory()) continue
    const meta = readJson(join(PAGES, dir.name, 'meta.json'))
    if (meta?.words !== 'hand') continue
    hand++
    const problems = problemsOf(meta, readJson(join(PAGES, dir.name, 'en.json')))
    if (problems.length) failed.push({ page: dir.name, problems })
  }
  if (failed.length) {
    console.log(`===SKILL_PAGES_FAILED=== ${failed.length} of ${hand} hand-written skill page(s) break the skeleton:`)
    for (const f of failed) for (const p of f.problems) console.log(`  ${f.page}: ${p}`)
    console.log('The skeleton: Roma 2026-12-12, Telegram 62; the recipe — skill next-design-preview.')
    process.exit(1)
  }
  console.log(`===SKILL_PAGES_OK=== ${hand} hand-written skill page(s) hold the skeleton`)
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main()
