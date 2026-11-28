# Blitz Creative — particle-chess site

`dist/` is the built site that replaces the homepage, every `/services/<slug>/` page and every
`/work/<slug>/` case study. `npm run build` runs `next build`, then
`scripts/overlay-chess-site.mjs` copies `dist/` over the export in `out/`. Pages that aren't in
`dist/` (about, privacy, terms, guarantee, the /work/ index, email signature) still come from Next.js.

`source/` holds the code that produced `dist/`:
- `engine/`: the WebGL chess engine (three.js, GSAP ScrollTrigger, chess.js)
- `site/`: page styles and the client script (chess, headline, Cal booking)
- `build.mjs`: the page generator. It reads `lib/work.ts` and `lib/services.ts` from this repo.

To roll back to the previous site, restore `"build": "next build"` in package.json and push.
