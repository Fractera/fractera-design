import "server-only"
import { siteShellData } from "@/lib/shell/site-shell-data"
import type { ShellData, ShellGroup } from "@/components/shell/shell-types"
import { siteName } from "@/lib/showcase/site-name"

// THE SHOWCASE'S HEADER AND FOOTER — ONE PLACE TO EDIT THEM (step 3-11; the core's task for Roma, 2026-12-12). The template's own
// header and footer (`components/shell/`), drawn from this data instead of the project's menu: the header as on fractera.ai — the
// Fractera name leads to fractera.ai, then Blog and Starters there, and Sign in leads to fractera.ai's own sign-in (this native element
// signs nobody in: core step 925); the footer — the four legal pages of fractera.ai, the width, day and night, the two languages.
export const PROJECT = "https://fractera.ai"
export const SIGN_IN = (lang: string) => `${PROJECT}/login?lang=${lang}`
export const LANGUAGES = ["en", "ru"]

const TOP: Array<[string, string, Record<string, string>]> = [
  ["blog", "blog", { en: "Blog", ru: "Блог" }],
  ["starters", "starters", { en: "Starters", ru: "Стартеры" }],
]
const FOOTER: Array<[string, Record<string, string>]> = [
  ["privacy", { en: "Privacy", ru: "Конфиденциальность" }],
  ["terms", { en: "Terms", ru: "Условия" }],
  ["cookies", { en: "Cookies", ru: "Cookies" }],
  ["accessibility", { en: "Accessible", ru: "Доступность" }],
]
export const SIGN_IN_WORD: Record<string, string> = { en: "Sign in", ru: "Войти" }

const group = (slug: string, label: string, href: string, order: number): ShellGroup => ({
  slug, label, href, order, childrenAsDropdown: false, roles: "", children: [],
})

export function showcaseShell(lang: string): ShellData {
  const base = siteShellData(lang)
  const word = (m: Record<string, string>) => m[lang] ?? m.en
  return {
    ...base,
    brand: "Fractera",
    // The header names the site (Roma 605: «должно быть название дизайн»); the footer's © stays Fractera.
    siteName: siteName(lang),
    home: `${PROJECT}/${lang}`,
    menuOn: true,
    top: TOP.map(([slug, path, m], i) => group(slug, word(m), `${PROJECT}/${lang}/${path}`, i)),
    footer: FOOTER.map(([path, m], i) => group(path, word(m), `${PROJECT}/${lang}/${path}`, i)),
    account: null,
    toggles: { theme: true, width: true, language: true },
    socials: [],
    address: null,
    languages: base.languages.filter((l) => LANGUAGES.includes(l.code)),
  }
}
