#!/usr/bin/env node
// The spoil-and-restore control of check:skill-pages (step 3-7): a page that holds the skeleton passes, and each broken rule is refused —
// so a guard that stopped seeing a rule fails the build instead of passing everything.
import { readFileSync } from 'node:fs'
import { MIN_FAQ, MIN_H2, MIN_H3_PER_H2, ctaProblems, problemsOf } from './check-skill-pages.mjs'

const para = (n) => ({ kind: 'text-p', text: Array.from({ length: n }, (_, i) => `word${i}`).join(' ') })
function goodPage() {
  const body = [{ kind: 'text-lead', text: 'A lead sentence about the skill.' }]
  const heads = ['What it does', 'How Impeccable is used in Fractera', 'Who it is for', 'How it differs', 'Source and licence']
  for (const h of heads.slice(0, MIN_H2)) {
    body.push({ kind: 'text-h2', text: h })
    for (let k = 0; k < MIN_H3_PER_H2; k++) body.push({ kind: 'text-h3', text: `${h}, part ${k + 1}` }, para(110))
  }
  body.push({ kind: 'section-faq', title: 'Questions and answers', items: Array.from({ length: MIN_FAQ }, (_, i) => ({ q: `Question ${i}?`, a: `Answer ${i}.` })) })
  return { meta: { words: 'hand' }, words: { title: 't', description: 'd', body } }
}

const cases = [
  ['the skeleton holds', (p) => p, 0],
  ['four h2', (p) => { const i = p.words.body.findIndex((b) => b.kind === 'text-h2'); let j = i + 1; while (p.words.body[j].kind !== 'text-h2') j++; p.words.body.splice(i, j - i); return p }, 1],
  ['an h2 with one h3', (p) => { const i = p.words.body.findIndex((b) => b.kind === 'text-h3'); p.words.body[i] = para(5); return p }, 1],
  ['too few words', (p) => { p.words.body = p.words.body.map((b) => (b.kind === 'text-p' ? para(20) : b)); return p }, 1],
  ['no Fractera section', (p) => { p.words.body = p.words.body.map((b) => (b.kind === 'text-h2' && /Fractera/.test(b.text) ? { ...b, text: 'Elsewhere' } : b)); return p }, 1],
  ['four FAQ', (p) => { p.words.body.find((b) => b.kind === 'section-faq').items.pop(); return p }, 1],
  ['no FAQ', (p) => { p.words.body = p.words.body.filter((b) => b.kind !== 'section-faq'); return p }, 1],
  ['noindex on a hand page', (p) => { p.meta.noindex = true; return p }, 1],
]

let bad = 0
for (const [name, spoil, want] of cases) {
  const p = spoil(goodPage())
  const got = problemsOf(p.meta, p.words).length
  const ok = want === 0 ? got === 0 : got >= want
  if (!ok) { bad++; console.log(`  ✗ ${name}: ${got} problem(s), expected ${want === 0 ? 'none' : 'at least one'} — ${problemsOf(p.meta, p.words).join('; ')}`) }
}

// Step 3-15: the real template passes rule 7, and each part of it spoiled is refused.
const FILES = ['lib/content/create-content-page.tsx', 'components/content-page/standard-content-page.tsx', 'components/content-page/page-header.server.tsx', 'components/content-page/showcase-cta.server.tsx', 'components/content-page/showcase-add-skill.server.tsx']
const real = Object.fromEntries(FILES.map((f) => [f, readFileSync(new URL(`../${f}`, import.meta.url), 'utf8')]))
const ctaCases = [
  ['the template draws both', (s) => s, 0],
  ['no top group', (s) => ({ ...s, [FILES[0]]: s[FILES[0]].replace('<ShowcaseCtaTop', '<Nothing') }), 1],
  ['no end card', (s) => ({ ...s, [FILES[0]]: s[FILES[0]].replace('<ShowcaseCtaEnd', '<Nothing') }), 1],
  ['the card moved away from the back link', (s) => ({ ...s, [FILES[1]]: s[FILES[1]].replace('{beforeBack}', '') }), 1],
  ['the header lost its actions', (s) => ({ ...s, [FILES[2]]: s[FILES[2]].replace('{actions}', '') }), 1],
  ['no «Add your skill»', (s) => ({ ...s, [FILES[0]]: s[FILES[0]].replace('<ShowcaseAddSkill', '<Nothing') }), 1],
  ['«Add your skill» after the questions', (s) => ({ ...s, [FILES[1]]: s[FILES[1]].replace('{beforeFaq}\n              <PostBody body={bodyItems.slice(at)}', '<PostBody body={bodyItems.slice(at)}') }), 1],
  ['the code row lost min-w-0', (s) => ({ ...s, [FILES[4]]: s[FILES[4]].replace('flex min-w-0 items-stretch', 'flex items-stretch') }), 1],
  ['the code row lost its phone rule', (s) => ({ ...s, [FILES[4]]: s[FILES[4]].replace(' max-[44rem]:-ml-[46px]', '') }), 1],
  ['the steps column is 1fr again', (s) => ({ ...s, [FILES[4]]: s[FILES[4]].replace('grid-cols-[40px_minmax(0,1fr)]', 'grid-cols-[40px_1fr]') }), 1],
]
for (const [name, spoil, want] of ctaCases) {
  const got = ctaProblems(spoil(real)).length
  if (want === 0 ? got !== 0 : got < want) { bad++; console.log(`  ✗ ${name}: ${got} problem(s) — ${ctaProblems(spoil(real)).join('; ')}`) }
}
cases.push(...ctaCases)

if (bad) { console.log(`===SKILL_PAGES_TEST_FAILED=== ${bad} case(s)`); process.exit(1) }
console.log(`===SKILL_PAGES_TEST_OK=== ${cases.length} cases: the skeleton passes, every broken rule is refused`)
