// the phones lean a little after the scroll and the pointer; a scene opens when it comes into view. Without this file everything is simply there.
(() => {
  const root = document.querySelector('.dp')
  if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  root.classList.add('js')
  const S = [...root.querySelectorAll('.s')]
  const eye = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('on'); eye.unobserve(e.target) } }), { rootMargin: '-18% 0px -18% 0px' })
  S.forEach((s) => eye.observe(s))
  let want = 0
  const lean = () => { want = 0; const h = innerHeight; for (const s of S) { const r = s.getBoundingClientRect(); if (r.bottom > -200 && r.top < h + 200) s.style.setProperty('--p', Math.max(-1, Math.min(1, (r.top + r.height / 2 - h / 2) / h)).toFixed(3)) } }
  addEventListener('scroll', () => { want ||= requestAnimationFrame(lean) }, { passive: true }); lean()
  if (matchMedia('(hover: hover)').matches) root.addEventListener('pointermove', (e) => { const s = e.target.closest?.('.s'); if (!s) return; s.style.setProperty('--mx', ((e.clientX / innerWidth - 0.5) * 2).toFixed(3)); s.style.setProperty('--my', ((e.clientY / innerHeight - 0.5) * 2).toFixed(3)) }, { passive: true })
})()
