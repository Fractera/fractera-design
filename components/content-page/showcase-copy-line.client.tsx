'use client'
// @local — the copy button of the README line in «Add your skill» on every skill page (Roma 771, 2026-12-14; the home has the same in the package's search.js).
import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'

/** Shown only when a script runs (nothing is drawn on the server); the icon turns into a check for 1.8 s and the label says «copied». */
export function ShowcaseCopyLine({ text, label, done }: { text: string; label: string; done: string }) {
  const [on, setOn] = useState(false)
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => { setOn(true); return () => clearTimeout(timer.current) }, [])
  if (!on) return null
  const copy = async () => {
    try { await navigator.clipboard.writeText(text) } catch {
      const a = document.createElement('textarea'); a.value = text; document.body.append(a); a.select(); document.execCommand('copy'); a.remove()
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1800)
  }
  return (
    <Button
      type="button"
      variant="bare"
      size="bare"
      onClick={copy}
      aria-label={copied ? done : label}
      className="w-[42px] flex-none max-[22.4375rem]:h-[42px] max-[22.4375rem]:w-full rounded-[10px] bg-white/12 text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.16)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#ffd9a4] [@media(hover:hover)]:hover:bg-white/20"
      data-block="q3c26">
      {copied ? <Check aria-hidden className="size-[18px] text-[#bbf7d0]" strokeWidth={2.4} /> : <Copy aria-hidden className="size-[18px]" strokeWidth={2} />}
    </Button>
  )
}
