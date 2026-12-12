'use client'
// @local — the island of the home's catalog section (`section-skill-catalog`): its sort and cards (step 3-7, Roma 2026-12-12, Telegram 47 and 50): previews first by default, the visitor's own
// stars, GitHub stars; the whole card opens the skill, the star and the GitHub link stay apart. The server renders the default order,
// so the page is read whole without JavaScript and by search engines; the sort only re-orders what is already there.
import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Star } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { ButtonGroup } from '@/components/ui/button-group'
import { StarToggle, parseStars, useStarsRaw } from '@/components/favorites/star-toggle.client'
import { cn } from '@/lib/utils'
import type { CatalogItem } from '@/components/sections/section-skill-catalog'

type Sort = 'previews' | 'mine' | 'github'
const SORTS: { id: Sort; label: string }[] = [
  { id: 'previews', label: 'Previews first' },
  { id: 'mine', label: 'My stars' },
  { id: 'github', label: 'GitHub stars' },
]
const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 })

export function CatalogList({ items }: { items: CatalogItem[] }) {
  const [sort, setSort] = useState<Sort>('previews')
  const starsRaw = useStarsRaw()
  const mine = useMemo(() => new Set(parseStars(starsRaw)), [starsRaw])

  // The items arrive in the default order (previews first, then the Mini App's order): every other sort is stable against it.
  const shown = useMemo(() => {
    const at = new Map(items.map((i, n) => [i.href, n]))
    const base = (a: CatalogItem, b: CatalogItem) => (at.get(a.href) ?? 0) - (at.get(b.href) ?? 0)
    if (sort === 'mine') return [...items].sort((a, b) => Number(mine.has(b.href)) - Number(mine.has(a.href)) || base(a, b))
    if (sort === 'github') return [...items].sort((a, b) => (b.stars ?? -1) - (a.stars ?? -1) || base(a, b))
    return items
  }, [items, sort, mine])

  return (
    <div data-block="sk2aa" className="flex flex-col gap-4">
      <div data-block="sk2ab" className="flex flex-wrap items-center justify-between gap-3">
        <span data-block="sk2ac" id="skills-sort" className="text-sm text-muted-foreground">Sort</span>
        <ButtonGroup data-block="sk2ad" aria-labelledby="skills-sort">
          {SORTS.map((s) => (
            <Button
              data-block="sk2ae"
              key={s.id}
              size="sm"
              variant={sort === s.id ? 'default' : 'outline'}
              aria-pressed={sort === s.id}
              onClick={() => setSort(s.id)}
            >
              {s.label}
            </Button>
          ))}
        </ButtonGroup>
      </div>
      {sort === 'mine' && mine.size === 0 && (
        <p data-block="sk2af" className="text-sm text-muted-foreground">No stars yet — press the star on the skills you like, and they come first here.</p>
      )}
      <ul data-block="sk1ce" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((i) => (
          <li
            data-block="sk1cf"
            key={i.href}
            className="relative flex h-full flex-col gap-2 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50 has-[a[data-card-link]:focus-visible]:ring-2 has-[a[data-card-link]:focus-visible]:ring-ring"
          >
            <span data-block="sk1cg" className="flex items-start justify-between gap-2">
              {/* The card's one link: its box covers the whole card (after:inset-0), the star and the GitHub link sit above it. */}
              <Link
                data-block="sk1ch"
                data-card-link=""
                href={i.href}
                className="pt-1 text-base font-semibold text-foreground outline-none after:absolute after:inset-0 after:rounded-xl after:content-['']"
              >
                {i.name}
              </Link>
              <span data-block="sk2ag" className="relative z-10">
                <StarToggle id={i.href} name={i.name} />
              </span>
            </span>
            <span data-block="sk1cj" className="text-xs text-muted-foreground">{i.by}</span>
            {i.note && <span data-block="sk1ck" className="line-clamp-3 text-sm text-muted-foreground">{i.note}</span>}
            <span data-block="sk1cl" className="mt-auto flex items-center justify-between gap-2 pt-2">
              {i.repo ? (
                <a
                  data-block="sk2ah"
                  href={i.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }), 'relative z-10 -ml-2 gap-1.5 text-muted-foreground')}
                >
                  {typeof i.stars === 'number' && (
                    <>
                      <Star data-block="sk2ai" aria-hidden className="size-3.5" />
                      <span data-block="sk2aj" className="tabular-nums">{compact.format(i.stars)}</span>
                    </>
                  )}
                  <span data-block="sk2ak">GitHub</span>
                  <span data-block="sk2al" className="sr-only">: {i.name}{typeof i.stars === 'number' ? `, ${i.stars.toLocaleString('en-US')} stars` : ''}</span>
                </a>
              ) : (
                <span data-block="sk2am" />
              )}
              {i.ready ? <Badge data-block="sk1ci">Preview</Badge> : <Badge data-block="sk2an" variant="outline">Coming soon</Badge>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
