import { ProjectHeader } from "@/components/shell/project-header"
import { ProjectFooter } from "@/components/shell/project-footer"
import { buttonVariants } from "@/components/ui/button"
import { showcaseShell, LANGUAGES, SITE_LINKS, CURRENT_SITE } from "@/lib/showcase/shell"
import { versioned } from "@/lib/showcase/versioned"

// THE PUBLIC FACE OF THIS SHOWCASE (step 3-11; the core's task for Roma, 2026-12-12). Core step 925 left a native element's public page
// without a header and a footer, because a sign-in button there led into the author's own accounts. Roma's approved home asks for the
// header as on fractera.ai and the template's standard footer: both are the template's own components (`components/shell/`) drawn from
// `lib/showcase/shell.ts`, and — since 3-22 (Roma, 2026-12-16) — no sign-in button at all: this catalog signs nobody in. 3-23: the header is the Fractera mark plus two links (Projects, Design), the same on both sites.
export default async function PublicLayerLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const data = showcaseShell(lang)
  return (
    <>
      <link rel="stylesheet" href={versioned("/home/shell.css")} precedence="default" />
      <div className="contents" data-showcase-shell data-block="hs001">
        <ProjectHeader
          data={data}
          navSlot={
            <nav aria-label={lang === "ru" ? "Сайты Fractera" : "Fractera sites"} className="flex items-center gap-1" data-block="hs004">
              {SITE_LINKS.map((l) => (
                <a
                  key={l.id}
                  href={l.href(lang)}
                  aria-current={l.id === CURRENT_SITE ? "page" : undefined}
                  className={buttonVariants({ variant: l.id === CURRENT_SITE ? "secondary" : "ghost", size: "sm" })}
                  data-block={`hl${l.id === "projects" ? "005" : "006"}`}
                >
                  {l.label[lang] ?? l.label.en}
                </a>
              ))}
            </nav>
          }
        />
      </div>
      {children}
      <div className="contents" data-showcase-shell data-block="hs003">
        <ProjectFooter data={data} surface={{ languages: LANGUAGES }} />
      </div>
    </>
  )
}
