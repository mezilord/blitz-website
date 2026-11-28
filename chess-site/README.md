# Blitz Creative — particle-chess site

`dist/` is the built site. It replaces the homepage, every `/services/<slug>/` page, every
`/work/<slug>/` case study, the `/work/` index, `/about/`, `/privacy/`, `/terms/` and `/guarantee/`. `npm run build` runs `next build`, then
`scripts/overlay-chess-site.mjs` copies `dist/` over the export in `out/`. Anything not in `dist/`
(the email-signature images, sitemap, robots) still comes from the Next.js build.

`source/` holds the code that produced `dist/`:
- `engine/`: the WebGL chess engine (three.js, GSAP ScrollTrigger, chess.js)
- `site/`: page styles and the client script (chess, headline, Cal booking)
- `build.mjs`: the page generator. It reads `lib/work.ts` and `lib/services.ts` from this repo.

To roll back to the previous site, restore `"build": "next build"` in package.json and push.
