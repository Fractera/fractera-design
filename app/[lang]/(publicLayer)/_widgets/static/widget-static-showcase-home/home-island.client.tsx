'use client'
// @local — the life of the showcase's home (step 3-11): the package's how.js and home.js as one island, so a soft navigation back to the
// home wakes them again and leaving it removes every listener. Without it the page is whole: all cards seen, the poster stands.
import { useEffect } from 'react'

const KEY = 'design-stars'
const OLD = 'designs:stars'

export function HomeIsland() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.dp.home')
    if (!root) return
    const off: Array<() => void> = []
    const on = <K extends keyof WindowEventMap>(t: Window | HTMLElement, e: K | string, f: EventListener, o?: AddEventListenerOptions) => {
      t.addEventListener(e, f, o)
      off.push(() => t.removeEventListener(e, f, o))
    }

    // how.js — the phones lean after the scroll and the pointer; a scene opens when it comes into view.
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('js')
      const S = [...root.querySelectorAll<HTMLElement>('.s')]
      const eye = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('on'); eye.unobserve(e.target) } }), { rootMargin: '-18% 0px -18% 0px' })
      S.forEach((s) => eye.observe(s))
      off.push(() => eye.disconnect())
      let want = 0
      const lean = () => {
        want = 0
        const h = innerHeight
        for (const s of S) {
          const r = s.getBoundingClientRect()
          if (r.bottom > -200 && r.top < h + 200) s.style.setProperty('--p', Math.max(-1, Math.min(1, (r.top + r.height / 2 - h / 2) / h)).toFixed(3))
        }
      }
      on(window, 'scroll', () => { want ||= requestAnimationFrame(lean) }, { passive: true })
      lean()
      if (matchMedia('(hover: hover)').matches) {
        on(root, 'pointermove', ((e: PointerEvent) => {
          const s = (e.target as HTMLElement).closest?.<HTMLElement>('.s')
          if (!s) return
          s.style.setProperty('--mx', ((e.clientX / innerWidth - 0.5) * 2).toFixed(3))
          s.style.setProperty('--my', ((e.clientY / innerHeight - 0.5) * 2).toFixed(3))
        }) as EventListener, { passive: true })
      }
    }

    // home.js — the film: the poster is there at once, the film comes after the page is ready and plays only while it is seen.
    const v = root.querySelector<HTMLVideoElement>('.hero video')
    const b = root.querySelector<HTMLButtonElement>('.pp')
    if (v && b) {
      const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || !!conn?.saveData
      let held = calm
      let ready = false
      const load = () => {
        if (ready) return
        ready = true
        for (const [x, t] of [['.av1.mp4', 'video/mp4; codecs="av01.0.05M.10"'], ['.mp4', 'video/mp4; codecs="avc1.64001f"']]) {
          const s = document.createElement('source')
          s.src = v.dataset.film + x
          s.type = t
          v.append(s)
        }
        v.load()
      }
      const say = () => { b.classList.toggle('off', v.paused); b.setAttribute('aria-label', (v.paused ? b.dataset.play : b.dataset.pause) ?? '') }
      const go = () => { load(); v.play().catch(() => {}) }
      on(v as unknown as HTMLElement, 'play', say)
      on(v as unknown as HTMLElement, 'pause', say)
      on(v as unknown as HTMLElement, 'playing', () => v.classList.add('on'), { once: true })
      b.hidden = false
      b.classList.add('off')
      b.onclick = () => { held = !v.paused; if (held) v.pause(); else go() }
      let idle = 0
      const soon = () => {
        const ric = (window as Window & { requestIdleCallback?: (f: () => void) => number }).requestIdleCallback
        idle = ric ? ric(() => { if (!held) go() }) : window.setTimeout(() => { if (!held) go() }, 1)
      }
      if (document.readyState === 'complete') soon()
      else on(window, 'load', soon, { once: true })
      const seen = new IntersectionObserver(([e]) => { if (ready && !held) { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() } })
      seen.observe(v)
      off.push(() => { seen.disconnect(); window.cancelIdleCallback?.(idle); clearTimeout(idle); v.pause(); b.onclick = null })
    }
    root.classList.add('ready')

    // The library: the sort, the visitor's stars (kept in this browser), «show all».
    const grid = root.querySelector<HTMLElement>('.grid')
    const sel = root.querySelector<HTMLElement>('.sel')
    if (grid && sel) {
      const all = [...grid.children] as HTMLElement[]
      let mine = new Set<string>()
      try { mine = new Set(JSON.parse(localStorage.getItem(KEY) ?? '[]') ?? []) } catch {}
      // The stars given on the earlier catalog (step 3-6, key `designs:stars`, the same skill-page addresses) come along once.
      try { for (const id of JSON.parse(localStorage.getItem(OLD) ?? '[]') ?? []) if (typeof id === 'string') mine.add(id); if (localStorage.getItem(OLD) !== null) { localStorage.setItem(KEY, JSON.stringify([...mine])); localStorage.removeItem(OLD) } } catch {}
      let sort = 'live'
      const at = (c: HTMLElement) => +(c.dataset.i ?? 0)
      const is = (c: HTMLElement) => (mine.has(c.dataset.id ?? '') ? 1 : 0)
      const gh = (c: HTMLElement) => +(c.dataset.gh ?? -1)
      const paint = () => {
        const by: Record<string, (a: HTMLElement, z: HTMLElement) => number> = {
          live: (a, z) => at(a) - at(z),
          mine: (a, z) => is(z) - is(a) || at(a) - at(z),
          gh: (a, z) => gh(z) - gh(a) || at(a) - at(z),
        }
        grid.append(...all.sort(by[sort]))
        const none = root.querySelector<HTMLElement>('.none')
        if (none) none.hidden = !(sort === 'mine' && !mine.size)
        for (const c of all) c.querySelector('.my')?.setAttribute('aria-pressed', String(!!is(c)))
        for (const s of sel.querySelectorAll<HTMLElement>('button')) s.setAttribute('aria-pressed', String(s.dataset.sort === sort))
      }
      on(sel, 'click', (e) => { const s = (e.target as HTMLElement).closest<HTMLElement>('[data-sort]'); if (s) { sort = s.dataset.sort ?? 'live'; paint() } })
      on(grid, 'click', (e) => {
        const x = (e.target as HTMLElement).closest<HTMLElement>('.my')
        if (!x) return
        const id = x.parentElement?.dataset.id ?? ''
        if (mine.has(id)) mine.delete(id)
        else mine.add(id)
        try { localStorage.setItem(KEY, JSON.stringify([...mine])) } catch {}
        x.setAttribute('aria-pressed', String(mine.has(id)))
      })
      const more = root.querySelector<HTMLButtonElement>('.more')
      if (more) more.onclick = () => { grid.classList.add('all'); const mo = root.querySelector<HTMLElement>('.mo'); if (mo) mo.hidden = true }
      paint()
    }
    return () => { for (const f of off) f(); root.classList.remove('js', 'ready') }
  }, [])
  return null
}
