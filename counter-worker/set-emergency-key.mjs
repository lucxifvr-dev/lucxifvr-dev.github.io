
import { createHash, randomBytes } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const local = process.argv.includes('--local');

const key = randomBytes(36).toString('base64url');
const hash = createHash('sha256').update(key).digest('hex');

function toClipboard(text) {
  const cmd = process.platform === 'win32' ? ['powershell', ['-NoProfile', '-Command', '$input | Set-Clipboard']]
    : process.platform === 'darwin' ? ['pbcopy', []] : ['xclip', ['-selection', 'clipboard']];
  return spawnSync(cmd[0], cmd[1], { input: text }).status === 0;
}
function clearClipboard() {
  if (process.platform === 'win32') spawnSync('powershell', ['-NoProfile', '-Command', 'Set-Clipboard -Value $null']);
  else if (process.platform === 'darwin') spawnSync('pbcopy', [], { input: '' });
  else spawnSync('xclip', ['-selection', 'clipboard'], { input: '' });
}
const wait = q => new Promise(r => { const rl = createInterface({ input: process.stdin, output: process.stdout }); rl.question(q, () => { rl.close(); r(); }); });

if (local) {
  const file = join(here, '.dev.vars');
  let txt = existsSync(file) ? readFileSync(file, 'utf8') : '# Solo para "npx wrangler dev" en tu PC. NO lo subas a GitHub ni lo compartas.\nLOCAL_DEV=1\n';
  txt = txt.replace(/^EMERGENCY_KEY_HASH=.*\n?/m, '').replace(/^# TEST_EMERGENCY_KEY:.*\n?/m, '');
  txt = txt.replace(/\n*$/, '\n') + `EMERGENCY_KEY_HASH=${hash}\n# TEST_EMERGENCY_KEY: ${key}\n`;
  writeFileSync(file, txt);
  console.log('✓ Clave de emergencia de PRUEBA guardada en counter-worker/.dev.vars (solo local).');
  process.exit(0);
}

console.log('Subiendo el hash de la clave a Cloudflare…');
const r = spawnSync('npx', ['wrangler', 'secret', 'put', 'EMERGENCY_KEY_HASH'], { cwd: here, input: hash + '\n', stdio: ['pipe', 'inherit', 'inherit'], shell: process.platform === 'win32' });
if (r.status !== 0) { console.error('✕ No se pudo subir. Revisa que hayas iniciado sesión (npx wrangler login).'); process.exit(1); }

if (!toClipboard(key)) { console.error('✕ No se pudo copiar al portapapeles. Vuelve a ejecutar el script.'); process.exit(1); }
console.log(`
✓ Clave creada y copiada al portapapeles (no se muestra por seguridad).

Ahora pégala en GitHub:
  1. Abre tu repositorio -> Settings -> Secrets and variables -> Actions
  2. "New repository secret"
  3. Name:   EMERGENCY_KEY
     Secret: pega con Ctrl+V
  4. "Add secret"
`);
await wait('Cuando la hayas guardado en GitHub, pulsa Enter para vaciar el portapapeles… ');
clearClipboard();
console.log('✓ Portapapeles vaciado. Prueba el botón: Actions -> Emergencia -> Run workflow -> "estado".');
