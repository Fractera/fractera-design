import type { Shape } from './index'

// The list in the page's Markdown twin: one line per skill with its link.
export function markdown(section: Shape): string[] {
  return [
    `## ${section.title ?? 'All design skills'}`,
    section.items.map((i) => `- [${i.name}](${i.href}) — ${i.by}${i.ready ? ' · preview ready' : ' · preview coming soon'}${typeof i.stars === 'number' ? ` · ${i.stars.toLocaleString('en-US')} GitHub stars` : ''}${i.note ? `. ${i.note}` : ''}`).join('\n'),
  ]
}
