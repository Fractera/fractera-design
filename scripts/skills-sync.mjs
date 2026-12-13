#!/usr/bin/env node
// THE DESIGN-SKILL CATALOG, FROM THE CORE'S DOOR (step 3, Roma 2026-12-12, Telegram 24).
//
// The list is the one the «Превью» studio of the Telegram Mini App shows: the core's door
// `GET /api/node/my-design?target=site&library=1&cursor=N&limit=10` (the core's answer 2026-12-12: «build from the door, not from a
// copy»). This script reads it page by page and writes data only:
//   - one page folder per skill — `app/[lang]/(publicLayer)/_pages/<slug>-skill/` (`meta.json` with `sourceCode`, `en.json`);
//   - the home's catalog — `_widgets/static/widget-static-showcase-home/catalog.json` (the cards of the home, step 3-11).
// A folder whose `meta.json` carries `sourceCode` belongs to this script: a skill that left the list loses its folder.
// The preview of a skill is its entry in `public/index.json` (by catalog id) — the same list the cores of other nodes read.
// Step 3-7 (Roma 2026-12-12, Telegram 47, 58, 62, 65, 76):
//   - a page whose `meta.json` says `words: "hand"` keeps its hand-written words and FAQ: only the facts table and the preview part are
//     refreshed; every other skill page carries `noindex` and stays out of the sitemap until its words are written;
//   - a skill with a preview gets its first screen as the hero picture and a 1200x630 social picture (`<preview>/og.png`, made once);
//   - the home lists previews first, each card with its GitHub stars and repository;
//   - each preview of `public/index.json` names its skill page (`skillPage`), the list of ready pages for the studio.
//
//   npm run skills:sync            write
//   npm run skills:sync -- --dry   print what would change, write nothing
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { coreUrlOf } from '../lib/neighbour.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const BRANCH = join(ROOT, 'app', '[lang]', '(publicLayer)')
const PAGES = join(BRANCH, '_pages')
const CATALOG = join(BRANCH, '_widgets', 'static', 'widget-static-showcase-home', 'catalog.json')
const DRY = process.argv.includes('--dry')

function envOf() {
  const env = { ...process.env }
  try {
    for (const line of readFileSync(join(ROOT, '.env.local'), 'utf8').split('\n')) {
      const m = line.match(/^([A-Z0-9_]+)=(.*)$/)
      if (m && env[m[1]] === undefined) env[m[1]] = m[2].replace(/^["']|["']$/g, '')
    }
  } catch { /* no .env.local: the process env only */ }
  return env
}

async function readDoor(env) {
  const core = coreUrlOf(env) ?? 'http://localhost:24680'
  const key = String(env.ELEMENT_KEY ?? '').trim()
  if (!key) throw new Error('ELEMENT_KEY is missing in .env.local')
  const items = []
  for (let cursor = 0, guard = 0; guard < 100; guard++) {
    const r = await fetch(`${core}/api/node/my-design?target=site&library=1&cursor=${cursor}&limit=10`, { headers: { 'X-Node-Key': key } })
    if (!r.ok) throw new Error(`the core's door answered ${r.status}: ${(await r.text()).slice(0, 300)}`)
    const j = await r.json()
    if (!Array.isArray(j.items) || j.items.length === 0) break
    items.push(...j.items)
    cursor += j.items.length
    if (typeof j.total === 'number' && cursor >= j.total) break
  }
  return items
}

// Hand-written words for an item the catalog has no text for (a base skill of the node). Only facts we can stand behind.
const OVERRIDES = {
  'pbakaus/impeccable@impeccable': {
    summary:
      'Impeccable is a frontend design skill by Paul Bakaus that gives an AI coding agent a working design vocabulary: typography, colour, spatial rhythm, motion and interaction, each with concrete rules instead of vague taste. It steers the agent away from the familiar generic look of generated interfaces and toward deliberate, crafted pages. It also brings a set of focused commands to audit, critique and polish an existing screen, so the same skill serves a first draft and the last pass before release. It is aimed at people who build landing pages, marketing sites and product screens with an agent and want them to look designed rather than assembled.',
    why:
      'It is one of the two design skills every Fractera node carries in its own base. It is stack-free: its rules are about the result on screen, not about a framework, so it applies to any site an agent builds.',
  },
}

// A name that alone would read as a category page, not one skill: it takes its owner too.
const GENERIC = new Set(['design', 'ui', 'design-system', 'prototype'])
const clean = (s) => String(s ?? '').replace(/\s+/g, ' ').trim()
const firstSentence = (s) => (clean(s).match(/^.+?[.!?](?=\s|$)/)?.[0] ?? clean(s))
const rest = (s) => clean(s).slice(firstSentence(s).length).trim()
const kebab = (s) => String(s).toLowerCase().replace(/::/g, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
const titleCase = (name) => name.replace(/::/g, ' ').split(/[-_\s]+/).filter(Boolean).map((w) => (w.length <= 3 && /^(ui|ux|md|dna|slds|wpds|ai|v4)$/.test(w) ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1))).join(' ')
const trimTo = (s, n) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:.\s]+$/, '') + '…')
const fmt = (n) => (typeof n === 'number' ? n.toLocaleString('en-US') : null)

