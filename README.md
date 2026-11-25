# skobeloff

Udo Funke's portfolio, built with Svelte 5 and Vite in the style of
[scraps.hackclub.com](https://scraps.hackclub.com/) in Skobeloff green
(#007474).

```bash
npm install
npm run dev
npm run build
npm run preview
```

`npm run dev` serves the site at http://localhost:5174. `npm run build` writes
the finished site to `dist/`, ready for any static host, and `npm run preview`
serves that build.

## Editing the text

All of it is in `content.json`. `hero.lines` holds the "i build: …" lines under
the name. Text is shown exactly as written. A `link` next to a text turns the
last occurrence of its `text` into a link to its `href`.

## Where things live

- `src/app.css`: tokens, `.btn` (`.solid`, `.sm`, `.round`), `.box` (the
  outlined card; `.hover` makes it go dashed), `.cards` (the project grids).
- `src/lib/data.ts`: reads `content.json` and sorts the projects.
- `src/components/`: one file per section.

## Fonts

Scraps uses Phantom Sans, Hack Club's own typeface. This site loads Figtree
from Google Fonts as a free stand-in. To use the real thing, add `@font-face`
rules in `src/app.css` and change `--sans`.

## Speed

`npm run build` renders the page to HTML (the `prerender` plugin in
`vite.config.ts`), so it shows up before any JavaScript runs; the script then
takes over the existing HTML. The hero photo is preloaded only on wide screens,
where it's shown. Moving parts stop under `prefers-reduced-motion`.
