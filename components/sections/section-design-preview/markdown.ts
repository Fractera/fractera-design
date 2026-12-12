import type { Shape } from './index'

// The preview itself stays out of the Markdown twin, as it stays out of the page's HTML: only whether it exists.
export function markdown(section: Shape): string[] {
  return [section.page ? `## Design preview\n\nA live preview of the ${section.name} design opens on the page.` : `## Design preview\n\nDesign coming soon.`]
}
