// The search by name of the library (Roma 751): it forgives typos, takes the name in Russian letters and in the wrong keyboard layout.
// All in the browser, no model and no server; tested on the 108 real names (data/main-agent/next-page/cta/fuzzy-test.mjs). No motion,
// so it runs on every screen; without it the field stays hidden. The hits keep their place in the page and get `order` by closeness;
// the pages of 20 step aside while a search is on (.q) and come back with the cross or Escape.
(() => {
  const root = document.querySelector('.dp.home'), cat = root?.querySelector('.cat'), field = cat?.querySelector('.srch input')
  if (!field) return
  const grid = cat.querySelector('.grid'), out = cat.querySelector('.srf'), x = cat.querySelector('.srx')
  const LAY = { й: 'q', ц: 'w', у: 'e', к: 'r', е: 't', н: 'y', г: 'u', ш: 'i', щ: 'o', з: 'p', ф: 'a', ы: 's', в: 'd', а: 'f', п: 'g', р: 'h', о: 'j', л: 'k', д: 'l', я: 'z', ч: 'x', с: 'c', м: 'v', и: 'b', т: 'n', ь: 'm' }
  const TR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'ch', ш: 'sh', щ: 'sch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya' }
  const norm = (t) => t.toLowerCase().replace(/[^a-z0-9]/g, '')
  const dl = (a, b) => { // Damerau–Levenshtein: a letter added, lost, changed or two swapped is one step
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 1; j <= b.length; j++) d[0][j] = j
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1)
    }
    return d[a.length][b.length]
  }
  const cards = [...grid.children].map((c) => { const nm = c.querySelector('h3')?.textContent ?? ''; return { c, words: [norm(nm), ...nm.split(/\s+/).map(norm)].filter(Boolean) } })
  const score = (q) => { // the closest distance over the name, its words and their beginnings, against the query as typed, transliterated and re-layouted
    const low = q.toLowerCase(), tl = (m) => [...low].map((ch) => m[ch] ?? TR[ch] ?? ch).join('')
    const qs = [...new Set([norm(low), norm(tl({})), norm(tl({ к: 'c' })), norm(tl({ к: 'c', ы: 'i', й: 'i' })), norm([...low].map((ch) => LAY[ch] ?? ch).join(''))].filter(Boolean))]
    return (card) => Math.min(...qs.flatMap((s) => card.words.flatMap((w) => [w, w.slice(0, s.length + 1)]).map((v) => (v.includes(s) && s.length >= 3 ? 0 : dl(s, v)) / Math.max(1, Math.floor(s.length / 3)))))
  }
  const esc = (t) => t.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch])
  const line = (n, q) => { const d = field.dataset, ru = document.documentElement.lang === 'ru'
    const key = !n ? 'none' : n === 1 || (ru && n % 10 === 1 && n % 100 !== 11) ? 'one' : ru && n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'few' : 'many'
    return d[key].replace('%N%', String(n)).replace('%Q%', esc(q)) }
  let t = 0
  const run = () => {
    const q = field.value.trim(); x.hidden = !q
    for (const k of cards) { k.c.classList.remove('hit'); k.c.style.order = '' }
    if (!q) { cat.classList.remove('q'); out.hidden = true; return }
    const s = score(q), hits = cards.map((k) => [k, s(k)]).filter(([, v]) => v <= 1).sort((a, b) => a[1] - b[1])
    hits.forEach(([k], i) => { k.c.classList.add('hit'); k.c.style.order = String(i - hits.length) })
    cat.classList.add('q'); out.innerHTML = line(hits.length, q); out.hidden = false
  }
  field.addEventListener('input', () => { clearTimeout(t); t = setTimeout(run, 90) })
  field.addEventListener('keydown', (e) => { if (e.key === 'Escape') { field.value = ''; run() } })
  x.addEventListener('click', () => { field.value = ''; run(); field.focus() })
  root.classList.add('srch-on')
})()
// The copy button of the README line (Roma 771): shown only when a script runs; the icon turns into a check, the label says «copied».
;(() => {
  for (const b of document.querySelectorAll('.skcopy')) {
    b.hidden = false
    b.addEventListener('click', async () => {
      const t = b.dataset.copy, label = b.getAttribute('aria-label')
      try { await navigator.clipboard.writeText(t) } catch { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); document.execCommand('copy'); a.remove() }
      b.classList.add('done'); b.setAttribute('aria-label', b.dataset.done); b.title = b.dataset.done
      setTimeout(() => { b.classList.remove('done'); b.setAttribute('aria-label', label); b.title = label }, 1800)
    })
  }
})()
