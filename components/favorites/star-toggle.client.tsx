'use client'
// @local — the star of a design-skill card (step 3-6, Roma 2026-12-12, Telegram 37): the visitor marks the designs they like; kept in
// their own browser (localStorage), nothing leaves it. Press once — on, press again — off; every card on the page follows at once.
import { useSyncExternalStore } from 'react'
import { Star } from 'lucide-react'
import { Button } from '@/components/ui/button'

const KEY = 'designs:stars'
const EVENT = 'designs:stars-change'
const EMPTY = '[]'

const read = (): string => {
  try { return localStorage.getItem(KEY) ?? EMPTY } catch { return EMPTY }
}
const subscribe = (cb: () => void) => {
  window.addEventListener('storage', cb)
  window.addEventListener(EVENT, cb)
  return () => { window.removeEventListener('storage', cb); window.removeEventListener(EVENT, cb) }
}
const parse = (raw: string): string[] => {
  try { const v = JSON.parse(raw); return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [] } catch { return [] }
}

/** The ids the visitor starred (step 3-7: the catalog's «My stars» sort). The server and the first paint see none. The raw string is
 *  the snapshot (a stable value between changes); the caller parses it. */
export function useStarsRaw(): string {
  return useSyncExternalStore(subscribe, read, () => EMPTY)
}
export const parseStars = parse

export function StarToggle({ id, name }: { id: string; name: string }) {
  // The server and the first paint see no stars; the browser's list arrives right after hydration.
  const on = parse(useStarsRaw()).includes(id)
  const toggle = () => {
    const list = parse(read())
    const next = on ? list.filter((x) => x !== id) : [...list, id]
    try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* storage closed (private mode): the star stays as it was */ }
    window.dispatchEvent(new Event(EVENT))
  }
  return (
    <Button
      data-block="st1aa"
      variant="ghost"
      size="icon"
      aria-pressed={on}
      aria-label={on ? `Remove the star from ${name}` : `Star ${name}`}
      onClick={toggle}
      className="shrink-0"
    >
      <Star data-block="st1ab" className={on ? 'fill-primary text-primary' : 'text-muted-foreground'} />
    </Button>
  )
}
