
import { createHmac, randomBytes } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const local = process.argv.includes('--local');
const wr = args => spawnSync('npx', ['wrangler', ...args], { cwd: here, stdio: ['pipe', 'inherit', 'inherit'], shell: process.platform === 'win32' });

if (process.argv.includes('--off')) {
  if (wr(['secret', 'delete', 'TOTP_SECRET']).status !== 0) process.exit(1);
  console.log('✓ Verificación en dos pasos desactivada. El panel vuelve a pedir solo la contraseña.');
  process.exit(0);
}

const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
function base32(buf) {
  let bits = 0, val = 0, out = '';
  for (const b of buf) { val = (val << 8) | b; bits += 8; while (bits >= 5) { out += A[(val >>> (bits - 5)) & 31]; bits -= 5; } }
  if (bits > 0) out += A[(val << (5 - bits)) & 31];
  return out;
}
function unbase32(s) {
  let bits = 0, val = 0; const out = [];
  for (const ch of s) { val = (val << 5) | A.indexOf(ch); bits += 5; if (bits >= 8) { out.push((val >>> (bits - 8)) & 255); bits -= 8; } }
  return Buffer.from(out);
}
function totp(secret, step) {
  const msg = Buffer.alloc(8); msg.writeUInt32BE(Math.floor(step / 2 ** 32), 0); msg.writeUInt32BE(step >>> 0, 4);
  const h = createHmac('sha1', unbase32(secret)).update(msg).digest();
  const o = h[h.length - 1] & 15;
  return String((((h[o] & 127) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3]) % 1_000_000).padStart(6, '0');
}
const ask = q => new Promise(r => { const rl = createInterface({ input: process.stdin, output: process.stdout }); rl.question(q, a => { rl.close(); r(a.trim()); }); });

const secret = base32(randomBytes(20));

if (local) {
  const file = join(here, '.dev.vars');
  let txt = existsSync(file) ? readFileSync(file, 'utf8') : '# Solo para "npx wrangler dev" en tu PC. NO lo subas a GitHub ni lo compartas.\nLOCAL_DEV=1\n';
  txt = txt.replace(/^TOTP_SECRET=.*\n?/m, '').replace(/^# TEST_TOTP_SECRET:.*\n?/m, '');
  txt = txt.replace(/\n*$/, '\n') + `TOTP_SECRET=${secret}\n# TEST_TOTP_SECRET: ${secret}\n`;
  writeFileSync(file, txt);
  console.log('✓ Verificación en dos pasos de PRUEBA guardada en counter-worker/.dev.vars (solo local).');
  process.exit(0);
}

const label = encodeURIComponent('lucxifvr panel');
const uri = `otpauth://totp/${label}?secret=${secret}&issuer=${encodeURIComponent('lucxifvr')}&algorithm=SHA1&digits=6&period=30`;
console.log(`
Añade esta cuenta a tu app de verificación (Google Authenticator, Authy, Aegis…):

  1. En la app: "+" -> "Introducir clave de configuración" (o "Enter a setup key")
  2. Nombre:  lucxifvr panel
  3. Clave:   ${secret.match(/.{1,4}/g).join(' ')}
  4. Tipo:    Basada en tiempo (TOTP)

  (Si tu app acepta un enlace, también vale: ${uri})

No compartas esta clave con nadie: quien la tenga puede generar tus códigos.
`);

for (let i = 0; i < 3; i++) {
  const code = (await ask('Escribe el código de 6 dígitos que muestra la app: ')).replace(/\s/g, '');
  const now = Math.floor(Date.now() / 30000);
  if ([now - 1, now, now + 1].some(st => totp(secret, st) === code)) {
    console.log('✓ Código correcto. Subiendo el secreto a Cloudflare…');
    const r = spawnSync('npx', ['wrangler', 'secret', 'put', 'TOTP_SECRET'], { cwd: here, input: secret + '\n', stdio: ['pipe', 'inherit', 'inherit'], shell: process.platform === 'win32' });
    if (r.status !== 0) { console.error('✕ No se pudo subir. Revisa que hayas iniciado sesión (npx wrangler login).'); process.exit(1); }
    console.log('\n✓ Listo. Desde ahora el panel pide la contraseña y el código de tu app.\n  Borra la clave de la pantalla de esta terminal (cls) cuando termines.');
    process.exit(0);
  }
  console.log('✕ Ese código no coincide. Revisa que la hora del móvil esté en automático y prueba otra vez.');
}
console.error('No se activó nada (3 intentos fallidos). Vuelve a ejecutar el script.');
process.exit(1);
