'use client'
// @local — the life of the showcase's home (step 3-11): the package's how.js and home.js as one island, so a soft navigation back to the
// home wakes them again and leaving it removes every listener. Without it the page is whole: all cards seen, the poster stands.
import { useEffect } from 'react'

const KEY = 'design-stars'
const OLD = 'designs:stars'
const DESK = '(hover:hover) and (min-width:68.01rem)'

export function HomeIsland({ searchSrc }: { searchSrc?: string }) {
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

    // how.js, Roma 594: «анимация срабатывает только тогда когда курсор мыши попадает на изображение … пока мы прокручиваем картинки
    // статические … без зависимости от позиционирования». Every scene always stands in its final picture: the island never adds `js`,
    // so how.css hides or offsets nothing, and no scroll position, settling or visibility gives anything. A scene comes alive only while
    // the pointer is over its picture (.v): `live` plays its micro-animations (how.css) and the phone leans to the pointer;
    // leaving it eases the lean back to rest. While the page scrolls nothing starts (the browser's snap stays).
    const S = [...root.querySelectorAll<HTMLElement>('.s')]
    const start = () => {
      // Roma 611, 613: what goes with a phone flies in on the first hover and stays — `fly` is given once and never taken back (how.css
      // hides it until then, on a computer only). While the page scrolls `.dp.home` carries `roll`, which holds a flight still.
      let rest = 0
      let scrolling = false
      let at: [number, number] | null = null
      const wake = (s: HTMLElement) => s.classList.add('live', 'fly')
      const calmDown = (s: HTMLElement) => { s.classList.remove('live'); s.style.setProperty('--mx', '0'); s.style.setProperty('--my', '0') }
      const settle = () => {
        clearTimeout(rest)
        scrolling = false
        root.classList.remove('roll')
        // The picture under the last place of the pointer, not `:hover` — it is stale when the page moved under a still pointer.
        const v = at && document.elementFromPoint(at[0], at[1])?.closest('.v')
        for (const s of S) { if (v && s.contains(v)) wake(s); else calmDown(s) }
      }
      on(window, 'scrollend', settle)
      on(window, 'pointermove', ((e: PointerEvent) => { at = [e.clientX, e.clientY] }) as EventListener, { passive: true })
      on(window, 'scroll', () => {
        // The micro-animations stop at once; the lean stays frozen until the page stands still, so no transition runs during the scroll.
        if (!scrolling) { root.classList.add('roll'); for (const s of S) s.classList.remove('live') }
        scrolling = true
        clearTimeout(rest)
        rest = window.setTimeout(settle, 150)
      }, { passive: true })
      off.push(() => { clearTimeout(rest); root.classList.remove('roll') })
      for (const s of S) {
        const v = s.querySelector<HTMLElement>('.v')
        if (!v) continue
        on(v, 'pointerenter', () => { if (!scrolling) wake(s) })
        on(v, 'pointerleave', () => { if (!scrolling) calmDown(s) })
        on(v, 'pointermove', ((e: PointerEvent) => {
          if (scrolling) return
          wake(s)
          s.style.setProperty('--mx', ((e.clientX / innerWidth - 0.5) * 2).toFixed(3))
          s.style.setProperty('--my', ((e.clientY / innerHeight - 0.5) * 2).toFixed(3))
        }) as EventListener, { passive: true })
      }
      off.push(() => { for (const s of S) { s.classList.remove('live'); s.style.removeProperty('--mx'); s.style.removeProperty('--my') } })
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

    // The library: the sort and the visitor's stars (kept in this browser). Pages of 20 need no script (pages.ts, step 3-16).
    const grid = root.querySelector<HTMLElement>('.grid')
    const sel = root.querySelector<HTMLElement>('.sel')
    if (grid && sel) {
      const all = [...grid.children] as HTMLElement[]
      let mine = new Set<string>()
      try { mine = new Set(JSON.parse(localStorage.getItem(KEY) ?? '[]') ?? []) } catch {}
      // The stars given on the earlier catalog (step 3-6, key `designs:stars`, the same skill-page addresses) come along once.
      try { for (const id of JSON.parse(localStorage.getItem(OLD) ?? '[]') ?? []) if (typeof id === 'string') mine.add(id); if (localStorage.getItem(OLD) !== null) { localStorage.setItem(KEY, JSON.stringify([...mine])); localStorage.removeItem(OLD) } } catch {}
      // The first button flips (step 3-17): oldest first ↔ newest first; nothing stored, oldest at the start. The package names it «added».
      let sort = 'added'
      let dir: 'old' | 'new' = 'old'
      const flip = sel.querySelector<HTMLElement>('[data-sort="added"]')
      const isLive = (c: HTMLElement) => c.dataset.made !== undefined
      const at = (c: HTMLElement) => +(c.dataset.i ?? 0)
      const is = (c: HTMLElement) => (mine.has(c.dataset.id ?? '') ? 1 : 0)
      const gh = (c: HTMLElement) => +(c.dataset.gh ?? -1)
      const paint = () => {
        const by: Record<string, (a: HTMLElement, z: HTMLElement) => number> = {
          added: (a, z) => (dir === 'old' || !isLive(a) || !isLive(z) ? at(a) - at(z) : at(z) - at(a)),
          mine: (a, z) => is(z) - is(a) || at(a) - at(z),
          gh: (a, z) => gh(z) - gh(a) || at(a) - at(z),
        }
        grid.append(...all.sort(by[sort] ?? by.added))
        const none = root.querySelector<HTMLElement>('.none')
        if (none) none.hidden = !(sort === 'mine' && !mine.size)
        for (const c of all) c.querySelector('.my')?.setAttribute('aria-pressed', String(!!is(c)))
        for (const s of sel.querySelectorAll<HTMLElement>('button')) s.setAttribute('aria-pressed', String(s.dataset.sort === sort))
        if (flip) {
          const label = (dir === 'old' ? flip.dataset.old : flip.dataset.new) ?? ''
          const full = flip.querySelector('.sfull'), short = flip.querySelector('.sshort')
          if (full) full.textContent = label
          if (short) short.textContent = (dir === 'old' ? flip.dataset.oldS : flip.dataset.newS) ?? ''
          flip.setAttribute('aria-label', label)
          flip.dataset.dir = dir
        }
      }
      on(sel, 'click', (e) => {
        const s = (e.target as HTMLElement).closest<HTMLElement>('[data-sort]')
        if (!s) return
        const next = s.dataset.sort ?? 'added'
        // A click on the flip button while it is on turns the order; from another sort it comes back in the direction it had.
        if (next === 'added' && sort === 'added') dir = dir === 'old' ? 'new' : 'old'
        sort = next
        paint()
        // A new order starts on page 1 (Roma 774): replace() moves :target without a history step (pushState would not move it).
        if (/^#sk-p([2-9]|\d\d)/.test(location.hash)) location.replace('#sk-p1')
      })
      on(grid, 'click', (e) => {
        const x = (e.target as HTMLElement).closest<HTMLElement>('.my')
        if (!x) return
        const id = x.parentElement?.dataset.id ?? ''
        if (mine.has(id)) mine.delete(id)
        else mine.add(id)
        try { localStorage.setItem(KEY, JSON.stringify([...mine])) } catch {}
        x.setAttribute('aria-pressed', String(mine.has(id)))
      })
      paint()
    }
    // The search by name (Roma 751, step 3-16): the package's search.js, on every screen — phones too, it has no motion. It binds to the
    // library it finds once, so each mount gets a fresh tag: a soft navigation back to the home binds the new library as well. Without
    // it the field stays hidden (.srch-on is its own).
    if (searchSrc && !root.classList.contains('srch-on')) {
      const tag = document.createElement('script')
      tag.src = searchSrc
      tag.async = true
      document.body.append(tag)
      off.push(() => tag.remove())
    }
    return () => { for (const f of off) f(); root.classList.remove('ready') }
  }, [searchSrc])
  return null
}
