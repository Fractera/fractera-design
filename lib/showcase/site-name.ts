// @local — THIS SITE'S OWN NAME, stronger than the project's name from CONFIG (Roma, Telegram 605, 2026-12-12: «я на этом сайте вижу
// везде названия Fractera а должно быть название дизайн»; agreed with the config element, A2A c6b3638a). CONFIG's settings are shared by
// every element and hold no value for one of them, so the name lives here, in this repository; everything else — logo, menu,
// languages, catalogue — still comes from CONFIG. It is the SITE's name only: the publisher stays Fractera («© Fractera», «Powered by
// Fractera», JSON-LD Organization), and the page texts keep their words.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const NAME: Record<string, string> = { ru: 'Дизайн' }
const DEFAULT = 'Design'

/** «Дизайн» on /ru, «Design» on every other language. */
export function siteName(lang: string): string {
  return NAME[lang] ?? DEFAULT
}

/**
 * This element's layer over CONFIG's per-language values (`configValueForLang`): the site's name, its og:site_name and the title
 * template win over the shared value and over any future i18n translation of it. Null — CONFIG decides.
 */
export function ownValueForLang(path: string, lang: string): string | null {
  if (path === 'name' || path === 'og.siteName') return siteName(lang)
  if (path === 'seo.titleTemplate') return `%s | ${siteName(lang)}`
  return null
}

// The element's folder: the standalone server moves into `.next/standalone`, ELEMENT_DIR names the real one (lib/page-tree.ts).
const HOME_DATA = join(process.env.ELEMENT_DIR?.trim() || process.cwd(), 'app', '[lang]', '(publicLayer)', '_data')

/** What the site is about, in the page's language: the home page's own meta description (its data file), English when missing. */
export function siteDescription(lang: string): string {
  for (const l of [lang, 'en']) {
    try {
      const d = (JSON.parse(readFileSync(join(HOME_DATA, `${l}.json`), 'utf8')) as { description?: string }).description
      if (d) return d
    } catch { /* no such language */ }
  }
  return ''
}
