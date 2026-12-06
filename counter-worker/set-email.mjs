import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const has = f => process.argv.includes(f);
const wr = (args, input) => spawnSync('npx', ['wrangler', ...args], { cwd: here, input, stdio: [input ? 'pipe' : 'inherit', 'inherit', 'inherit'], shell: process.platform === 'win32' });

if (has('--off')) {
  for (const k of ['RESEND_API_KEY', 'ADMIN_EMAIL', 'MAIL_FROM']) wr(['secret', 'delete', k]);
  console.log('✓ Código por correo desactivado. El login vuelve a ser contraseña + 2FA.');
  process.exit(0);
}

function askHidden(question) {
  return new Promise(resolve => {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = s => { if (s.startsWith(question)) process.stdout.write(question); else process.stdout.write(s.includes('\n') || s.includes('\r') ? '\n' : '*'); };
    rl.question(question, a => { rl.close(); resolve(a.trim()); });
  });
}
const askVisible = q => new Promise(r => { const rl = createInterface({ input: process.stdin, output: process.stdout }); rl.question(q, a => { rl.close(); r(a.trim()); }); });

const key = await askHidden('API key de Resend (empieza por re_, no se verá): ');
if (!/^re_[\w-]{10,}$/.test(key)) { console.error('✕ Eso no parece una API key de Resend.'); process.exit(1); }
const email = (await askVisible('Correo donde quieres recibir los códigos: ')).toLowerCase();
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { console.error('✕ Correo no válido.'); process.exit(1); }
const from = await askVisible('Remitente (Enter para usar onboarding@resend.dev): ');

console.log('\nEnviando un correo de prueba…');
const r = await fetch('https://api.resend.com/emails', {
  method: 'POST',
  headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
  body: JSON.stringify({ from: from || 'Panel .lucxifvr_ <onboarding@resend.dev>', to: [email], subject: 'Código por correo activado', text: 'Desde ahora el panel te pedirá un código de 4 dígitos enviado a este correo después de la contraseña.' }),
}).catch(() => null);
if (!r || !r.ok) {
  const msg = r ? await r.text().catch(() => '') : 'sin conexión';
  console.error(`✕ Resend no envió el correo (${r ? r.status : ''}) ${msg}`);
  console.error('  Sin dominio propio, Resend solo deja enviar al correo con el que creaste la cuenta.');
  process.exit(1);
}
console.log('✓ Correo de prueba enviado. Revisa tu bandeja (y spam).');

if (has('--local')) {
  const file = join(here, '.dev.vars');
  let txt = existsSync(file) ? readFileSync(file, 'utf8') : 'LOCAL_DEV=1\n';
  txt = txt.replace(/^(RESEND_API_KEY|ADMIN_EMAIL|MAIL_FROM)=.*\n?/gm, '').replace(/\n*$/, '\n') + `RESEND_API_KEY=${key}\nADMIN_EMAIL=${email}\n` + (from ? `MAIL_FROM=${from}\n` : '');
  writeFileSync(file, txt);
  console.log('✓ Guardado en counter-worker/.dev.vars (solo local).');
  process.exit(0);
}

console.log('Subiendo a Cloudflare como secretos…');
const ok = wr(['secret', 'put', 'RESEND_API_KEY'], key + '\n').status === 0
  && wr(['secret', 'put', 'ADMIN_EMAIL'], email + '\n').status === 0
  && (!from || wr(['secret', 'put', 'MAIL_FROM'], from + '\n').status === 0);
if (!ok) { console.error('✕ No se pudo subir. Revisa que hayas iniciado sesión (npx wrangler login).'); process.exit(1); }
console.log('✓ Listo. El login del panel ahora es: contraseña → código del correo → código 2FA.');
