// @local — the build-time pass over the home's HTML (core task «optimization», 2026-12-12): the package's parts stay as `home:import`
// writes them; here every picture gets its blurred placeholder, the film its own tag, and the stylesheets their version.
import { statSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'
import { getImageBlurSvg } from 'next/dist/shared/lib/image-blur-svg'

// The element's folder: the standalone server moves into `.next/standalone`, ELEMENT_DIR names the real one (lib/page-tree.ts).
const PUBLIC = join(process.env.ELEMENT_DIR?.trim() || process.cwd(), 'public')
// 8 px of WebP: about 100 bytes a picture (a 12 px PNG was 670, +56 KB gzip on the page) — a blur needs no more.
const BLUR_W = 8

type Shot = { w: number; h: number; style: string; opaque: boolean }
const shots = new Map<string, Promise<Shot | null>>()

/** One picture of `public/`: its size and an 8 px copy inside next/image's blur SVG; cached by the file's change time. */
function shot(src: string): Promise<Shot | null> {
  const file = join(PUBLIC, decodeURI(src.split(/[?#]/)[0]))
  let key: string
  try { key = `${file}:${statSync(file).mtimeMs}` } catch { return Promise.resolve(null) }
  let p = shots.get(key)
  if (!p) {
    p = (async () => {
      const img = sharp(file)
      const [meta, stats] = await Promise.all([img.metadata(), img.stats()])
      if (!meta.width || !meta.height) return null
      const bh = Math.max(1, Math.round((BLUR_W * meta.height) / meta.width))
      const tiny = await sharp(file).resize(BLUR_W, bh, { fit: 'fill' }).webp({ quality: 40 }).toBuffer()
      const svg = getImageBlurSvg({
        widthInt: meta.width,
        heightInt: meta.height,
        blurWidth: BLUR_W,
        blurHeight: bh,
        blurDataURL: `data:image/webp;base64,${tiny.toString('base64')}`,
      })
      const style = `background-size:cover;background-position:50% 50%;background-repeat:no-repeat;background-image:url(&quot;data:image/svg+xml;charset=utf-8,${svg}&quot;)`
      return { w: meta.width, h: meta.height, style, opaque: stats.isOpaque }
    })().catch(() => null)
    shots.set(key, p)
  }
  return p
}

/**
 * Every <img> of `public/` gets its blurred placeholder as an inline background, before any script. Width and height already in the
 * HTML stay; where an <img> has none it gets the file's, marked `data-wh` — `HOME_IMG_CSS` keeps those at their natural size, so the
 * computer's look does not change. A picture with transparency drops the placeholder once it has loaded.
 */
export async function blurred(html: string): Promise<string> {
  const tags = [...new Set(html.match(/<img\b[^>]*>/g) ?? [])]
  const done = new Map<string, string>()
  await Promise.all(tags.map(async (tag) => {
    const src = /\ssrc="(\/[^"]+)"/.exec(tag)?.[1]
    if (!src || /\sstyle="/.test(tag)) return
    const s = await shot(src)
    if (!s) return
    let add = ` style="${s.style}"`
    if (!/\swidth="/.test(tag) && !/\sheight="/.test(tag)) add += ` width="${s.w}" height="${s.h}" data-wh=""`
    if (!s.opaque) add += ` onload="this.style.backgroundImage='none'"`
    done.set(tag, tag.replace(/^<img\b/, `<img${add}`))
  }))
  return html.replace(/<img\b[^>]*>/g, (t) => done.get(t) ?? t)
}

/** A size given only to hold the placeholder never overrides the drawing: zero specificity, any rule of the package wins. */
export const HOME_IMG_CSS = ':where(.dp img[data-wh]){width:auto;height:auto}'

// Roma 570-571: «Видео это очень хорошо когда само запускается» — the film plays by itself on every screen, unless calm or saving data.
const PLAY = `(v=>{const n=navigator.connection;if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&!(n&&n.saveData))v.play().catch(()=>{})})(document.currentScript.previousElementSibling)`

/** The package's film placeholder becomes the film's own tag: two sources from 1.4 s, played by the script right after it. */
export function filmTag(html: string): string {
  return html.replace(
    /<video\b([^>]*?)\sdata-film="([^"]+)"([^>]*)><\/video>/g,
    (_m, a: string, base: string, z: string) => {
      const attrs = `${a}${z}`.replace(/\sonplaying="[^"]*"/, '')
      return `<video${attrs} onplaying="this.classList.add('on')"><source src="${base}.av1.mp4#t=1.4" type="video/mp4; codecs=&quot;av01.0.05M.10&quot;"><source src="${base}.mp4#t=1.4" type="video/mp4; codecs=&quot;avc1.64001f&quot;"></video><script>${PLAY}</script>`
    },
  )
}

/** The core's emergency rules of 6f7f478 (an inline <style> and <script> before the hero) leave: how.css and the island carry them. */
export function noHotfix(html: string): string {
  return html.replace(/^<style>[\s\S]*?<\/style><script>[\s\S]*?<\/script>(?=<header)/, '')
}

/**
 * Native scroll snap and the hover life of the scenes on a computer (Roma 590, 594; core tasks 2026-12-12): only when the island has marked the scenes (`.snap`), never on a
 * phone, a tablet or with calm motion. A scene that fits lands centered and stops there; a taller one (compare, end) snaps at its
 * start and scrolls inside; the library snaps at its start and scrolls freely, the footer at its end, so End reaches it.
 */
export const HOME_SNAP_CSS =
  '@media (hover:hover) and (min-width:68.01rem) and (prefers-reduced-motion:no-preference){' +
  'html:has(.dp.home.snap){scroll-snap-type:y mandatory}' +
  '.dp.home.snap .s[data-snap=center]{scroll-snap-align:center;scroll-snap-stop:always}' +
  '.dp.home.snap .s[data-snap=start]{scroll-snap-align:start}' +
  '.dp.home.snap .cat{scroll-snap-align:start}' +
  'html:has(.dp.home.snap) [data-project-footer]{scroll-snap-align:end}' +
  // Roma 594: a scene's own micro-animations play only while the pointer is over its picture (the island's `live`); the keyframes
  // are the package's (how.css), which runs them only under `.js .on` — a class this element never gives.
  // The laptop eases its lean like the phones (how.css gives it a transition only under `.js`).
  '.dp.home .s .lp{transition:transform .5s var(--out)}' +
  '.dp.home .s.live .sp{animation:dp-spin 1.1s linear infinite}' +
  '.dp.home .s.live .cu{animation:dp-blink 1.1s steps(1) infinite}' +
  '.dp.home .s.live .hit{animation:dp-press 2.6s .9s var(--out) both}' +
  '.dp.home .s.live .ts{animation:dp-toast .7s 1.5s var(--out) both}' +
  '.dp.home .s.live .go2{animation:dp-star .8s .7s var(--out) both}}'
