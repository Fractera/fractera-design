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

    // how.js — the phones lean to the pointer while the page stands still; a scene opens when it has settled in view, after load.
    const S = [...root.querySelectorAll<HTMLElement>('.s')]
    // Scenes the visitor already sees open at once; after the scroll settles only those whose picture is at least 60 % in view.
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
      // A scene's motion starts after the scroll has settled (Roma 549): on scrollend, or 150 ms without a scroll event where the browser
      // has no scrollend.
      // While the page scrolls nothing in a scene moves (Roma 592: two motions at once, the heavy 3D objects cannot keep up): no
      // scroll-linked lean at all (--p stays 0 — a snapped scene stands centered, where it was 0 anyway), no pointer tilt until it settles.
      let rest = 0
      let scrolling = false
      const settle = () => { clearTimeout(rest); scrolling = false; openSeen(true) }
      on(window, 'scrollend', settle)
      on(window, 'scroll', () => { scrolling = true; clearTimeout(rest); rest = window.setTimeout(settle, 150) }, { passive: true })
      off.push(() => clearTimeout(rest))
      // Native scroll snap (Roma 590: the scripted paging fought the Mac trackpad): the island only says which scenes fit — overflow at
      // most 20 % of the room under the header lands centered, a taller one snaps at its start and scrolls inside; HOME_SNAP_CSS does
      // the rest, and only the browser moves the page.
      const html = document.documentElement
      const fit = () => {
        const head = document.querySelector<HTMLElement>('[data-project-header]')?.getBoundingClientRect().height ?? 0
        const room = innerHeight - head
        html.style.scrollPaddingTop = `${head}px`
        for (const s of S) s.dataset.snap = s.offsetHeight - room <= room * 0.2 ? 'center' : 'start'
      }
      fit()
      root.classList.add('snap')
      on(window, 'resize', fit, { passive: true })
      off.push(() => { root.classList.remove('snap'); html.style.scrollPaddingTop = ''; for (const s of S) delete s.dataset.snap })
      on(root, 'pointermove', ((e: PointerEvent) => {
        if (scrolling) return
        const s = (e.target as HTMLElement).closest?.<HTMLElement>('.s')
        if (!s) return
        s.style.setProperty('--mx', ((e.clientX / innerWidth - 0.5) * 2).toFixed(3))
        s.style.setProperty('--my', ((e.clientY / innerHeight - 0.5) * 2).toFixed(3))
      }) as EventListener, { passive: true })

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
