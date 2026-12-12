'use client'
// @local — the wide «View design» button of a skill page and the preview it unfolds below (step 3).
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function DesignPreviewToggle({ name, page }: { name: string; page: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div data-block="dp1ac" className="flex flex-col gap-3">
      <Button data-block="dp1ad" size="lg" className="h-16 w-full text-lg" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {open ? 'Hide design' : 'View design'}
      </Button>
      {open && (
        <div data-block="dp1ae" className="flex flex-col gap-2">
          <iframe data-block="dp1af" src={page} title={`${name} — design preview`} className="h-[85vh] w-full rounded-xl border border-border bg-background" />
          <a data-block="dp1ag" href={page} target="_blank" rel="noopener nofollow" className="self-end text-sm text-muted-foreground underline-offset-4 hover:underline">
            Open full screen ↗
          </a>
        </div>
      )}
    </div>
  )
}
