// @local — the home's list of design skills (step 3): one link per skill, drawn from page data that `npm run skills:sync` writes.
import Link from 'next/link'
import { H2, Lead } from '@/components/ui/typography'
import { Badge } from '@/components/ui/badge'

export type CatalogItem = { name: string; by: string; href: string; ready: boolean; note?: string }
export type Shape = { title?: string; note?: string; items: CatalogItem[] }

// Every skill of the Mini App's list, in its order. A skill with a preview says so; the rest say «Coming soon». The whole card is a
// plain link — no JavaScript, read by search engines as the site's map of skills.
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
          <li data-block="sk1cf" key={i.href}>
            <Link
              href={i.href}
              className="flex h-full flex-col gap-2 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <span data-block="sk1cg" className="flex items-start justify-between gap-3">
                <span data-block="sk1ch" className="text-base font-semibold text-foreground">{i.name}</span>
                <Badge data-block="sk1ci" variant={i.ready ? 'default' : 'outline'} className="shrink-0">{i.ready ? 'Preview' : 'Coming soon'}</Badge>
              </span>
              <span data-block="sk1cj" className="text-xs text-muted-foreground">{i.by}</span>
              {i.note && <span data-block="sk1ck" className="line-clamp-3 text-sm text-muted-foreground">{i.note}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export { SkillCatalog as Section }
export { markdown } from './markdown'
