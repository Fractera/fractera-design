'use client'
// @local — the life of the showcase's home (step 3-11): the package's how.js and home.js as one island, so a soft navigation back to the
// home wakes them again and leaving it removes every listener. Without it the page is whole: all cards seen, the poster stands.
import { useEffect } from 'react'

const KEY = 'design-stars'
const OLD = 'designs:stars'
const DESK = '(hover:hover) and (min-width:68.01rem)'

export function HomeIsland() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.dp.home')
    if (!root) return
    const off: Array<() => void> = []
    const on = <K extends keyof WindowEventMap>(t: Window | HTMLElement, e: K | string, f: EventListener, o?: AddEventListenerOptions) => {
      t.addEventListener(e, f, o)
      off.push(() => t.removeEventListener(e, f, o))
    }

    // Motion only on a computer (core task «optimization» a, d): a hovering pointer and a wide window, not calm. Phones and tablets
    // never get `js` — nothing moves there and how.css keeps their edges flat (6f7f478).
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const desk = matchMedia(DESK).matches && !calm
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection

    // how.js — the phones lean after the scroll and the pointer; a scene opens when its picture is in view, after the page has loaded.
    const S = [...root.querySelectorAll<HTMLElement>('.s')]
    let moving = false
    // Scenes the visitor already sees open at once; after a page move only those whose picture is in view as the observer counts it.
    const openSeen = (strict = false) => {
      const h = innerHeight
      for (const s of S) {
        const r = (s.querySelector<HTMLElement>('.v') ?? s).getBoundingClientRect()
        const seen = Math.min(r.bottom, h) - Math.max(r.top, 0)
        if (strict ? seen >= Math.min(r.height, h) * 0.6 : seen > 0) s.classList.add('on')
      }
    }
    const start = () => {
      // In the same frame, before `js`, so nothing seen disappears and flies in again.
      openSeen()
      root.classList.add('js')
      const eye = new IntersectionObserver((es) => es.forEach((e) => {
        if (moving) return
        if (e.intersectionRatio >= 0.6 || e.intersectionRect.height >= innerHeight * 0.6) { e.target.closest('.s')?.classList.add('on'); eye.unobserve(e.target) }
      }), { threshold: [0, 0.2, 0.4, 0.6] })
      S.forEach((s) => { if (!s.classList.contains('on')) eye.observe(s.querySelector<HTMLElement>('.v') ?? s) })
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
      on(root, 'pointermove', ((e: PointerEvent) => {
        const s = (e.target as HTMLElement).closest?.<HTMLElement>('.s')
        if (!s) return
        s.style.setProperty('--mx', ((e.clientX / innerWidth - 0.5) * 2).toFixed(3))
        s.style.setProperty('--my', ((e.clientY / innerHeight - 0.5) * 2).toFixed(3))
      }) as EventListener, { passive: true })

      // Section paging (Roma 549, 551; core task 2026-12-12 17:18): one wheel gesture or key moves one scene in 0.7 s, its top under the
      // header; a scene taller than the window scrolls inside and pages at its edges; the library and the footer scroll freely.
      const head = () => document.querySelector<HTMLElement>('[data-project-header]')?.getBoundingClientRect().height ?? 0
      const top = (el: Element) => el.getBoundingClientRect().top + scrollY - head()
      /**
       * Where one step in direction `d` lands, or null when the page scrolls as usual here. A scene whose overflow is at most 20 % of
       * the room under the header pages directly and lands centered (only its paddings trimmed; core measure 2026-12-12: 944 px scenes
       * in an 843 px room); a scene with more overflow scrolls inside and pages at its edges — top going down, bottom going up.
       */
      const target = (d: 1 | -1): number | null => {
        const y = scrollY
        const room = innerHeight - head()
        const ts = S.map(top)
        const hs = S.map((s) => s.offsetHeight)
        const end = ts[ts.length - 1] + hs[hs.length - 1]
        const over = (k: number) => hs[k] - room
        const tall = (k: number) => over(k) > room * 0.2
        const land = (k: number, dir: 1 | -1) => (tall(k) ? (dir > 0 ? ts[k] : ts[k] + over(k)) : ts[k] + Math.max(0, over(k)) / 2)
        if (y > end + 2 || (d > 0 && y >= end - 2)) return null
        let i = ts.length - 1
        while (i > 0 && ts[i] > y + 2) i--
        const next = i + 1 < ts.length ? land(i + 1, 1) : end
        if (d > 0) {
          if (y < ts[0] - 2) return land(0, 1)
          if (tall(i)) return ts[i] + hs[i] - y > room + 2 ? null : next
          if (i > 0 && y < land(i, 1) - 2) return land(i, 1)
          return next
        }
        if (tall(i)) {
          if (y > ts[i] + 2) return null
        } else if (y > land(i, -1) + 2) return land(i, -1)
        if (i === 0) return y > 2 ? 0 : null
        return land(i - 1, -1)
      }
      let raf = 0
      let endAt = 0
      const html = document.documentElement
      const go = (to: number) => {
        moving = true
        // `scroll-smooth` on <html> would turn every frame's scrollTo into a glide of its own.
        html.style.scrollBehavior = 'auto'
        const from = scrollY
        const t0 = performance.now()
        // cubic-bezier(.65,0,.35,1) is the ease-in-out cubic.
        const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
        const step = (now: number) => {
          const t = Math.max(0, Math.min(1, (now - t0) / 700))
          scrollTo(0, from + (to - from) * ease(t))
          if (t < 1) raf = requestAnimationFrame(step)
          else { moving = false; endAt = performance.now(); html.style.scrollBehavior = ''; openSeen(true) }
        }
        raf = requestAnimationFrame(step)
      }
      off.push(() => { cancelAnimationFrame(raf); html.style.scrollBehavior = '' })
      // One gesture moves one scene (core measures 2026-12-12: a Mac trackpad burst moved two scenes, a long momentum swipe four). Gaps
      // cannot tell inertia from a new swipe — Chrome coalesces events behind a busy frame. The rule fullPage.js uses: keep the last 70
      // |deltaY|; a move starts only while the wheel ACCELERATES (mean of the last 10 >= mean of all 70, the last 10 together >= 50 px)
      // and never within 300 ms after the previous move ended. A fading tail never accelerates; a fresh swipe or a mouse notch does.
      const buf: number[] = []
      let last = -1e9
      const mean = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length
      on(window, 'wheel', ((e: WheelEvent) => {
        if (e.ctrlKey) return
        const t = e.timeStamp
        if (t - last > 1000) buf.length = 0
        last = t
        buf.push(Math.abs(e.deltaY) * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1))
        if (buf.length > 70) buf.shift()
        if (moving || t < endAt + 300) { e.preventDefault(); return }
        const to = target(e.deltaY > 0 ? 1 : -1)
        if (to === null) return
        e.preventDefault()
        const ten = buf.slice(-10)
        if (mean(ten) >= mean(buf) && mean(ten) * ten.length >= 50) go(to)
      }) as EventListener, { passive: false })
      on(window, 'keydown', ((e: KeyboardEvent) => {
        if (e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented) return
        const a = document.activeElement
        if (a && a !== document.body && /^(INPUT|TEXTAREA|SELECT|BUTTON|A|VIDEO)$/.test(a.tagName)) return
        if ((a as HTMLElement | null)?.isContentEditable) return
        const d = ({ PageDown: 1, ArrowDown: 1, PageUp: -1, ArrowUp: -1 } as Record<string, 1 | -1>)[e.key] ?? (e.key === ' ' ? (e.shiftKey ? -1 : 1) : 0)
        if (!d) return
        if (moving) { e.preventDefault(); return }
        const to = target(d)
        if (to === null) return
        e.preventDefault()
        go(to)
      }) as EventListener)
    }
    if (desk) {
      if (document.readyState === 'complete') start()
      else on(window, 'load', start, { once: true })
    }

    // home.js — the film plays from its own tag on every screen (Roma 570-571), unless calm or saving data; the button pauses it.
    const v = root.querySelector<HTMLVideoElement>('.hero video')
    const b = root.querySelector<HTMLButtonElement>('.pp')
    if (v && b) {
      const auto = !calm && !conn?.saveData
      let held = !auto
      let started = auto
      const say = () => { b.classList.toggle('off', v.paused); b.setAttribute('aria-label', (v.paused ? b.dataset.play : b.dataset.pause) ?? '') }
      const go = () => { started = true; v.play().catch(() => {}) }
      on(v as unknown as HTMLElement, 'play', say)
      on(v as unknown as HTMLElement, 'pause', say)
      on(v as unknown as HTMLElement, 'playing', () => v.classList.add('on'), { once: true })
      b.hidden = false
      say()
      b.onclick = () => { held = !v.paused; if (held) v.pause(); else go() }
      // A soft navigation does not run the tag's script: the island plays it then.
      if (!v.paused) v.classList.add('on')
      else if (auto) go()
      const seen = new IntersectionObserver(([e]) => { if (started && !held) { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() } })
      seen.observe(v)
      off.push(() => { seen.disconnect(); v.pause(); b.onclick = null })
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
