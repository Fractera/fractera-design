import "server-only"
import { siteShellData } from "@/lib/shell/site-shell-data"
import type { ShellData, ShellGroup } from "@/components/shell/shell-types"

// THE SHOWCASE'S HEADER AND FOOTER — ONE PLACE TO EDIT THEM (step 3-11; the core's task for Roma, 2026-12-12). The template's own
// header and footer (`components/shell/`), drawn from this data instead of the project's menu: the header as on fractera.ai — the
// Fractera name leads to fractera.ai, then Blog and Starters there, and no sign-in button (3-22, Roma 2026-12-16; this native element
// signs nobody in: core step 925); the footer — the four legal pages of fractera.ai, the width, day and night, the two languages.
export const PROJECT = "https://fractera.ai"
// 3-25/3-26 (Roma 909, 913): the header and the footer only keep the template's default font stack, as on projects.fractera.ai
// (Tailwind's default); the rest of the pages keep the design's Geologica.
export const SHELL_FONT = 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"'
export const LANGUAGES = ["en", "ru"]

// 3-23 (Roma, Telegram 905, 2026-12-17): the same header on both sites, design.fractera.ai and projects.fractera.ai — the Fractera
// mark, then three links, Projects and Design; the site you are on is marked current. Change a name or an address here only.
export const CURRENT_SITE: "start" | "projects" | "design" = "design"
export const SITE_LINKS: Array<{ id: "start" | "projects" | "design"; href: (lang: string) => string; label: Record<string, string> }> = [
  { id: "start", href: (lang) => `https://fractera.ai/${lang}`, label: { en: "Start", ru: "Старт" } },
  { id: "projects", href: (lang) => `https://projects.fractera.ai/${lang}`, label: { en: "Projects", ru: "Проекты" } },
  { id: "design", href: (lang) => `https://design.fractera.ai/${lang}`, label: { en: "Design", ru: "Дизайн" } },
]
const FOOTER_HOME: Record<string, string> = { en: "Home", ru: "Начало" }
const FOOTER: Array<[string, Record<string, string>]> = [
  ["privacy", { en: "Privacy", ru: "Конфиденциальность" }],
  ["terms", { en: "Terms", ru: "Условия" }],
  ["cookies", { en: "Cookies", ru: "Cookies" }],
  ["accessibility", { en: "Accessible", ru: "Доступность" }],
]

const group = (slug: string, label: string, href: string, order: number): ShellGroup => ({
  slug, label, href, order, childrenAsDropdown: false, roles: "", children: [],
})

const ownName = (lang: string): string => {
  const own = SITE_LINKS.find((l) => l.id === CURRENT_SITE)!.label
  return own[lang] ?? own.en
}

export function showcaseShell(lang: string): ShellData {
  const base = siteShellData(lang)
  const word = (m: Record<string, string>) => m[lang] ?? m.en
  return {
    ...base,
    brand: ownName(lang), // 3-28 (Roma): the footer's © line names the site itself, as on projects
    // 3-23 (Roma 905, 907): the header's left is the avatar with the site's OWN name — here «Design» / «Дизайн», never «Fractera»;
    // the two links are the menu's groups, drawn by the template's own menu exactly as on projects.fractera.ai (3-24, Roma 909). The footer's © stays Fractera.
    siteName: ownName(lang),
    home: `${PROJECT}/${lang}`,
    menuOn: true,
    top: SITE_LINKS.map((l, i) => group(l.id, word(l.label), l.href(lang), i)),
    // 3-27 (Roma 915): the footer of the three sites carries the three site links, then the four legal pages.
    footer: [
      ...SITE_LINKS.map((l, i) => group(`site-${l.id}`, word(l.id === "start" ? FOOTER_HOME : l.label), l.href(lang), i)),
      ...FOOTER.map(([path, m], i) => group(path, word(m), `${PROJECT}/${lang}/${path}`, SITE_LINKS.length + i)),
    ],
    account: null,
    toggles: { theme: true, width: true, language: true },
    socials: [],
    address: null,
    languages: base.languages.filter((l) => LANGUAGES.includes(l.code)),
  }
}
