// @local — the home's three buttons on every skill page (step 3-15; Roma 743, 2026-12-13: «давай обнови все страницы»; spec from-core/cta/SPEC.md).
import { ArrowRight, Palette } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { H2, P } from '@/components/ui/typography'
import { cn } from '@/lib/utils'
import { ctaWords, type CtaWords } from '@/lib/showcase/cta'

// The look is the core's drawing (SPEC.md, «The look»): the home's red button, two quiet ones, a dark card with two glows. Its colours are
// the home's own, not this element's tokens — the buttons must look the same on the home, the skill pages and the previews. On the page's
// own ground the quiet buttons take the foreground token, so they stay readable by day too; inside the dark card they are white.
// Phones: nothing moves (no transition, no press shift, hover only on a computer wider than 68rem), nothing fixed or sticky.

const BASE =
  'min-h-14 gap-2.5 rounded-[18px] border-0 px-6 text-[1.0938rem] font-semibold no-underline whitespace-nowrap transition-none active:not-aria-[haspopup]:translate-y-0 [&_svg:not([class*=size-])]:size-5 [@media(hover:hover)_and_(min-width:68rem)]:hover:brightness-110'
const RED = 'bg-[#d1203a] text-white shadow-[0_20px_36px_-14px_rgb(209_32_58/0.7)]'
const QUIET_PAGE = 'bg-foreground/10 text-foreground ring-[1.5px] ring-inset ring-foreground/35'
const QUIET_CARD = 'bg-white/10 text-white ring-[1.5px] ring-inset ring-white/35'

/** The home's GitHub mark (from-core/home/parts/1-hero, the hero's third button). */
function GithubMark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[23px]">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

/** The three buttons. `place` decides the phone layout: top — red full width, then «how» beside a 56 px GitHub square; end — all three full width, GitHub with its label. */
function Group({ w, place }: { w: CtaWords; place: 'top' | 'end' }) {
  const quiet = place === 'top' ? QUIET_PAGE : QUIET_CARD
  const btn = (look: string) => cn(buttonVariants({ variant: 'bare', size: 'bare' }), BASE, look)
  return (
    <div
      data-showcase-cta={place}
      className={cn(
        'flex flex-wrap gap-3',
        place === 'top' ? 'max-[44rem]:grid max-[44rem]:grid-cols-[1fr_56px] max-[44rem]:gap-2.5' : 'max-[44rem]:flex-col max-[44rem]:gap-2.5',
      )}
      data-block={place === 'top' ? 'q3c00' : 'q3c01'}>
      <a href={w.chooseHref} className={cn(btn(RED), 'max-[44rem]:w-full', place === 'top' && 'max-[44rem]:col-span-full')}>
        {w.choose}
        <ArrowRight aria-hidden strokeWidth={2.4} />
      </a>
      <a href={w.howHref} className={cn(btn(quiet), 'max-[44rem]:w-full')}>
        {w.how}
      </a>
      <a
        href={w.repoHref}
        target="_blank"
        rel="noopener"
        aria-label={w.code}
        className={cn(btn(quiet), 'w-14 px-0', place === 'end' && 'max-[44rem]:w-full max-[44rem]:px-6')}
      >
        <GithubMark />
        {place === 'end' && <span className="hidden max-[44rem]:inline">{w.code}</span>}
      </a>
    </div>
  )
}

/** Under the author line of a skill page, above the header's divider. */
export function ShowcaseCtaTop({ lang }: { lang: string }) {
  return <div className="mt-2" data-block="q3c02"><Group w={ctaWords(lang)} place="top" /></div>
}

/** The end card, before the back link: kicker, the question, the home's lead, the three buttons. */
export function ShowcaseCtaEnd({ lang }: { lang: string }) {
  const w = ctaWords(lang)
  return (
    <aside
      data-showcase-cta-card=""
      className="relative mt-14 overflow-hidden rounded-[28px] bg-[#0d1526] bg-[radial-gradient(120%_140%_at_85%_0%,rgb(209_32_58/0.30),transparent_55%),radial-gradient(90%_120%_at_0%_100%,rgb(124_58_237/0.30),transparent_60%)] px-10 pt-10 pb-11 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)] max-[44rem]:rounded-[22px] max-[44rem]:px-5 max-[44rem]:pt-7 max-[44rem]:pb-6"
      data-block="q3c03">
      <div className="inline-flex items-center gap-[9px] text-[0.9rem] font-semibold tracking-[0.01em] text-[#e2e8f0]" data-block="q3c04">
        <span className="grid size-7 place-items-center rounded-[9px] bg-[rgb(168_85_247/0.22)] text-[#e9d5ff] shadow-[inset_0_0_0_1px_rgb(192_132_252/0.45)]" data-block="q3c05">
          <Palette aria-hidden className="size-4" strokeWidth={2} />
        </span>
        {w.kicker}
      </div>
      <H2 className="mt-[18px] mb-2.5 text-[clamp(1.75rem,3.2vw,2.5rem)] md:text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.12] font-bold tracking-[-0.01em] text-white">{w.ask}</H2>
      <P className="mt-0 mb-[22px] max-w-[40rem] text-[1.0625rem] md:text-[1.0625rem] leading-[1.6] text-[#cbd5e1]">{w.lead}</P>
      <Group w={w} place="end" />
    </aside>
  )
}
