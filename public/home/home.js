// The film of the first screen: a light picture is there at once, the film comes after the page is ready and takes its place. The library: sorting, your stars.
(() => {
  const root = document.querySelector('.dp.home'); if (!root) return
  const v = root.querySelector('.hero video'), b = root.querySelector('.pp')
  if (v) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData
    let held = calm, ready = false
    const load = () => { if (ready) return; ready = true; for (const [x, t] of [['.av1.mp4', 'video/mp4; codecs="av01.0.05M.10"'], ['.mp4', 'video/mp4; codecs="avc1.64001f"']]) { const s = document.createElement('source'); s.src = v.dataset.film + x; s.type = t; v.append(s) } v.load() }
    const say = () => { b.classList.toggle('off', v.paused); b.setAttribute('aria-label', v.paused ? b.dataset.play : b.dataset.pause) }
    const go = () => { load(); v.play().catch(() => {}) }
    for (const e of ['play', 'pause']) v.addEventListener(e, say)
    v.addEventListener('playing', () => v.classList.add('on'), { once: true })
    b.hidden = false; b.classList.add('off'); b.onclick = () => { held = !v.paused; held ? v.pause() : go() }
    const soon = () => (window.requestIdleCallback ?? setTimeout)(() => { if (!held) go() })
    document.readyState === 'complete' ? soon() : addEventListener('load', soon, { once: true })
    new IntersectionObserver(([e]) => { if (ready && !held) e.isIntersecting ? v.play().catch(() => {}) : v.pause() }).observe(v)
  }
  root.classList.add('ready')
  const grid = root.querySelector('.grid'), all = [...grid.children], KEY = 'design-stars'
  let mine = new Set(); try { mine = new Set(JSON.parse(localStorage.getItem(KEY)) ?? []) } catch {}
  let sort = 'live'
  const paint = () => {
    const at = (c) => +c.dataset.i, is = (c) => mine.has(c.dataset.id)
    const by = { live: (a, z) => at(a) - at(z), mine: (a, z) => is(z) - is(a) || at(a) - at(z), gh: (a, z) => z.dataset.gh - a.dataset.gh || at(a) - at(z) }[sort]
    grid.append(...all.sort(by)); root.querySelector('.none').hidden = !(sort === 'mine' && !mine.size)
    for (const c of all) { const x = c.querySelector('.my'); x.setAttribute('aria-pressed', is(c)) }
    for (const s of root.querySelectorAll('.sel button')) s.setAttribute('aria-pressed', s.dataset.sort === sort)
  }
  root.querySelector('.sel').addEventListener('click', (e) => { const s = e.target.closest('[data-sort]'); if (s) { sort = s.dataset.sort; paint() } })
  grid.addEventListener('click', (e) => { const x = e.target.closest('.my'); if (!x) return; const id = x.parentElement.dataset.id; mine.has(id) ? mine.delete(id) : mine.add(id); try { localStorage.setItem(KEY, JSON.stringify([...mine])) } catch {} x.setAttribute('aria-pressed', mine.has(id)) })
  root.querySelector('.more').onclick = () => { grid.classList.add('all'); root.querySelector('.mo').hidden = true }
  root.querySelector('.th2').onclick = () => document.documentElement.classList.toggle('dark')
  paint()
})()
