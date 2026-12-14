// @local — «Add your skill to the collection» before the questions of every skill page (step 3-16; Roma 752, 2026-12-14: «раздел добавить собственный навык можно пробросить перед блоком вопрос ответ на все страницы»; spec from-core/cta/SPEC-2.md).
import { Plus, Send } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { H2, H3, P } from '@/components/ui/typography'
import { cn } from '@/lib/utils'
import { addSkillWords } from '@/lib/showcase/cta'
import { ShowcaseCopyLine } from './showcase-copy-line.client'

// The look is the home's section (.skadd of the package's home.css), the same on the home and on every skill page: a night-blue card with a
// green and a red glow, the red Telegram button, four numbered steps. Its colours are the home's, not this element's tokens. Phones: one
// column, the button full width; nothing moves (the button's hover only on a computer wider than 68rem), nothing fixed or sticky.

export function ShowcaseAddSkill({ lang }: { lang: string }) {
  const w = addSkillWords(lang)
  const [name, link] = w.code.split('](')
  return (
    <section
      id="add-skill"
      aria-labelledby="add-skill-t"
      data-showcase-add-skill=""
      className="mt-6 grid grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-12 rounded-[32px] p-[52px] text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.16),0_40px_80px_-40px_rgb(0_0_0/0.8)] [background-image:radial-gradient(90%_120%_at_100%_0%,rgb(16_185_129/0.2),transparent_55%),radial-gradient(80%_110%_at_0%_100%,rgb(209_32_58/0.22),transparent_60%),linear-gradient(#2c2a6b,#191a4b)] max-[68rem]:grid-cols-[minmax(0,1fr)] max-[68rem]:gap-8 max-[44rem]:rounded-[26px] max-[44rem]:px-5 max-[44rem]:py-7"
      data-block="q3c20">
      <div className="min-w-0" data-block="q3c21">
        <div className="inline-flex items-center gap-2.5 text-[0.9688rem] font-medium text-white" data-block="q3c22">
          <span className="grid size-8 place-items-center rounded-[10px] bg-[#10b981] text-white">
            <Plus aria-hidden className="size-[18px]" strokeWidth={2.6} />
          </span>
          {w.kicker}
        </div>
        <H2 id="add-skill-t" className="mt-5 mb-4 text-[3.25rem] leading-none font-extrabold tracking-[-0.042em] text-white md:text-[3.25rem] max-[44rem]:text-[2.25rem] max-[44rem]:tracking-[-0.04em]">{w.title}</H2>
        <P className="mt-0 mb-[30px] text-[1.125rem] leading-[1.55] text-white/80 md:text-[1.125rem] max-[44rem]:text-[1.0313rem]">{w.lead}</P>
        <a
          href={w.href}
          target="_blank"
          rel="noopener"
          className={cn(
            buttonVariants({ variant: 'bare', size: 'bare' }),
            'min-h-[58px] gap-3 rounded-[18px] border-0 bg-[#d1203a] px-7 text-[1.125rem] font-semibold text-white no-underline shadow-[0_20px_36px_-14px_rgb(209_32_58/0.7)] transition-none active:not-aria-[haspopup]:translate-y-0 [&_svg:not([class*=size-])]:size-5 [@media(hover:hover)_and_(min-width:68rem)]:hover:bg-[#b3122f] max-[44rem]:w-full max-[44rem]:px-[18px] max-[44rem]:text-base max-[44rem]:whitespace-nowrap max-[22.4375rem]:h-auto max-[22.4375rem]:gap-2 max-[22.4375rem]:px-3.5 max-[22.4375rem]:py-2.5 max-[22.4375rem]:text-center max-[22.4375rem]:whitespace-normal',
          )}
        >
          {w.cta}
          <Send aria-hidden strokeWidth={2.4} />
        </a>
        <P className="mt-3.5 mb-0 text-[0.9063rem] leading-[1.5] text-white/65 md:text-[0.9063rem]">{w.note}</P>
      </div>
      <ol className="m-0 grid min-w-0 list-none gap-3 p-0" data-block="q3c23">
        {w.steps.map(([title, text], i) => (
          <li key={i} className="grid grid-cols-[40px_minmax(0,1fr)] gap-4 rounded-[20px] bg-white/[0.06] px-5 py-[18px] max-[44rem]:grid-cols-[34px_minmax(0,1fr)] max-[44rem]:gap-3 max-[44rem]:p-4 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]" data-block="q3c24">
            <b className="grid size-10 place-items-center rounded-xl max-[44rem]:size-[34px] max-[44rem]:text-[0.9375rem] bg-[linear-gradient(#fff6e4,#ffd9a4)] text-[1.0625rem] font-bold text-[#4a1020]">{i + 1}</b>
            <div className="min-w-0" data-block="q3c25">
              <H3 className="mt-0.5 mb-1 text-[1.125rem] leading-[1.3] font-semibold text-white md:text-[1.125rem]">{title}</H3>
              <P className="m-0 text-[0.9688rem] leading-[1.5] text-white/75 md:text-[0.9688rem]">{text}</P>
              {i === 0 && link && (
                <div className="mt-2.5 flex min-w-0 items-stretch gap-2 max-[44rem]:-ml-[46px] max-[22.4375rem]:flex-wrap" data-block="q3c27">
                  <code className="block min-w-0 flex-1 rounded-[10px] bg-[rgb(6_9_25/0.6)] px-3 py-2.5 font-mono text-[0.875rem] leading-[1.4] text-[#bbf7d0] [overflow-wrap:anywhere] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)] tracking-[0] max-[44rem]:px-1.5 max-[44rem]:py-2.5 max-[44rem]:text-[0.7188rem] max-[24.3125rem]:px-1 max-[24.3125rem]:text-[0.6875rem] max-[22.4375rem]:basis-full">
                    {name}]<wbr />({link}
                  </code>
                  <ShowcaseCopyLine text={w.code} label={w.copy} done={w.copied} />
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
