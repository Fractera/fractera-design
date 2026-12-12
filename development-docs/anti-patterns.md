# Anti-patterns

Dead ends this element has already paid for. One entry per measured failure, newest on top: the symptom, the cause, the cure — and in
the cure, the sign that warns before the same failure comes again. An entry is written after a failure was measured, never as a
precaution: the template hands every new element this table empty.

| Symptom | Cause | Cure |
|---|---|---|
| A route change «did nothing» or «still loops» after a rebuild (2026-12-12, step 2) | an earlier local test server still held the port; the new one died with EADDRINUSE and every probe hit the stale build | check `ss -ltnp \| grep <port>` names the new pid before probing; never kill by `pkill -f <pattern>` — it matches the shell running it |
| `/<slug>/` redirected to itself (step 2) | a next.config `redirects()` source ignores the trailing slash: `/antislop-ui` → `/antislop-ui/` matched the slashed address too | a slash-only redirect lives in `proxy.ts` (with `skipTrailingSlashRedirect: true`), built from `new URL(request.url)` |
