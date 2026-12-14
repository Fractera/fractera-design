// The film of the first screen starts from its own tag (build.mjs, film()); here are its button and its rest out of sight. The library: sorting, your stars.
(() => {
  const root = document.querySelector('.dp.home'); if (!root) return
  const v = root.querySelector('.hero video'), b = root.querySelector('.pp')
  if (v) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData // the film plays by itself on every screen (Roma 571)
    let held = calm
    const say = () => { b.classList.toggle('off', v.paused); b.setAttribute('aria-label', v.paused ? b.dataset.play : b.dataset.pause) }
    const go = () => v.play().catch(() => {})
    for (const e of ['play', 'pause']) v.addEventListener(e, say)
    v.addEventListener('playing', () => v.classList.add('on'))
    if (!v.paused && v.readyState > 2) v.classList.add('on') // it began before this script came
    b.hidden = false; b.onclick = () => { held = !v.paused; held ? v.pause() : go() }
    if (!held && v.paused) go() // came here without a full load of the page: the tag's own script did not run
    say()
    new IntersectionObserver(([e]) => { if (!held) e.isIntersecting ? go() : v.pause() }).observe(v)
  }
  root.classList.add('ready')
  const grid = root.querySelector('.grid'), all = [...grid.children], KEY = 'design-stars'
  let mine = new Set(); try { mine = new Set(JSON.parse(localStorage.getItem(KEY)) ?? []) } catch {}
  let sort = 'added'
  const paint = () => {
    const at = (c) => +c.dataset.i, is = (c) => mine.has(c.dataset.id)
    const by = { added: (a, z) => at(a) - at(z), mine: (a, z) => is(z) - is(a) || at(a) - at(z), gh: (a, z) => z.dataset.gh - a.dataset.gh || at(a) - at(z) }[sort]
    grid.append(...all.sort(by)); root.querySelector('.none').hidden = !(sort === 'mine' && !mine.size)
    for (const c of all) { const x = c.querySelector('.my'); x.setAttribute('aria-pressed', is(c)) }
    for (const s of root.querySelectorAll('.sel button')) s.setAttribute('aria-pressed', s.dataset.sort === sort)
  }
  root.querySelector('.sel').addEventListener('click', (e) => { const s = e.target.closest('[data-sort]'); if (!s) return; sort = s.dataset.sort; paint()
    if (/^#sk-p([2-9]|\d\d)/.test(location.hash)) location.replace('#sk-p1') }) // a new order starts on page 1 (Roma 774); replace() moves :target without a history step
  grid.addEventListener('click', (e) => { const x = e.target.closest('.my'); if (!x) return; const id = x.parentElement.dataset.id; mine.has(id) ? mine.delete(id) : mine.add(id); try { localStorage.setItem(KEY, JSON.stringify([...mine])) } catch {} x.setAttribute('aria-pressed', mine.has(id)) })
  root.querySelector('.th2').onclick = () => document.documentElement.classList.toggle('dark')
  paint()
})()
