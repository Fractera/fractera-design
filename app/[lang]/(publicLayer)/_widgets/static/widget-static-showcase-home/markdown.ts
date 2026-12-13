import words from './words.json'
import { cards, liveCount, LIVE, type Lang } from './cards'
import { addSkillLine } from '@/lib/showcase/cta'

// The machine copy of the showcase's home (`/<lang>/index.md`, llms-full.txt): the same words the drawing shows, as plain Markdown —
// the first screen, the story step by step, the library with every card and its address, the recipe.
type Step = { k: string; t: string; how: string; gain: string; eg: string }
type W = {
  home: { title: string; sub: string; lead: string; open: string; code: string; cat: string; catLead: string; turn: string; turnText: string; live: string; made: { t: string; p: string; rows: [string, string][]; b: string; bt: string } }
  story: { how: string; gain: string; eg: string; open: { eg: string }; steps: Record<string, Step>; end: { title: string; text: string; free: string } }
}

// The open source the hero shows (Roma 596): the public Fractera repository, MIT — never this element's own, which is private.
const CODE = 'https://github.com/Fractera/web4-node-starter-kit'

export function markdown(lang: string): string {
  const l: Lang = lang === 'ru' ? 'ru' : 'en'
  const w = (words as unknown as Record<Lang, W>)[l]
  const all = cards(l)
  const n = (s: string) => s.replace(/(?<=\s|^)108(?=\s)/g, String(all.length)).replace(LIVE, liveCount(all))
  const out: string[] = [`# ${w.home.title}`, '', `## ${w.home.sub}`, '', n(w.home.lead), '', `**${w.home.open}.** [${w.home.code}](${CODE})`, '', `${w.story.eg} ${w.story.open.eg}`, '']
  for (const s of Object.values(w.story.steps)) {
    out.push(`## ${s.t}`, '', `*${s.k}*`, '', `**${w.story.how}.** ${s.how}`, '', `**${w.story.gain}.** ${s.gain}`, '', `**${w.story.eg}** ${s.eg}`, '')
  }
  out.push(`## ${w.story.end.title}`, '', w.story.end.text, '', w.story.end.free, '')
  out.push(`## ${n(w.home.cat)}`, '', n(w.home.catLead), '', `${w.home.turn} ${w.home.turnText}`, '')
  for (const c of all) out.push(`- [${c.name}](${c.href}) — ${c.by}${c.live ? ` · ${w.home.live}` : ''}${c.line ? `. ${c.line}` : ''}`)
  // Step 3-16 (SPEC-2 §3): how an author adds a skill — one line.
  out.push('', addSkillLine(lang))
  out.push('', `## ${w.home.made.t}`, '', w.home.made.p, '', ...w.home.made.rows.map(([a, b]) => `- **${a}:** ${b}`), '', `### ${w.home.made.b}`, '', w.home.made.bt, '')
  return out.join('\n')
}
