#!/usr/bin/env node
// npm run preview:finish -- <slug> — the page the core passed becomes a live preview (step 3-13 A5):
//   1. from `SERVICE_DATA_DIR/from-core/<slug>/`: desktop.png and phone.png → public/<slug>/; cover/desk.webp and cover/phone.webp →
//      public/home/img/<slug>-desk.webp and -phone.webp (no cover from the core — made here from the shots, 760×475 and 360×760, said so);
//   2. the entry of public/index.json written from previews/<slug>.json (its skillPage kept);
//   3. skills:sync (the catalog's live card, skillPage), check:preview, check:skill-pages, check:home;
//   4. the six lines of «Finished means all six» (skill next-design-preview), each yes or no.
// Run twice — the same result.
import { existsSync, readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import sharp from 'sharp'
import { ROOT, PUBLIC, dataDir, readPreview, slugArg } from './preview-lib.mjs'

const slug = slugArg('npm run preview:finish -- <slug>')
const p = readPreview(slug)
const FROM = join(dataDir(), 'from-core', slug)
const DIR = join(PUBLIC, slug)
const IMG = join(PUBLIC, 'home', 'img')
const said = []

// 1. The shots and the cover.
const shots = ['desktop.png', 'phone.png']
const missing = shots.filter((f) => !existsSync(join(FROM, f)))
if (missing.length) { console.error(`===PREVIEW_NOT_FINISHED=== ${slug}: the core has not passed it yet — no ${missing.join(', ')} in ${FROM}`); process.exit(1) }
for (const f of shots) copyFileSync(join(FROM, f), join(DIR, f))
mkdirSync(IMG, { recursive: true })
for (const [from, to, shot, w, h] of [['desk.webp', 'desk', 'desktop.png', 760, 475], ['phone.webp', 'phone', 'phone.png', 360, 760]]) {
  const src = join(FROM, 'cover', from), out = join(IMG, `${slug}-${to}.webp`)
  if (existsSync(src)) copyFileSync(src, out)
  else { writeFileSync(out, await sharp(join(DIR, shot)).resize(w, h, { fit: 'cover', position: 'top' }).webp({ quality: 80 }).toBuffer()); said.push(`cover/${from} not from the core: made from ${shot}`) }
}

// 2. The entry — the only link «skill → preview» the studios read.
const indexPath = join(PUBLIC, 'index.json')
const index = JSON.parse(readFileSync(indexPath, 'utf8'))
const at = index.previews.findIndex((e) => e.id === p.id || e.slug === slug)
const entry = {
  id: p.id, slug, skill: p.skill, source: p.source, licence: p.licence, page: `/${slug}/`,
  shots: { desktop: `/${slug}/desktop.png`, phone: `/${slug}/phone.png` },
  made: p.made, by: p.by, fingerprint: p.fingerprint,
  ...(at >= 0 && index.previews[at].skillPage ? { skillPage: index.previews[at].skillPage } : {}),
}
if (at >= 0) index.previews[at] = { ...index.previews[at], ...entry }; else index.previews.push(entry)
writeFileSync(indexPath, JSON.stringify(index, null, 2) + '\n')

// 2a. The skill page's title has the form of every skill page: «<Name> — design skill by <owner>». The band takes the name before « — »;
// a colon (or any other form) makes the band say «the Canvas Design: design skill by anthropics skill» (step 3-19, the core's look).
const titleOk = () => {
  const sp = JSON.parse(readFileSync(indexPath, 'utf8')).previews.find((e) => e.id === p.id)?.skillPage
  if (!sp) return true
  const f = join(ROOT, 'app', '[lang]', '(publicLayer)', '_pages', sp.replace(/\/+$/, '').split('/').pop(), 'en.json')
  const title = existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')).title : null
  if (title == null || title.includes(' — design skill by ')) return true
  console.error(`===PREVIEW_NOT_FINISHED=== ${slug}: the title of ${sp} is «${title}» — it must read «<Name> — design skill by <owner>» (the band takes the name before « — »)`)
  return false
}
if (!titleOk()) process.exit(1)

// 3. The sync and the guards.
const run = (script, ...args) => {
  const r = spawnSync(process.execPath, [join(ROOT, 'scripts', script), ...args], { cwd: ROOT, encoding: 'utf8' })
  const out = `${r.stdout}${r.stderr}`.trim().split('\n')
  console.log(`  ${script}${args.length ? ' ' + args.join(' ') : ''}: ${r.status === 0 ? 'ok' : `FAILED (${r.status})`} — ${out.at(-1)}`)
  if (r.status !== 0) for (const l of out.slice(-12, -1)) console.log(`      ${l}`)
  return r.status === 0
}
const synced = run('skills-sync.mjs')
if (!titleOk()) process.exit(1)
// Step 3-15: the band of the three buttons, again — now the skill page exists, the band names the skill by its title.
const band = run('preview-cta.mjs', slug)
const guard = run('check-preview.mjs', slug)
const pages = run('check-skill-pages.mjs')
const home = run('check-home.mjs')

// 4. Finished means all six.
const live = JSON.parse(readFileSync(indexPath, 'utf8')).previews.find((e) => e.id === p.id)
const pageDir = live?.skillPage ? join(ROOT, 'app', '[lang]', '(publicLayer)', '_pages', live.skillPage.replace(/^\/en\//, '')) : null
const meta = pageDir && existsSync(join(pageDir, 'meta.json')) ? JSON.parse(readFileSync(join(pageDir, 'meta.json'), 'utf8')) : null
const catalog = JSON.parse(readFileSync(join(ROOT, 'app', '[lang]', '(publicLayer)', '_widgets', 'static', 'widget-static-showcase-home', 'catalog.json'), 'utf8')).items
const card = catalog.find((i) => i.id === p.id)
const six = [
  ['the page with its CREDITS.md, passed by the core', existsSync(join(DIR, 'index.html')) && existsSync(join(DIR, 'CREDITS.md')) && guard],
  ['the shots desktop.png and phone.png', shots.every((f) => existsSync(join(DIR, f)))],
  ['the entry in public/index.json, with skillPage', Boolean(live?.skillPage) && synced],
  ['the cover on the home page', ['desk', 'phone'].every((k) => existsSync(join(IMG, `${slug}-${k}.webp`))) && (card ? card.ready && card.preview === slug : true) && home],
  ['the description, through humanizer, check:skill-pages green', meta?.words === 'hand' && !meta.noindex && pages],
  ['the sources SOURCES.md', existsSync(join(DIR, 'SOURCES.md'))],
]
for (const s of said) console.log(`  note: ${s}`)
for (const [what, ok] of six) console.log(`  ${ok ? 'yes' : 'no '}  ${what}`)
const done = six.every(([, ok]) => ok)
console.log(`${done ? '===PREVIEW_FINISHED===' : '===PREVIEW_NOT_FINISHED==='} ${slug}: ${six.filter(([, ok]) => ok).length} of 6${done ? '' : ' — the «no» lines are what is left'}`)
process.exit(done ? 0 : 1)
