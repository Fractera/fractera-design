# `section-design-preview`

The design part of a skill page (step 3): with `page` — a wide «View design» button that unfolds the preview below in an iframe only
on press (the preview address is `noindex`); without — «Design coming soon». Written by `npm run skills:sync`.

| File | What |
|---|---|
| `index.tsx` | the component the page's factory draws, and `Shape` — its fields in page data |
| (island) | the button and the iframe live in `components/media/design-preview.client.tsx` — a section stays a server file |
| `markdown.ts` | its words in the page's Markdown twin |
