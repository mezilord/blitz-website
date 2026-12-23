// Puts the deployable site in ./out: everything in public/ (icons, email-signature
// images, client screenshots), then chess-site/dist on top. The GitHub workflow
// publishes ./out to the `deploy` branch, which Hostinger serves.
import fs from 'node:fs';

fs.rmSync('out', { recursive: true, force: true });
fs.cpSync('public', 'out', { recursive: true });
fs.cpSync('chess-site/dist', 'out', { recursive: true });
const files = fs.readdirSync('out', { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).length;
console.log(`assembled ${files} files → out/`);
