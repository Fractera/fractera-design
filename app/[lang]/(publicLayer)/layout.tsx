import { ProjectHeader } from "@/components/shell/project-header"
import { ProjectFooter } from "@/components/shell/project-footer"
import { showcaseShell, LANGUAGES, SHELL_FONT } from "@/lib/showcase/shell"
import { versioned } from "@/lib/showcase/versioned"

// THE PUBLIC FACE OF THIS SHOWCASE (step 3-11; the core's task for Roma, 2026-12-12). Core step 925 left a native element's public page
// without a header and a footer, because a sign-in button there led into the author's own accounts. Roma's approved home asks for the
// header as on fractera.ai and the template's standard footer: both are the template's own components (`components/shell/`) drawn from
// `lib/showcase/shell.ts`, and — since 3-22 (Roma, 2026-12-16) — no sign-in button at all: this catalog signs nobody in. 3-23/3-24: the header is the template's own, with two links (Projects, Design) as menu groups — the same data and look as projects.fractera.ai.
export default async function PublicLayerLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const data = showcaseShell(lang)
  return (
    <>
      <link rel="stylesheet" href={versioned("/home/shell.css")} precedence="default" />
      <div className="contents" style={{ fontFamily: SHELL_FONT }} data-showcase-shell data-block="hs001">
        <ProjectHeader data={data} />
      </div>
      {children}
      <div className="contents" style={{ fontFamily: SHELL_FONT }} data-showcase-shell data-block="hs003">
        <ProjectFooter data={data} surface={{ languages: LANGUAGES }} />
      </div>
    </>
  )
}
