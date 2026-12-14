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
// Step 3-15 (Roma 743, 2026-12-13: «давай обнови все страницы»; from-core/cta/SPEC.md): EVERY skill page — hand-written or synced — carries
// the home's three buttons under its author line and the end card before its back link. The template draws both for a page whose
// `meta.json` has `sourceCode`, so the guard refuses (6) a `*-skill` page without `sourceCode` and (7) a template that lost either part:
// `ctaProblems()` reads the three files that draw them. Step 3-16 (Roma 752): (8) «Add your skill» right before the questions and answers.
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

const CTA_WIRES = [
  ['lib/content/create-content-page.tsx', /headerActions=\{meta\.sourceCode \? <ShowcaseCtaTop\b/, 'the template does not give a skill page the top group (headerActions → ShowcaseCtaTop)'],
  ['lib/content/create-content-page.tsx', /beforeBack=\{meta\.sourceCode \? <ShowcaseCtaEnd\b/, 'the template does not give a skill page the end card (beforeBack → ShowcaseCtaEnd)'],
  ['components/content-page/standard-content-page.tsx', /actions=\{headerActions\}/, 'the page does not pass headerActions into its header'],
  ['components/content-page/standard-content-page.tsx', /\{beforeBack\}\s*\{backHref && <BackLink/, 'the end card does not stand right before the back link'],
  ['components/content-page/page-header.server.tsx', /\{actions\}\s*<\/header>/, 'the header does not draw its actions above its divider'],
  ['components/content-page/showcase-cta.server.tsx', /export function ShowcaseCtaTop[\s\S]*export function ShowcaseCtaEnd/, 'no ShowcaseCtaTop / ShowcaseCtaEnd'],
  // Rule 8 (step 3-16; Roma 752): «Add your skill» right before the questions and answers.
  ['lib/content/create-content-page.tsx', /beforeFaq=\{meta\.sourceCode \? <ShowcaseAddSkill\b/, 'the template does not give a skill page «Add your skill» (beforeFaq → ShowcaseAddSkill)'],
  ['components/content-page/standard-content-page.tsx', /findIndex\(b => b\.kind === 'section-faq'\)[\s\S]*\{beforeFaq\}\s*<PostBody body=\{bodyItems\.slice\(at\)\}/, '«Add your skill» does not stand right before the questions'],
  ['components/content-page/showcase-add-skill.server.tsx', /export function ShowcaseAddSkill/, 'no ShowcaseAddSkill'],
  // Rule 9 (2026-12-14, the core's measure of cf71e68: «Add your skill» ended at 438 px on a 320–430 px phone): the code row keeps min-width 0 and
  // starts under the step's number across the whole step on a phone (-46 px = number 34 + gap 12); the columns are minmax(0, …).
  ['components/content-page/showcase-add-skill.server.tsx', /data-block="q3c27"/, 'no code row (q3c27)'],
  ['components/content-page/showcase-add-skill.server.tsx', /className="[^"]*\bmin-w-0\b[^"]*\bmax-\[44rem\]:-ml-\[46px\][^"]*" data-block="q3c27"/, 'the code row lost min-w-0 or its phone rule (max-[44rem]:-ml-[46px])'],
  ['components/content-page/showcase-add-skill.server.tsx', /grid-cols-\[minmax\(0,1fr\)_minmax\(0,1\.05fr\)\][\s\S]*grid-cols-\[40px_minmax\(0,1fr\)\]/, 'the section\'s grid columns are not minmax(0, …)'],
]

/** Rule 7 over the given sources ({ path: text }); [] when the template still draws the group and the card. */
export function ctaProblems(sources) {
  return CTA_WIRES.filter(([file, re]) => !re.test(sources[file] ?? '')).map(([file, , why]) => `${file}: ${why}`)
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
  // Rules 6 and 7 (step 3-15): the three buttons on every skill page.
  let skill = 0
  for (const dir of existsSync(PAGES) ? readdirSync(PAGES, { withFileTypes: true }) : []) {
    if (!dir.isDirectory() || !dir.name.endsWith('-skill')) continue
    skill++
    if (!readJson(join(PAGES, dir.name, 'meta.json'))?.sourceCode) failed.push({ page: dir.name, problems: ['meta.json has no sourceCode — the page gets neither the three buttons nor the end card'] })
  }
  const sources = Object.fromEntries(CTA_WIRES.map(([f]) => [f, existsSync(join(ROOT, f)) ? readFileSync(join(ROOT, f), 'utf8') : '']))
  const wires = ctaProblems(sources)
  if (wires.length) failed.push({ page: '(template)', problems: wires })

  if (failed.length) {
    console.log(`===SKILL_PAGES_FAILED=== ${failed.length} problem place(s) among ${hand} hand-written and ${skill} skill page(s):`)
    for (const f of failed) for (const p of f.problems) console.log(`  ${f.page}: ${p}`)
    console.log('The skeleton: Roma 2026-12-12, Telegram 62; the recipe — skill next-design-preview.')
    process.exit(1)
  }
  console.log(`===SKILL_PAGES_OK=== ${hand} hand-written skill page(s) hold the skeleton; ${skill} skill page(s) carry the three buttons, the end card and «Add your skill»`)
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main()
