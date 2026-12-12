# Cancelled — what was dropped, by whose word, and what replaced it

A decision that is gone still matters: without this file the next session rebuilds the dropped thing from memory, as news.

- A line is added the day the person cancels a step, a substep, a rule or a meaning of a term, or asks to roll back built work.
- Every line names what replaced it — or says that nothing did.
- The rule or text that was cancelled is not deleted silently elsewhere: in `CLAUDE.md` or a skill it is removed in the same commit
  that adds the line here.

Format, one line per item:

```
- <date> — <what was cancelled> · the person: «<their words>» · replaced by: <what, or «nothing»> · <commit>
```
- 2026-12-12, step 3-11 (first form): the walkthrough «How the Fractera design system works» on every skill page — island from a
  robots-closed file, one indexed copy on `/en/how-it-works`. Roma, Telegram 92: «теперь мы не будем внутри внутренней страницы с
  навыками показыватьвкладку о том как работает системы дизайн. Все будет находиться на главной странице а внутри навыка остается только
  навык». Its first version (panel screens) was rejected via the core (Telegram 436). The code is kept outside git (scratchpad).
