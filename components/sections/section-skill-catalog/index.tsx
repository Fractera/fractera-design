// @local — the home's list of design skills (step 3): one link per skill, drawn from page data that `npm run skills:sync` writes.
import Link from 'next/link'
import { H2, Lead } from '@/components/ui/typography'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { StarToggle } from '@/components/favorites/star-toggle.client'

export type CatalogItem = { name: string; by: string; href: string; ready: boolean; note?: string }
export type Shape = { title?: string; note?: string; items: CatalogItem[] }

// Every skill of the Mini App's list, in its order (Roma, Telegram 37): a card — the star (the visitor's browser), the name, «Open skill»
// (a plain link, read by search engines as the site's map of skills) and the «Preview» badge when a preview exists.
export function SkillCatalog({ title = 'All design skills', note, items }: Shape) {
  const ready = items.filter((i) => i.ready).length
  return (
    <section data-block="sk1ca" aria-labelledby="skills-t" className="mx-auto w-full max-w-6xl px-6 py-10">
      <div data-block="sk1cb" className="mb-8 flex flex-col gap-2">
        <H2 data-block="sk1cc" id="skills-t">{title}</H2>
        <Lead data-block="sk1cd">{note ?? `${items.length} skills · ${ready} with a live design preview`}</Lead>
      </div>
      <ul data-block="sk1ce" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((i) => (
          <li data-block="sk1cf" key={i.href} className="flex h-full flex-col gap-2 rounded-xl border border-border bg-card p-4">
            <span data-block="sk1cg" className="flex items-start justify-between gap-2">
              <span data-block="sk1ch" className="pt-1 text-base font-semibold text-foreground">{i.name}</span>
              <StarToggle id={i.href} name={i.name} />
            </span>
            <span data-block="sk1cj" className="text-xs text-muted-foreground">{i.by}</span>
            {i.note && <span data-block="sk1ck" className="line-clamp-3 text-sm text-muted-foreground">{i.note}</span>}
            <span data-block="sk1cl" className="mt-auto flex items-center justify-between gap-2 pt-2">
              <Link href={i.href} className={buttonVariants({ variant: 'outline', size: 'sm' })}>Open skill<span className="sr-only">: {i.name}</span></Link>
              {i.ready && <Badge data-block="sk1ci">Preview</Badge>}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export { SkillCatalog as Section }
export { markdown } from './markdown'
