// @local — the showcase's home (step 3-11): the core's page approved by Roma on 2026-12-12 («Жду публикацию»), served as it was drawn.
import { preload } from 'react-dom'
import { brand } from '@/lib/brand'
import { PARTS } from './parts'
import words from './words.json'
import { cards, cardHtml, liveCount, LIVE, type Lang } from './cards'
import { HomeIsland } from './home-island.client'
import { blurred, filmTag, noHotfix, HOME_IMG_CSS, HOME_SNAP_CSS } from './home-html'
import { versioned } from '@/lib/showcase/versioned'
import { siteName } from '@/lib/showcase/site-name'
import { anchorsHtml, pagerHtml, pagesCss } from './pages'

// THE HOME IS THE CORE'S DRAWING, NOT OURS (RECIPE.md of from-core/home): its HTML parts (hero, story, library, recipe) stand here word
// for word, scoped under `.dp.home` by the package's how.css and home.css; only the cards are ours — this element's catalog in the
// package's card look — and every «108» is the number of those cards. The page is whole without JavaScript (all cards seen, the poster
// stands); the island adds the film, the sort, the stars and the scenes. `npm run home:import` brings a new package.
const COUNT = /(?<=[\s>])108(?=[\s<])/g
const DATE = '2026-12-12'

/**
 * The first sort button flips (step 3-17; Roma 758, 760; spec from-core/cta/SPEC-3.md, the core's fix of c58d0bb): the package draws it —
 * `data-sort="added"`, span.sfull (the full words) and span.sshort (the short ones, shown on a phone by its home.css; renamed from .lf/.ls, which collided with the story's .ls overlay — the core's fix of 2026-12-14), no icon.
 * Here it gets both states' words in data-* and its aria-label (the full words of the order shown); the island flips them.
 */
const attr = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
function flipButton(library: string, oldest: string, newest: string, short: [string, string]): string {
  const from = 'data-sort="added">'
  if (!library.includes(from)) throw new Error('the package has no sort button data-sort="added"')
  return library.replace(from, `data-sort="added" data-dir="old" data-old="${attr(oldest)}" data-new="${attr(newest)}" data-old-s="${attr(short[0])}" data-new-s="${attr(short[1])}" aria-label="${attr(oldest)}">`)
}

/** Each top container of the drawing gets its address for the «Live site» highlight. */
function addressed(html: string, from: number): string {
  let i = from
  return html.replace(/<(header|section|article) class="/g, (_m, tag) => `<${tag} data-block="h${(i++).toString(36).padStart(4, '0')}" class="`)
}

export async function ShowcaseHome({ lang }: { lang: string }) {
  const l: Lang = lang === 'ru' ? 'ru' : 'en'
  const part = PARTS[l]
  const w = (words as unknown as Record<Lang, { home: { metaTitle: string; metaText: string; film: string; cat: string; sorts: string[]; newest: string; short: [string, string] } }>)[l].home
  const all = cards(l)
  const n = String(all.length)
  const grid = all.map((c, i) => cardHtml(c, i, l)).join('')
  // The build-time pass (home-html.ts): the hotfix leaves, the film gets its own tag, every picture its blurred placeholder.
  const html = await blurred(filmTag(
    addressed(noHotfix(part.hero), 100) +
    addressed(part.story, 200) +
    addressed(flipButton(part.library, w.sorts[0], w.newest, w.short).replace('{{CARDS}}', grid).replace('{{ANCHORS}}', anchorsHtml(all.length)).replace('{{PAGER}}', pagerHtml(all.length, part.pager)), 300),
  ))
  const site = brand().siteUrl
  const at = (p: string) => (/^https?:/.test(p) ? p : `${site}${p}`)
  const poster = `/home/film/poster-${l}.webp`
  preload(poster, { as: 'image', type: 'image/webp', fetchPriority: 'high' })

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    // The package's title ends «| Fractera»; this site names itself (lib/showcase/site-name.ts; Roma 605).
    name: w.metaTitle.replace(/\s\|\s[^|]+$/, '') + ` | ${siteName(l)}`,
    description: w.metaText,
    url: `${site}/${l}`,
    inLanguage: l,
    mainEntity: {
      '@type': 'ItemList',
      name: w.cat.replace(COUNT, n),
      numberOfItems: all.length,
      itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: at(c.href), name: c.name })),
    },
    video: {
      '@type': 'VideoObject',
      name: w.film,
      description: w.metaText,
      thumbnailUrl: at(poster),
      contentUrl: at(`/home/film/loop-${l}.mp4`),
      uploadDate: DATE,
      duration: 'PT30S',
      inLanguage: l,
    },
  }

  return (
    <>
      <link rel="stylesheet" href={versioned('/home/how.css')} precedence="default" />
      <link rel="stylesheet" href={versioned('/home/home.css')} precedence="default" />
      <style href="home-img" precedence="default">{HOME_IMG_CSS + HOME_SNAP_CSS + pagesCss(all.length)}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <div className="dp home" data-block="hm001" dangerouslySetInnerHTML={{ __html: html.replace(COUNT, n).replace(LIVE, liveCount(all)) }} />
      <HomeIsland searchSrc={versioned('/home/search.js')} />
    </>
  )
}
