import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const file = join(here, '..', 'js', 'site-defaults.js');
const src = join(here, 'src', 'index.js');
const sri = 'sha384-' + createHash('sha384').update(readFileSync(file)).digest('base64');
const code = readFileSync(src, 'utf8');
const re = /const SITE_DEFAULTS_SRI = '[^']*';/;
const current = (code.match(re) || [''])[0];
const wanted = `const SITE_DEFAULTS_SRI = '${sri}';`;
if (process.argv.includes('--check')) {
  if (current !== wanted) { console.error('✕ La huella SRI no coincide con js/site-defaults.js. Ejecuta: node counter-worker/update-sri.mjs'); process.exit(1); }
  console.log('✓ Huella SRI al día'); process.exit(0);
}
writeFileSync(src, code.replace(re, wanted));
console.log('✓ Huella actualizada:', sri);
