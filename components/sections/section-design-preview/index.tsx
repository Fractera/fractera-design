// @local — the design part of a skill page (step 3): the preview stays out of the page's HTML until the visitor asks for it.
import { EmptyState } from '@/components/ui/empty-state'
import { DesignPreviewToggle } from '@/components/media/design-preview.client'

export type Shape = { name: string; page?: string; shot?: string }

// 🔒 WHY AN IFRAME, AND ONLY ON PRESS (Roma 2026-12-12, Telegram 24: «дизайнерскую часть страницы нужно заблокировать индексацию»).
// Every preview is the same sample landing in another style: indexed with the description it would make all skill pages look alike to a
// search engine. The preview lives on its own address under `X-Robots-Tag: noindex` (next.config.ts), and this page does not even
// name it in an iframe until the press — Google does not index a noindex page embedded in another, and here it is not embedded at all.
export function DesignPreview({ name, page }: Shape) {
  return (
    <section data-block="dp1aa" aria-label={`${name} design preview`} className="mx-auto mt-10 w-full">
      {page ? (
        <DesignPreviewToggle name={name} page={page} />
      ) : (
        <EmptyState data-block="dp1ab" title="Design coming soon" hint={`The ${name} preview has not been built yet. Every skill gets its own — one at a time.`} />
      )}
    </section>
  )
}

export { DesignPreview as Section }
export { markdown } from './markdown'
