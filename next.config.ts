import path from "node:path"
import type { NextConfig } from "next"
import previewIndex from "./public/index.json"

// The node starts this site with the standalone server: it reads PORT and HOSTNAME
// from the environment, which is exactly how the node assigns a port. `next start`
// refuses to run with `output: standalone`, so the passport names the server file.
//
// The ROOT IS THIS FOLDER, named explicitly. Inside a node the site lives in
// WEB4-ITEMS/core/root, and Next, seeing the node's lockfile above, took the node for
// the project root and tried to compile the node's own proxy.ts.
const root = path.resolve(__dirname)

const nextConfig: NextConfig = {
  output: "standalone",
  // 280-9: the node builds this site into a NEIGHBOUR folder (.next-a / .next-b) while the running
  // build keeps serving — no downtime. Unset, it is the usual .next.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  outputFileTracingRoot: root,
  // 314-2: данные страниц (JSON дерева) едут в standalone-сборку — запасной источник, когда `ELEMENT_DIR` не задан.
  outputFileTracingIncludes: {
    '/**': ['./app/**/_data/*.json', './app/**/_pages/**/*.json'],
    // 458-3: шрифт сниппетов читается с диска (lib/snippet/render.mjs), сборщик сам его не находит.
    '/[lang]/**': ['./node_modules/@fontsource/inter/files/inter-*-normal.woff'],
  },
  turbopack: { root },
  serverExternalPackages: ["better-sqlite3"],

  // Step 2 (design-skill previews): `/<slug>/` keeps its trailing slash — the preview pages load `desktop.png` and their assets by
  // relative paths, and Next's own 308 to `/<slug>` would break them. `proxy.ts` rewrites `/<slug>/` to `public/<slug>/index.html`
  // and gives `/<slug>` its slash back.
  skipTrailingSlashRedirect: true,

  // Step 3 (Roma 2026-12-12, Telegram 24: «дизайнерскую часть страницы нужно заблокировать индексацию»): the skill pages and the home
  // are open to search; the previews stay out — every preview is the same sample landing in another style, and indexed it would make
  // the site look like a doorway. Closed: each preview folder of `public/index.json`, the boards, the shared preview assets, the list.
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]
    const dirs = new Set<string>(["/boards", "/assets"])
    for (const p of (previewIndex as { previews?: Array<{ slug?: string; page?: string }> }).previews ?? []) {
      const dir = (p.page ?? (p.slug ? `/${p.slug}/` : "")).replace(/index\.html$/, "").replace(/\/+$/, "")
      if (/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(dir)) dirs.add(dir)
    }
    return [
      { source: "/index.json", headers: noindex },
      // 3-11: the home's pictures, fonts and film are cached a day (the film is replaced under the same names, so never `immutable`).
      { source: "/home/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
      // Step 3-7 (Roma 2026-12-12, Telegram 58): the preview's first screen is the hero picture and the social picture of its skill page,
      // so its shots and `og.png` stay open to search; the preview's page and the rest of its folder stay closed.
      ...[...dirs].flatMap((d) => [
        { source: d, headers: noindex },
        { source: `${d}/:path((?!desktop\\.png$|phone\\.png$|og\\.png$).*)`, headers: noindex },
      ]),
    ]
  },

  // Old addresses live in other people's bookmarks: they answer with a permanent
  // redirect, not a 404.
  async redirects() {
    return [
      { source: "/:lang/architecture", destination: "/:lang/m2m", permanent: true },
      // 3-11: the studio walkthrough lives on the home now (Roma cancelled the section on the skill pages, 2026-12-12).
      { source: "/:lang(en|ru)/how-it-works", destination: "/:lang#dp-hub", permanent: true },
      { source: "/:lang/architecture/index.md", destination: "/:lang/m2m/index.md", permanent: true },
      // The architect pages live in the node's core (280), on its own address. The installer
      // writes that address into ARCHITECT_URL; without it the link has nowhere to go and
      // no rule is made, so the page answers 404 instead of pointing at a wrong host.
      ...(process.env.ARCHITECT_URL
        ? [{ source: "/:lang/architect/:path*", destination: process.env.ARCHITECT_URL.replace(/\/+$/, "") + "/:lang/architect/:path*", permanent: false }]
        : []),
    ]
  },

  // The build moment is computed once, here: `/api/health` reports when the site
  // was BUILT, not when the process started.
  env: {
    NEXT_PUBLIC_BUILT_AT: new Date().toISOString(),
  },
}

export default nextConfig