/** A base item (`skill:<owner>:<name>`) → its catalog id; null when the catalog already lists it (the base twin is dropped). */
function normalise(items) {
  const catalogIds = new Set(items.filter((x) => x.origin !== 'base').map((x) => x.mark))
  const out = []
  for (const x of items) {
    let id = x.mark
    if (x.origin === 'base') {
      const [, owner, name] = String(x.mark).split(':')
      const twin = [...catalogIds].find((c) => c.toLowerCase().startsWith(`${owner}/`) && c.endsWith(`@${name}`))
      if (twin) continue
      // A base item names its repository by its GitHub link: taste-skill left the catalog for the base on 2026-12-13 and its preview
      // (`leonxlnx/taste-skill@design-taste-frontend`) must keep its id, not become `leonxlnx/design-taste-frontend@…`.
      const repo = /github\.com\/([^/]+\/[^/#?]+)/i.exec(x.github ?? '')?.[1]?.toLowerCase()
      id = repo ? `${repo}@${name}` : `${owner}/${name}@${name}`
    }
    out.push({ ...x, id })
  }
  return out
}

/** Installs and stars of a skill as the last sync wrote them into its page's facts table (by catalog id). */
function lastFacts(id) {
  for (const dir of existsSync(PAGES) ? readdirSync(PAGES) : []) {
    const rows = readJson(join(PAGES, dir, 'en.json'))?.body?.find((b) => b.kind === 'text-table' && b.head?.[0] === 'Fact')?.rows
    if (!rows || rows.find((r) => r[0] === 'Catalog id')?.[1] !== `\`${id}\``) continue
    const n = (k) => { const v = rows.find((r) => r[0] === k)?.[1]; return v ? Number(v.replace(/,/g, '')) : undefined }
    return { installs: n('Installs'), stars: n('GitHub stars') }
  }
  return {}
}

function build(items, previews) {
  const count = {}
  for (const x of items) count[x.name] = (count[x.name] ?? 0) + 1
  const used = new Set()
  return items.map((x, i) => {
    const source = x.source.includes('/') ? x.source : x.id.split('@')[0]
    // The door gives a base item no stars or installs: the last sync's facts table of its page keeps them.
    const known = lastFacts(x.id)
    const owner = source.split('/')[0]
    let slug = kebab(count[x.name] > 1 || GENERIC.has(x.name) ? `${owner}-${x.name}` : x.name)
    while (used.has(slug)) slug = `${slug}-${i}`
    used.add(slug)
    const words = OVERRIDES[x.id] ?? { summary: x.summary, why: x.why }
    const preview = previews.find((p) => p.id === x.id && p.page)
    return {
      order: i + 1,
      id: x.id,
      name: x.name.replace(/::/g, ' '),
      display: titleCase(x.name),
      slug,
      page: `${slug}-skill`,
      source,
      owner,
      repo: x.github || (source.includes('/') ? `https://github.com/${source}` : null),
      listing: x.url || null,
      licence: x.licence && x.licence !== 'NOASSERTION' ? x.licence : null,
      installs: x.installs ?? known.installs ?? null,
      stars: x.stars ?? known.stars ?? null,
      summary: clean(words.summary),
      why: clean(words.why),
      preview: preview
        ? { slug: preview.slug, page: preview.page, shot: preview.shots?.desktop ?? null, og: preview.shots?.desktop ? preview.shots.desktop.replace(/[^/]+$/, 'og.png') : null }
        : null,
    }
  })
}

function pageWords(s) {
  const facts = [
    ['Catalog id', `\`${s.id}\``],
    ['Source', s.repo ? `[${s.source}](${s.repo})` : s.source],
    ['Licence', s.licence ?? 'not stated by the author'],
    ...(s.installs != null ? [['Installs', fmt(s.installs)]] : []),
    ...(s.stars != null ? [['GitHub stars', fmt(s.stars)]] : []),
    ['Preview', s.preview ? 'ready — open it below' : 'coming soon'],
  ]
  return {
    title: `${s.display} — design skill by ${s.owner}`,
    description: trimTo(firstSentence(s.summary), 158),
    keywords: [s.name, s.source, 'design skill', 'AI agent skill', 'Claude Code skill', 'frontend design', 'UI design'].join(', '),
    body: [
      { kind: 'text-lead', text: firstSentence(s.summary) },
      ...(rest(s.summary) ? [{ kind: 'text-h2', text: 'What it does' }, { kind: 'text-p', text: rest(s.summary) }] : []),
      ...(s.why ? [{ kind: 'text-h2', text: "Fractera's review" }, { kind: 'text-p', text: s.why }] : []),
      { kind: 'text-h2', text: 'At a glance' },
      { kind: 'text-table', head: ['Fact', 'Value'], rows: facts },
      { kind: 'section-design-preview', name: s.display, ...(s.preview ? { page: s.preview.page, shot: s.preview.shot } : {}) },
    ],
  }
}

/** A hand-written page (step 3-7): its words and FAQ stay; the facts table (head «Fact») and the preview part are the sync's, each
 *  keeping its `bid`. */
function refreshHand(prev, s) {
  const fresh = pageWords(s).body
  const table = fresh.find((b) => b.kind === 'text-table')
  const preview = fresh.find((b) => b.kind === 'section-design-preview')
  const body = prev.body.map((b) => {
    if (b.kind === 'text-table' && b.head?.[0] === 'Fact') return { ...table, ...(b.bid ? { bid: b.bid } : {}) }
    if (b.kind === 'section-design-preview') return { ...preview, ...(b.bid ? { bid: b.bid } : {}) }
    return b
  })
  return { ...prev, body }
}

/** The social picture of a skill with a preview: its first screen cut to 1200x630 from the top, made once next to the shots. */
async function ogOf(s) {
  if (!s.preview?.shot || !s.preview.og) return null
  const src = join(ROOT, 'public', s.preview.shot)
  const out = join(ROOT, 'public', s.preview.og)
  if (!existsSync(src)) return null
  if (!existsSync(out) && !DRY) await sharp(src).resize(1200, 630, { fit: 'cover', position: 'top' }).png().toFile(out)
  return s.preview.og
}

/** Keep the `bid` of an item that stands at the same place with the same kind, so the addresses do not move between syncs. */
function keepBids(next, prev) {
  if (!prev?.body) return next
  next.body = next.body.map((it, i) => (prev.body[i]?.kind === it.kind && prev.body[i]?.bid ? { ...it, bid: prev.body[i].bid } : it))
  return next
}

const readJson = (p) => { try { return JSON.parse(readFileSync(p, 'utf8')) } catch { return null } }
const write = (p, v) => { if (!DRY) { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, JSON.stringify(v, null, 2) + '\n') } }

const env = envOf()
const raw = await readDoor(env)
const previews = readJson(join(ROOT, 'public', 'index.json'))?.previews ?? []
const skills = build(normalise(raw), previews)

const keep = new Set(skills.map((s) => s.page))
let removed = 0
for (const dir of readdirSync(PAGES, { withFileTypes: true })) {
  if (!dir.isDirectory() || keep.has(dir.name)) continue
  if (readJson(join(PAGES, dir.name, 'meta.json'))?.sourceCode) { removed++; if (!DRY) rmSync(join(PAGES, dir.name), { recursive: true }) }
}

let hand = 0
for (const s of skills) {
  const dir = join(PAGES, s.page)
  const isHand = readJson(join(dir, 'meta.json'))?.words === 'hand'
  if (isHand) hand++
  const og = await ogOf(s)
  write(join(dir, 'meta.json'), {
    order: 100 + s.order,
    // Roma 2026-12-12, Telegram 76: «Те которые по умолчанию сейчас созданы и имеют компактные описание пока должны быть закрыты от индексации».
    ...(isHand ? { words: 'hand' } : { noindex: true }),
    ogImage: og ?? '/og-default.png',
    ...(s.preview?.shot ? { heroImage: s.preview.shot, heroAlt: `The first screen of the ${s.display} design preview` } : {}),
    sourceCode: {
      id: s.id,
      ...(s.repo ? { codeRepository: s.repo } : {}),
      ...(s.licence ? { license: s.licence } : {}),
      ...(s.listing ? { listing: s.listing } : {}),
      author: s.owner,
    },
  })
  const prev = readJson(join(dir, 'en.json'))
  write(join(dir, 'en.json'), isHand && prev?.body ? refreshHand(prev, s) : keepBids(pageWords(s), prev))
}

// Step 3-11: the home is the core's approved page (widget-static-showcase-home); its cards are drawn from this list. The home's own words
// (`_data/<lang>.json`, Russian too) are no longer touched here.
{
  // Roma, Telegram 47: «по умолчанию вверху должны быть карточки которые уже имеют привью» — then the Mini App's order.
  const items = [...skills]
    .sort((a, b) => Number(Boolean(b.preview)) - Number(Boolean(a.preview)) || a.order - b.order)
    .map((s) => ({
      id: s.id,
      name: s.display,
      by: s.source,
      href: `/en/${s.page}`,
      ready: Boolean(s.preview),
      ...(s.preview?.slug ? { preview: s.preview.slug } : {}),
      note: trimTo(firstSentence(s.summary), 140),
      ...(s.stars != null ? { stars: s.stars } : {}),
      ...(s.repo ? { repo: s.repo } : {}),
    }))
  write(CATALOG, { items })
}

// Roma, Telegram 65: the studio links only the skill pages that have a preview — each preview of the list every studio reads names its page.
const indexPath = join(ROOT, 'public', 'index.json')
const index = readJson(indexPath)
let linked = 0
if (Array.isArray(index?.previews)) {
  let changed = false
  for (const p of index.previews) {
    const s = skills.find((x) => x.id === p.id)
    const want = s ? `/en/${s.page}` : undefined
    if (want) linked++
    if (p.skillPage !== want) { changed = true; if (want) p.skillPage = want; else delete p.skillPage }
  }
  if (changed) write(indexPath, index)
}

const ready = skills.filter((s) => s.preview).length
console.log(`${DRY ? '[dry] ' : ''}===SKILLS_SYNC_OK=== ${skills.length} skills from the door (${raw.length} items), ${ready} with a preview, ${hand} hand-written, ${linked} preview(s) linked to their page, ${removed} folder(s) removed`)
if (!existsSync(PAGES)) process.exit(1)
