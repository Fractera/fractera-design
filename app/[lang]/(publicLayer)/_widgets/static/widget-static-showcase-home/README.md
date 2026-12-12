# widget-static-showcase-home — the showcase's home (step 3-11)

The home page of this element is the core's drawing approved by Roma on 2026-12-12 («Жду публикацию»; package
`SERVICE_DATA_DIR/from-core/home/`, its `RECIPE.md`). The page is `bare`; this widget serves the package's HTML parts as they are
(`parts.ts`: hero, story, library with the recipe), scoped under `.dp.home` by `public/home/how.css` and `home.css`.

- **Ours:** the cards (`cards.ts`) — `catalog.json`, written by `npm run skills:sync`, plus a preview of `public/index.json` the catalog
  does not list (Dithered), second; the look of `parts/card.html`. Every «108» of the drawing is the number of cards.
- **The island** (`home-island.client.tsx`) does what the package's `how.js` and `home.js` do: the film after load, the pause button,
  the sort, the visitor's stars (`localStorage` `design-stars`), «show all», the scenes. Without it the page is whole.
- **Machine copy:** `markdown.ts` writes the same words as Markdown. JSON-LD: CollectionPage, ItemList of the cards, VideoObject.
- **A new package:** `npm run home:import` (the film only with `-- --film`). Never edit `parts.ts` by hand.
