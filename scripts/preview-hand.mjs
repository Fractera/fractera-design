#!/usr/bin/env node
// npm run preview:hand -- <slug> — the page goes to the core to be looked at (step 3-13 A4): check:preview first; then a copy of
// `public/<slug>/` (with its small file as `preview.json`) and of `public/assets/` into `SERVICE_DATA_DIR/outbox/preview/`, side by side,
// so that `../assets/` works from there. The core opens THAT copy: no push and no deploy before the page is passed.
import { cpSync, copyFileSync, rmSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { PUBLIC, PREVIEWS, dataDir, slugArg } from './preview-lib.mjs'
import { judge } from './check-preview.mjs'

const slug = slugArg('npm run preview:hand -- <slug>')
const no = judge(slug)
if (no.length) { for (const n of no) console.log(`  ✗ ${n}`); console.log(`===PREVIEW_NOT_HANDED=== ${slug}: ${no.length} defect(s) of check:preview`); process.exit(1) }

const OUT = join(dataDir(), 'outbox', 'preview')
mkdirSync(OUT, { recursive: true })
rmSync(join(OUT, slug), { recursive: true, force: true })
cpSync(join(PUBLIC, slug), join(OUT, slug), { recursive: true })
copyFileSync(join(PREVIEWS, `${slug}.json`), join(OUT, slug, 'preview.json'))
rmSync(join(OUT, 'assets'), { recursive: true, force: true })
cpSync(join(PUBLIC, 'assets'), join(OUT, 'assets'), { recursive: true })

const size = (d) => readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? size(join(d, e.name)) : statSync(join(d, e.name)).size), 0)
console.log(`===PREVIEW_HANDED=== ${join(OUT, slug, 'index.html')} (${Math.round(size(join(OUT, slug)) / 1024)} KB, with preview.json), ${join(OUT, 'assets')} beside it`)
