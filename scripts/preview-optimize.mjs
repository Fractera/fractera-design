#!/usr/bin/env node
// npm run preview:optimize -- <slug> — the weight of a preview page (brief.md §4, step 3-13 A2). A file in `public/<slug>/` is served as
// it lies, so what the home gets at serve time (home-html.ts) this writes into the page once:
//   - every <img> gets its real width and height (the file's own; one given keeps the file's aspect for the other);
//   - a picture over 60 KB becomes WebP at twice its shown width at most (the shown width is the tag's `width`); a shared picture of
//     `assets/` is never touched — its WebP copy goes into `public/<slug>/img/`; an own original nothing names any more is removed;
//   - every <img> gets its own blur inline — the home's code: an 8 px WebP inside next/image's blur SVG as its background, dropped on
//     load when the picture has transparency;
//   - `loading="lazy"` on every <img> below the first screen: after the page's first <h2>, unless the tag says `data-eager` or a
//     `loading` of its own (a hidden variant's pictures are below the first <h2> too, so they load only when shown).
// Run twice, the second run changes nothing.
import { existsSync, readFileSync, writeFileSync, statSync, mkdirSync, unlinkSync, readdirSync } from 'node:fs'
import { join, relative, dirname, basename, extname, resolve } from 'node:path'
import sharp from 'sharp'
import { getImageBlurSvg } from 'next/dist/shared/lib/image-blur-svg.js'
import { PUBLIC, attr, setAttr, slugArg } from './preview-lib.mjs'

const slug = slugArg('npm run preview:optimize -- <slug>')
const DIR = join(PUBLIC, slug)
const PAGE = join(DIR, 'index.html')
if (!existsSync(PAGE)) { console.error(`no public/${slug}/index.html`); process.exit(1) }

const BLUR_W = 8
const HEAVY = 60 * 1024
const KEEP = new Set(['desktop.png', 'phone.png', 'og.png'])

const fileOf = (src) => {
  const clean = decodeURI(src.split(/[?#]/)[0])
  return clean.startsWith('/') ? join(PUBLIC, clean) : resolve(DIR, clean)
}
const srcOf = (file) => relative(DIR, file).split('\\').join('/')

async function blurStyle(file) {
  const meta = await sharp(file).metadata()
  const stats = await sharp(file).stats()
  const bh = Math.max(1, Math.round((BLUR_W * meta.height) / meta.width))
  const tiny = await sharp(file).resize(BLUR_W, bh, { fit: 'fill' }).webp({ quality: 40 }).toBuffer()
  const svg = getImageBlurSvg({ widthInt: meta.width, heightInt: meta.height, blurWidth: BLUR_W, blurHeight: bh, blurDataURL: `data:image/webp;base64,${tiny.toString('base64')}` })
  return { style: `background-size:cover;background-position:50% 50%;background-repeat:no-repeat;background-image:url(&quot;data:image/svg+xml;charset=utf-8,${svg}&quot;)`, opaque: stats.isOpaque }
}

let html = readFileSync(PAGE, 'utf8')
const firstH2 = html.search(/<h2\b/i)
const log = { sized: 0, webp: 0, blurred: 0, lazy: 0, skipped: [] }
const out = []
let last = 0
for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
  let tag = m[0]
  const src = attr(tag, 'src')
  out.push(html.slice(last, m.index)); last = m.index + tag.length
  if (!src || /^(data:|https?:)/.test(src)) { log.skipped.push(src ?? '(no src)'); out.push(tag); continue }
  let file = fileOf(src)
  if (!existsSync(file)) { log.skipped.push(`${src} (no file)`); out.push(tag); continue }

  let meta = await sharp(file).metadata()
  let w = Number(attr(tag, 'width')) || 0, h = Number(attr(tag, 'height')) || 0
  if (!w && !h) { w = meta.width; h = meta.height }
  else if (!h) h = Math.round((w * meta.height) / meta.width)
  else if (!w) w = Math.round((h * meta.width) / meta.height)
  if (attr(tag, 'width') !== String(w) || attr(tag, 'height') !== String(h)) { tag = setAttr(setAttr(tag, 'width', w), 'height', h); log.sized++ }

  // Heavy: WebP at twice the shown width at most; a shared picture keeps its file, its copy lives in the preview's own img/.
  const max = Math.min(meta.width, 2 * w)
  if (statSync(file).size > HEAVY && (extname(file).toLowerCase() !== '.webp' || meta.width > max)) {
    const own = file.startsWith(DIR + '/')
    const base = basename(file, extname(file)) + (meta.width > max ? `-${max}` : '')
    const to = own ? join(dirname(file), `${base}.webp`) : join(DIR, 'img', `${base}.webp`)
    mkdirSync(dirname(to), { recursive: true })
    const buf = await sharp(file).resize({ width: max, withoutEnlargement: true }).webp({ quality: 78 }).toBuffer()
    writeFileSync(to, buf)
    tag = setAttr(tag, 'src', srcOf(to))
    file = to; meta = await sharp(file).metadata(); log.webp++
  }

  const style = attr(tag, 'style') ?? ''
  if (!style.includes('data:image/svg+xml')) {
    const b = await blurStyle(file)
    tag = setAttr(tag, 'style', style ? `${b.style};${style}` : b.style)
    if (!b.opaque && attr(tag, 'onload') === undefined) tag = tag.replace(/^<img\b/i, `<img onload="this.style.backgroundImage='none'"`)
    log.blurred++
  }

  if (m.index > firstH2 && firstH2 >= 0 && attr(tag, 'loading') === undefined && attr(tag, 'data-eager') === undefined) { tag = tag.replace(/^<img\b/i, '<img loading="lazy"'); log.lazy++ }
  out.push(tag)
}
out.push(html.slice(last))
const next = out.join('')

// An own original that no text of the page names any more (a WebP took its place) leaves the folder; the shots stay.
const removed = []
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]))
for (const f of walk(DIR)) {
  if (!/\.(png|jpe?g|gif|webp|avif)$/i.test(f) || KEEP.has(relative(DIR, f))) continue
  if (!next.includes(srcOf(f)) && !next.includes(basename(f))) { unlinkSync(f); removed.push(srcOf(f)) }
}

const changed = next !== html
if (changed) writeFileSync(PAGE, next)
console.log(`${changed || removed.length ? '===PREVIEW_OPTIMIZED===' : '===PREVIEW_UNCHANGED==='} ${slug}: ${log.sized} sized, ${log.webp} to WebP, ${log.blurred} blurred, ${log.lazy} lazy, ${removed.length} unused picture(s) removed${log.skipped.length ? `; not pictures of the page: ${log.skipped.join(', ')}` : ''}; index.html ${Math.round(Buffer.byteLength(next) / 1024)} KB`)
