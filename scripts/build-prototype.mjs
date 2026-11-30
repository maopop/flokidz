// Prépare le prototype pour l'hébergement (Cloudflare Pages, Netlify, Vercel…).
//
// Source unique : docs/prototype/flokiz-app-poc.html (jamais dupliqué dans git).
// Résultat      : dist-prototype/  →  index.html + manifeste + icônes, pour que
//                 « Partager → Sur l'écran d'accueil » donne une vraie icône Flokiz.
//
// Aucune dépendance : seulement Node. Usage : node scripts/build-prototype.mjs
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'docs/prototype/flokiz-app-poc.html');
const staticDir = join(root, 'scripts/prototype-static');
const out = join(root, 'dist-prototype');

if (!existsSync(source)) {
  console.error(`Prototype introuvable : ${source}`);
  process.exit(1);
}

// Balises ajoutées dans <head> pour que l'iPhone/Android le traitent comme une app.
const headTags = [
  '<link rel="manifest" href="manifest.webmanifest">',
  '<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">',
  '<link rel="apple-touch-icon" href="icon-180.png">',
  '<meta name="apple-mobile-web-app-capable" content="yes">',
  '<meta name="mobile-web-app-capable" content="yes">',
  '<meta name="apple-mobile-web-app-title" content="Flokiz">',
  '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">',
  '<meta name="theme-color" content="#1f3a35">',
  // Prototype de démonstration : on ne veut pas qu'il soit référencé par les moteurs de recherche.
  '<meta name="robots" content="noindex, nofollow">',
].join('\n');

const html = readFileSync(source, 'utf8');
const marker = '</head>';
const at = html.indexOf(marker);
if (at < 0) {
  console.error('Balise </head> introuvable dans le prototype.');
  process.exit(1);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'index.html'), html.slice(0, at) + headTags + '\n' + html.slice(at));
cpSync(staticDir, out, { recursive: true });

console.log(`Prototype prêt dans dist-prototype/ (${readdirSync(out).length} fichiers).`);
