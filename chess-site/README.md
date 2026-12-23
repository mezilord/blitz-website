# blitz-creative.com

`npm run build` produces the whole site:

1. `chess-site/source/build.mjs` generates every page into `chess-site/dist/` (not committed).
2. `scripts/assemble-site.mjs` puts `public/` and `chess-site/dist/` together in `out/`.

Pushing to `main` runs this on GitHub, which publishes `out/` to the `deploy` branch. Hostinger serves that branch.
To look at it locally: `npm install`, then `npm run preview`.

## Where to change things

| What | File |
| --- | --- |
| Case studies | `lib/work.ts`, with images in `public/work/<slug>/` |
| Services: copy, prices, FAQs | `lib/services.ts` |
| Privacy, Terms, Guarantee | `chess-site/source/site/legal.json` |
| Homepage, About, Contact, 404, menu, footer, AI agents' game copy | `chess-site/source/build.mjs` |
| Styles | `chess-site/source/site/site.css` |
| Page script: menu, headline, Cal booking, browser agent tools | `chess-site/source/site/entry.js` |
| AI Solutions game scene | `chess-site/source/site/agents-stage.js` |
| 3D chess engine (three.js, GSAP ScrollTrigger, chess.js) | `chess-site/source/engine/` |
| Server rules, MCP endpoint | `chess-site/source/site/htaccess`, `mcp.php`, `tools.json` |

`chess-site/source/tools/` re-renders the chess-piece icons and recalculates the game's Stockfish scores. Neither is part of the build.

## For AI agents

The build also writes, for every page, canonical, Open Graph and JSON-LD tags and a Markdown copy (`index.md`, served for `Accept: text/markdown`),
plus `llms.txt`, `robots.txt` with a Content-Signal, `sitemap.xml`, `agent/*.json`, and a read-only MCP server at `/mcp/` described by `/.well-known/mcp/server-card.json`.

## The previous site

The old Next.js site (`app/`, `components/`) is no longer built or deployed. To go back to it, set `"build": "next build"` in `package.json` and push.
