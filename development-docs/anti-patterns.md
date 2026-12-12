# Anti-patterns

Dead ends this element has already paid for. One entry per measured failure, newest on top: the symptom, the cause, the cure — and in
the cure, the sign that warns before the same failure comes again. An entry is written after a failure was measured, never as a
precaution: the template hands every new element this table empty.

| Symptom | Cause | Cure |
|---|---|---|
| A route change «did nothing» or «still loops» after a rebuild (2026-12-12, step 2) | an earlier local test server still held the port; the new one died with EADDRINUSE and every probe hit the stale build | check `ss -ltnp \| grep <port>` names the new pid before probing; never kill by `pkill -f <pattern>` — it matches the shell running it |
| `/<slug>/` redirected to itself (step 2) | a next.config `redirects()` source ignores the trailing slash: `/antislop-ui` → `/antislop-ui/` matched the slashed address too | a slash-only redirect lives in `proxy.ts` (with `skipTrailingSlashRedirect: true`), built from `new URL(request.url)` |
| Preview pages 500 live, 200 locally (2026-12-12, step 2) | a proxy rewrite built from `request.nextUrl` kept the https scheme set behind nginx; Next proxied to its own plain-HTTP port over TLS (EPROTO) | an internal rewrite target never takes scheme or host from the request: `new URL(path, 'http://127.0.0.1:' + PORT)`; a local http probe proves nothing about it |
| `check-static` refused the build twice for the same thing (steps 3 and 3-7, 2026-12-12) | a client island (`"use client"`) written inside `components/sections/<kind>/` next to its section | a section folder holds only server files; its island lives in `components/<area>/` (`favorites/`, `media/`, `catalog/`) and the section imports it |

- 2026-12-12 (step 3-11): a placeholder inside an HTML comment was filled from inside — the browser read the cards as a comment while
  curl counted them. Replace a marked comment whole, and count what a browser sees: take `<!--…-->` out before counting (`check:home`).

- 2026-12-12 (step 3-12): wheel paging that told a new gesture by gaps between events moved two, then four scenes on a trackpad —
  inertia and coalesced events make gaps meaningless. Start a move only while the wheel accelerates (mean of the last 10 |deltaY|
  ≥ mean of the last 70) and never within 300 ms after a move; a bench that sends wheel input from outside a slow page lies too.
- 2026-12-12 (step 3-12): scripted paging (preventDefault on wheel + a scrollTo animation) twitches on a Mac trackpad however clever
  its lock — it fights the browser's own scrolling and momentum. Page with native CSS scroll snap; never move the page by script, and
  never animate heavy 3D objects while the page scrolls.
