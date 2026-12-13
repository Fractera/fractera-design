# Sources — Prototype (mattpocock/skills@prototype)

Written while the skill was read for its preview (2026-12-13). The description of `/en/mattpocock-prototype-skill` is written from this
file alone; what no line here says is not written.

1. SKILL.md — https://github.com/mattpocock/skills/blob/main/skills/engineering/prototype/SKILL.md (read 2026-12-13)
   - A prototype is «throwaway code that answers a question»; the question decides the shape.
   - Two branches: «Does this logic / state model feel right?» → LOGIC.md; «What should this look like?» → UI.md. Ambiguous and nobody
     to ask: pick by the surrounding code (a backend module → logic; a page or component → UI) and state the assumption at the top.
   - Six rules for both: throwaway from day one and named so; trivial to run (one command, or one HTML file to double-click); no
     persistence by default; skip the polish (no tests, minimal error handling, no abstractions); surface the state after every action
     or variant switch; capture it when done — the validated decision folds into real code, the prototype goes to a throwaway branch
     with a pointer on the issue, the main branch keeps only the decision.
2. UI.md — https://github.com/mattpocock/skills/blob/main/skills/engineering/prototype/UI.md (read 2026-12-13)
   - «several radically different UI variations on a single route, switchable from a floating bottom bar»; the user picks one or
     steals bits from each.
   - Sub-shape A (preferred): variants on an existing route behind `?variant=`; data fetching, params and auth stay. Sub-shape B (last
     resort): a throwaway route named with «prototype».
   - Default 3 variants, cap 5; a one-line plan at the top. Variants differ in layout, information hierarchy and primary affordance,
     «not just different colours»; «Three slightly-tweaked card grids isn't a UI prototype, it's wallpaper»; two alike → redo one with
     «do not use a card grid».
   - The switcher: fixed at the bottom centre; left arrow, the variant key and name (e.g. «B (Sidebar layout)»), right arrow; arrows
     update the URL param (router.replace) so it is shareable and reload-stable; ← and → keys cycle, not while an input, textarea or
     contenteditable is focused; visually distinct from the page; hidden in production builds.
   - Hand over the URL and keys; the usual feedback is «the header from B with the sidebar from C». Then the winner is folded in and the
     rest moved to the throwaway branch.
   - Anti-patterns: variants differing only in colour or copy; sharing a layout between variants; wiring variants to real mutations;
     promoting the prototype straight to production.
3. LOGIC.md — https://github.com/mattpocock/skills/blob/main/skills/engineering/prototype/LOGIC.md (read 2026-12-13)
   - One self-contained HTML file a non-developer can open by double-click; the question in a visible intro; the logic as a small pure
     module (reducer, state machine, pure functions or a class) in one `<script>`, no DOM inside it, so it can be lifted into the real
     code; labels in domain language.
4. agents/openai.yaml — https://github.com/mattpocock/skills/blob/main/skills/engineering/prototype/agents/openai.yaml (read 2026-12-13)
   - display name «Prototype», short description «Prototype to answer a design question».
5. README — https://github.com/mattpocock/skills (read 2026-12-13)
   - The collection: «Skills for Real Engineers. Straight from my .agents directory.» Prototype is listed under engineering: «either a
     single shareable HTML file for state/logic questions, or several radically different UI variations toggleable from one route».
   - Install: as a Claude Code plugin (`claude plugin install mattpocock-skills@claude-plugins-official`), or with
     `npx skills@latest add mattpocock/skills`; the installer suggests `setup-matt-pocock-skills`; a single skill can be pinned to a commit.
6. LICENSE — https://github.com/mattpocock/skills/blob/main/LICENSE (read 2026-12-13): MIT, «Copyright (c) 2026 Matt Pocock».
7. GitHub API — https://api.github.com/repos/mattpocock/skills (read 2026-12-13): 346,245 stars, MIT, last push 2026-12-13.
8. The core's catalog door (`/api/node/my-design?library=1`, read 2026-12-13): id `mattpocock/skills@prototype`, 1,029,960 installs,
   310,203 stars at the catalog's count, MIT; listing https://skills.sh/mattpocock/skills.

How the preview used it: the UI branch, sub-shape B (no host page exists in a showcase), three variants of Yulia's landing on one
address with the skill's floating bar; the bar stays visible here because the bar is what the preview shows. The engine's one question
(«which question is being answered?») was answered by the executor: «What should this look like?» — brief.md and the core's task
(Roma 697: no questions to him).
