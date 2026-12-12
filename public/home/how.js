// a computer only: the pointer calls a scene. .live while it is over the picture (the phone leans, small things move), .fly once and for good (what goes with the phone flies in and stays). While the page scrolls nothing moves. Without this file everything is simply there.
(() => {
  const root = document.querySelector('.dp')
  if (!root || !matchMedia('(hover:hover) and (min-width:68.01rem) and (prefers-reduced-motion:no-preference)').matches) return
  const S = [...root.querySelectorAll('.s')]; let roll = false, timer = 0, at = null
  const call = (s) => s.classList.add('live', 'fly'), rest = (s) => { s.classList.remove('live'); s.style.setProperty('--mx', '0'); s.style.setProperty('--my', '0') }
  // the page has settled: the picture is looked for under the last place of the pointer, not by :hover (it is stale when the page moved under a still pointer)
  const settle = () => { clearTimeout(timer); roll = false; root.classList.remove('roll'); const v = at && document.elementFromPoint(at[0], at[1])?.closest('.v'); for (const s of S) v && s.contains(v) ? call(s) : rest(s) }
  addEventListener('scroll', () => { if (!roll) { roll = true; root.classList.add('roll'); for (const s of S) s.classList.remove('live') } clearTimeout(timer); timer = setTimeout(settle, 150) }, { passive: true }); addEventListener('scrollend', settle)
  addEventListener('pointermove', (e) => { at = [e.clientX, e.clientY] }, { passive: true })
  for (const s of S) { const v = s.querySelector('.v'); if (!v) continue
    v.addEventListener('pointerenter', () => roll || call(s)); v.addEventListener('pointerleave', () => roll || rest(s))
    v.addEventListener('pointermove', (e) => { if (roll) return; call(s); s.style.setProperty('--mx', ((e.clientX / innerWidth - 0.5) * 2).toFixed(3)); s.style.setProperty('--my', ((e.clientY / innerHeight - 0.5) * 2).toFixed(3)) }, { passive: true }) }
})()
