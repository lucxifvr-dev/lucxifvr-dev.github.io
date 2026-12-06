
import { pbkdf2Sync, randomBytes } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ITER = 100_000;
const here = dirname(fileURLToPath(import.meta.url));
const local = process.argv.includes('--local');

let piped = null;
async function pipedLines() {
  if (piped) return piped;
  let data = '';
  for await (const chunk of process.stdin) data += chunk;
  piped = data.split(/\r?\n/);
  return piped;
}
async function askHidden(question) {
  if (!process.stdin.isTTY) { const l = await pipedLines(); return l.shift() ?? ''; }
  return new Promise(resolve => {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = s => { if (s.startsWith(question)) process.stdout.write(question); else process.stdout.write(s.includes('\n') || s.includes('\r') ? '\n' : '*'); };
    rl.question(question, a => { rl.close(); resolve(a); });
  });
}

function problems(pw) {
  const out = [];
  if (pw.length < 12) out.push('tener al menos 12 caracteres');
  const kinds = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter(r => r.test(pw)).length;
  if (pw.length < 16 && kinds < 3) out.push('mezclar al menos 3 tipos: minúsculas, MAYÚSCULAS, números y símbolos (o usar 16+ caracteres)');
  if (/^(.)\1+$/.test(pw) || /^(1234|abcd|qwer|pass|contra|admin)/i.test(pw)) out.push('no ser una secuencia o palabra obvia');
  return out;
}

function fromClipboard() {
  const cmd = process.platform === 'win32' ? ['powershell', ['-NoProfile', '-Command', 'Get-Clipboard -Raw']]
    : process.platform === 'darwin' ? ['pbpaste', []] : ['xclip', ['-selection', 'clipboard', '-o']];
  const r = spawnSync(cmd[0], cmd[1], { encoding: 'utf8' });
  return (r.stdout || '').replace(/\r?\n$/, '').replace(/^\s+|\s+$/g, '');
}
function clearClipboard() {
  if (process.platform === 'win32') spawnSync('powershell', ['-NoProfile', '-Command', 'Set-Clipboard -Value $null']);
  else if (process.platform === 'darwin') spawnSync('pbcopy', [], { input: '' });
  else spawnSync('xclip', ['-selection', 'clipboard'], { input: '' });
}

let pw;
if (process.argv.includes('--portapapeles') || process.argv.includes('--clipboard')) {
  pw = fromClipboard();
  if (!pw) { console.error('✕ El portapapeles está vacío. Copia la contraseña (Ctrl+C) y vuelve a intentarlo.'); process.exit(1); }
  console.log(`Contraseña tomada del portapapeles (${pw.length} caracteres).`);
} else {
  pw = await askHidden('Nueva contraseña del panel: ');
}
const bad = problems(pw);
if (bad.length) { console.error('\n✕ La contraseña debe ' + bad.join(', y ') + '.'); process.exit(1); }
if (!process.argv.includes('--portapapeles') && !process.argv.includes('--clipboard')) {
  const again = await askHidden('Repítela: ');
  if (again !== pw) { console.error('\n✕ No coinciden. No se cambió nada.'); process.exit(1); }
} else {
  clearClipboard();
  console.log('Portapapeles vaciado.');
}

const salt = randomBytes(16);
const hash = pbkdf2Sync(pw, salt, ITER, 32, 'sha256');
const value = `pbkdf2$sha256$${ITER}$${salt.toString('base64')}$${hash.toString('base64')}`;

if (local) {
  const file = join(here, '.dev.vars');
  let txt = existsSync(file) ? readFileSync(file, 'utf8') : '# Solo para "npx wrangler dev" en tu PC. NO lo subas a GitHub ni lo compartas.\nLOCAL_DEV=1\n';
  txt = txt.replace(/^ADMIN_PASSWORD_HASH=.*\n?/m, '').replace(/\n*$/, '\n') + `ADMIN_PASSWORD_HASH=${value}\n`;
  writeFileSync(file, txt);
  console.log('\n✓ Guardada en counter-worker/.dev.vars (solo pruebas). Bórralo cuando termines.');
} else {
  console.log('\nSubiendo el hash a Cloudflare…');
  const r = spawnSync('npx', ['wrangler', 'secret', 'put', 'ADMIN_PASSWORD_HASH'], { cwd: here, input: value + '\n', stdio: ['pipe', 'inherit', 'inherit'], shell: process.platform === 'win32' });
  if (r.status !== 0) { console.error('✕ No se pudo subir. Revisa que hayas iniciado sesión (npx wrangler login).'); process.exit(1); }
  console.log('✓ Contraseña lista. Si antes usabas el secreto ADMIN_PASSWORD, bórralo con:\n  npx wrangler secret delete ADMIN_PASSWORD');
}
