import { LogIn } from "lucide-react"
import { ProjectHeader } from "@/components/shell/project-header"
import { ProjectFooter } from "@/components/shell/project-footer"
import { buttonVariants } from "@/components/ui/button"
import { showcaseShell, SIGN_IN, SIGN_IN_WORD, LANGUAGES } from "@/lib/showcase/shell"
import { versioned } from "@/lib/showcase/versioned"

// THE PUBLIC FACE OF THIS SHOWCASE (step 3-11; the core's task for Roma, 2026-12-12). Core step 925 left a native element's public page
// without a header and a footer, because a sign-in button there led into the author's own accounts. Roma's approved home asks for the
// header as on fractera.ai and the template's standard footer: both are the template's own components (`components/shell/`) drawn from
// `lib/showcase/shell.ts`, and Sign in leads to fractera.ai's sign-in, never to an account of this element.
export default async function PublicLayerLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const data = showcaseShell(lang)
  const word = SIGN_IN_WORD[lang] ?? SIGN_IN_WORD.en
  return (
    <>
      <link rel="stylesheet" href={versioned("/home/shell.css")} precedence="default" />
      <div className="contents" data-showcase-shell data-block="hs001">
        <ProjectHeader
          data={data}
          rightSlot={
            <a href={SIGN_IN(lang)} aria-label={word} className={buttonVariants({ variant: "ghost", size: "sm" })} data-block="hs002">
              <LogIn /><span className="hidden lg:inline">{word}</span>
            </a>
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
