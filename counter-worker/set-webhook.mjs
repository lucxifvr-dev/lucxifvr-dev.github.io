
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const has = f => process.argv.includes(f);
const wr = (args, input) => spawnSync('npx', ['wrangler', ...args], { cwd: here, input, stdio: [input ? 'pipe' : 'inherit', 'inherit', 'inherit'], shell: process.platform === 'win32' });

if (has('--off')) {
  if (wr(['secret', 'delete', 'DISCORD_WEBHOOK_URL']).status !== 0) process.exit(1);
  console.log('✓ Avisos a Discord desconectados.');
  process.exit(0);
}

function askHidden(question) {
  return new Promise(resolve => {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = s => { if (s.startsWith(question)) process.stdout.write(question); else process.stdout.write(s.includes('\n') || s.includes('\r') ? '\n' : '*'); };
    rl.question(question, a => { rl.close(); resolve(a.trim()); });
  });
}
function clipboard(clear) {
  if (process.platform !== 'win32') return '';
  if (clear) { spawnSync('powershell', ['-NoProfile', '-Command', 'Set-Clipboard -Value $null']); return ''; }
  return (spawnSync('powershell', ['-NoProfile', '-Command', 'Get-Clipboard -Raw'], { encoding: 'utf8' }).stdout || '').trim();
}

const isHook = u => /^https:\/\/(?:(?:ptb|canary)\.)?discord(?:app)?\.com\/api\/webhooks\/\d+\/[\w-]+$/.test(u);
const askVisible = q => new Promise(r => { const rl = createInterface({ input: process.stdin, output: process.stdout }); rl.question(q, a => { rl.close(); r(a.trim()); }); });

let url = '', fromClip = false;
const clip = clipboard();
if (isHook(clip)) {
  const yes = has('--portapapeles') || has('--clipboard') || !/^n/i.test(await askVisible('Encontré una URL de webhook en el portapapeles. ¿Usarla? (S/n): '));
  if (yes) { url = clip; fromClip = true; }
} else if (has('--portapapeles') || has('--clipboard')) {
  console.error('✕ En el portapapeles no hay una URL de webhook. En Discord pulsa "Copiar URL del webhook" y vuelve a ejecutar el script.');
  process.exit(1);
}
if (!url) {
  console.log('Consejo: copia la URL en Discord ("Copiar URL del webhook") y vuelve a ejecutar el script; se lee sola.');
  url = has('--oculto') ? await askHidden('Pega la URL del webhook (no se verá): ') : await askVisible('Pega la URL del webhook (clic derecho o Ctrl+V): ');
  url = url.replace(/^["']|["']$/g, '');
}
const ok = isHook(url);
if (!ok) {
  console.error('\n✕ Eso no parece una URL de webhook de Discord. Debe empezar por https://discord.com/api/webhooks/…');
  process.exit(1);
}
if (fromClip) { clipboard(true); console.log('Portapapeles vaciado.'); }

console.log('\nEnviando un mensaje de prueba a tu canal…');
const r = await fetch(url, {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'Panel .lucxifvr_', embeds: [{ title: 'Avisos conectados ✅', description: 'Desde ahora el panel te avisará aquí de inicios de sesión, ataques, emergencias, cambios, caídas de la web y un resumen diario.', color: 0x3ddc84 }] }),
}).catch(() => null);
if (!r || !r.ok) {
  console.error(`✕ Discord no aceptó el mensaje (${r ? r.status : 'sin conexión'}). Revisa que la URL esté completa y que el webhook no se haya borrado.`);
  process.exit(1);
}
console.log('✓ Mensaje recibido por Discord.');

if (has('--local')) {
  const file = join(here, '.dev.vars');
  let txt = existsSync(file) ? readFileSync(file, 'utf8') : '# Solo para "npx wrangler dev" en tu PC. NO lo subas a GitHub ni lo compartas.\nLOCAL_DEV=1\n';
  txt = txt.replace(/^DISCORD_WEBHOOK_URL=.*\n?/m, '').replace(/\n*$/, '\n') + `DISCORD_WEBHOOK_URL=${url}\n`;
  writeFileSync(file, txt);
  console.log('✓ Guardado en counter-worker/.dev.vars (solo local).');
  process.exit(0);
}

console.log('Subiendo la URL a Cloudflare como secreto…');
if (wr(['secret', 'put', 'DISCORD_WEBHOOK_URL'], url + '\n').status !== 0) {
  console.error('✕ No se pudo subir. Revisa que hayas iniciado sesión (npx wrangler login).');
  process.exit(1);
}
console.log('✓ Listo. Puedes probarlo desde el panel: Ajustes → Avisos a Discord → "Enviar mensaje de prueba".');
