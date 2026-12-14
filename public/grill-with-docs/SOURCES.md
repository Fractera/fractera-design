# Sources — Grill With Docs (mattpocock/skills@grill-with-docs)

Written while the skill was read for its preview (2026-12-14). The description of `/en/grill-with-docs-skill` is written from this
file alone; what no line here says is not written.

1. The repository — https://github.com/mattpocock/skills (GitHub API, 2026-12-14)
   - 346,377 stars; licence MIT («Copyright (c) 2026 Matt Pocock», LICENSE at the root).
2. SKILL.md — https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md (read 2026-12-14)
   - Description: «A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go.»
   - `disable-model-invocation: true`: the person invokes it, the agent does not reach for it alone.
   - The body is one line: «Call the Skill tool twice, for "grilling" and "domain-modeling".»
3. grilling — https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md (read 2026-12-14)
   - «Interview the user relentlessly until you reach a shared understanding»; the plan is mapped as a **design tree**, every decision
     branching into the decisions that hang off it.
   - Work in **rounds**. The **frontier** is every decision whose prerequisites are settled; ask the whole frontier in one round, each
     question numbered with the recommended answer, then wait.
   - The format: «❓ **Q1** - **title**: body» then «➡️ recommended answer», questions separated by `---`.
   - «Word each question so "yes" accepts your recommended answer.»
   - A question whose answer depends on another open question of the same round belongs to a later round.
   - «Finding _facts_ is your job, never the user's» (a sub-agent with a fresh context looks them up); «The _decisions_ are the user's».
   - Done when the frontier is empty; nothing is acted on until the user confirms the shared understanding.
4. domain-modeling — https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/SKILL.md (read 2026-12-14)
   - The active discipline: challenge terms against the glossary, sharpen fuzzy language into one canonical term, stress-test with
     concrete edge-case scenarios, cross-check what the user says against the code.
   - Files are created lazily: `GLOSSARY.md` when the first term resolves, `docs/adr/` when the first ADR is needed; a multi-context
     repo has a `GLOSSARY-MAP.md`.
   - `GLOSSARY.md` is updated inline the moment a term resolves, and holds no implementation detail: «a glossary and nothing else».
   - An ADR is offered only when all three are true: hard to reverse, surprising without context, the result of a real trade-off.
5. GLOSSARY-FORMAT.md — https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/GLOSSARY-FORMAT.md (2026-12-14)
   - A context name, one or two sentences on it, then `## Language`: **Term**: one or two sentences of what it IS; `_Avoid_:` the
     other words. Be opinionated; bold other glossary terms inside a definition; only terms specific to this context.
6. ADR-FORMAT.md — https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/ADR-FORMAT.md (2026-12-14)
   - `docs/adr/0001-slug.md`, sequential; a title and one to three sentences (context, decision, why). Optional «Considered Options»
     and «Consequences» only when they add value. When code moves on, a new ADR replaces the old one, which is deleted.
   - What qualifies: architectural shape, integration between contexts, lock-in technology, boundary and scope, deliberate deviations,
     constraints not visible in code, non-obvious rejected alternatives.
7. The docs page — https://github.com/mattpocock/skills/blob/main/docs/engineering/grill-with-docs.md (read 2026-12-14)
   - It is the same interview as grill-me, pointed at a codebase, and **stateful**: it leaves files on disk.
   - The paper trail: a term → `GLOSSARY.md` inline; a decision passing three gates → an ADR; «everything else you decided» → the
     conversation, and nowhere else. A session with a sharper glossary and zero ADRs is working as designed.
   - Known troubles: a missing `GLOSSARY.md` (nothing qualified, or a bug inside another orchestration layer); all questions at once
     with no recommendations when the two dependencies do not load; decisions living only in the conversation — hand it to `to-spec`.
   - The chain: grill-with-docs → to-spec → to-tickets → implement → code-review → retro. Neighbours: grill-me (no repo), wayfinder
     (multi-session), to-questionnaire.
   - «It's working if» the glossary changes during the session term by term, reads as pure vocabulary, codebase questions are not
     asked of you, and ADRs are few.
   - «Nobody is happy with the name»; a rename to `grill-domain-model` is suggested.
8. The showcase brief — `.claude/skills/build-skills/skills/next-design-preview/brief.md` of this element: the co-founder's text (§1) and the
   truth table (§2) — every product fact on the page.
9. This page's own run of the skill — `docs/ROUNDS.md`, `docs/GLOSSARY.md` (and `docs/adr/` if any) next to this file.

## What the skill decided on the page

Nothing visual. The skill has no word about colour, type, layout or motion. It produced the questions and the files; every look on
the page is the builder's, drawn from the answers recorded in `docs/ROUNDS.md`.

## What each part of the page stands on

- The headline «Who decides? ➡️ You.» and every «❓ number / ➡️ answer» pair — the round format of grilling (source 3); the wording
  of the headline and its 40 % line — answer 2 of `docs/ROUNDS.md`.
- «Your personal AI assistant in Telegram», the lead, the chips, the six jobs, the three steps, the requirements, the comparison, the
  bill of 06 and «Can my team use it? ➡️ Yes, each person with a role.» — the co-founder's text and the truth table (source 8); the
  team line — answer 6; 06 as one question with the bill as three tags — the core's look at the first build (2026-12-14).
- The living scene (two rounds, a recommendation on its own line, «yes» or another answer that cuts the branch, the reminder opened
  only after both answers) — grilling's frontier rule (source 3) and answer 4; what the assistant does and does not do in it —
  answer 4 («it books no table and sends nothing before the yes»).
- The words Assistant, Fractera, Topic and Yes — `docs/GLOSSARY.md`, in the format of source 5.
- The paper-trail section: ROUNDS.md, GLOSSARY.md, an empty `docs/adr/` with the three gates — sources 4, 6 and 7; who answered and
  the one divergent question — answer 5.
- The espalier, the saffron wall, the steel, the hard shadow, the gates, Unbounded and Schibsted Grotesk, the pointer's sun — the
  builder's, from answers 1, 8, 9, 10, 11 and 12; the stamped leaf in mirrored pairs, the shoots on the arm under «You.», the
  small tree of the last section and the one sun for the whole page — the core's look at the first build; none of it from the skill.
