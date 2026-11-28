// Lays the new particle-chess site (chess-site/dist) over the Next.js export in ./out.
// New design replaces: home, /services/<slug>/, /work/<slug>/ (+ /assets/).
// Pages not in chess-site/dist (about, privacy, terms, guarantee, /work/ index,
// email-signature, sitemap, robots) keep coming from the Next.js build.
import fs from 'node:fs';
import path from 'node:path';

const SRC = path.resolve('chess-site/dist');
const OUT = path.resolve('out');
if (!fs.existsSync(OUT)) throw new Error('overlay: ./out not found — run next build first');

let n = 0;
(function copy(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const from = path.join(dir, e.name);
    const to = path.join(OUT, path.relative(SRC, from));
    if (e.isDirectory()) { fs.mkdirSync(to, { recursive: true }); copy(from); }
    else { fs.copyFileSync(from, to); n++; }
  }
})(SRC);
console.log(`overlay: ${n} files from chess-site/dist → out/`);
