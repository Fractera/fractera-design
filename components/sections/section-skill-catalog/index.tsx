// @local — the home's list of design skills (step 3): one card per skill, drawn from page data that `npm run skills:sync` writes.
import { H2, Lead } from '@/components/ui/typography'
import { CatalogList } from '@/components/catalog/skill-catalog-list.client'

export type CatalogItem = { name: string; by: string; href: string; ready: boolean; note?: string; stars?: number; repo?: string }
export type Shape = { title?: string; note?: string; items: CatalogItem[] }

// Every skill of the Mini App's list, previews first (Roma, Telegram 47): a card — the star (the visitor's browser), the name (the card's
// one link: the whole card opens the skill, and search engines read the names as the site's map of skills), GitHub stars with the
// repository's link, and «Preview» when a preview exists. The sort on top re-orders the cards in the browser (Telegram 50).
export function SkillCatalog({ title = 'All design skills', note, items }: Shape) {
  const ready = items.filter((i) => i.ready).length
  return (
    <section data-block="sk1ca" aria-labelledby="skills-t" className="mx-auto w-full max-w-6xl px-6 py-10">
      <div data-block="sk1cb" className="mb-6 flex flex-col gap-2">
        <H2 data-block="sk1cc" id="skills-t">{title}</H2>
        <Lead data-block="sk1cd">{note ?? `${items.length} skills · ${ready} with a live design preview`}</Lead>
      </div>
      <CatalogList items={items} />
    </section>
  )
}

export { SkillCatalog as Section }
export { markdown } from './markdown'
