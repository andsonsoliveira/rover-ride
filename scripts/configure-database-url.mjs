import 'dotenv/config';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import pg from 'pg';

const host = 'aws-1-ca-central-1.pooler.supabase.com';
const user = 'postgres.syzdmgqvlajatycbaine';
const database = 'postgres';
const input = createInterface({ input: stdin, output: stdout, terminal: false });
stdout.write('Senha PostgreSQL (entrada oculta): ');
stdin.setRawMode?.(true);
stdin.resume();
let password = '';
for await (const chunk of stdin) {
  for (const character of chunk.toString()) {
    if (character === '\u0003') {
      stdin.setRawMode?.(false);
      input.close();
      process.exit(130);
    }
    if (character === '\r' || character === '\n') {
      stdin.setRawMode?.(false);
      stdout.write('\n');
      break;
    }
    if (character === '\u007f' || character === '\b') {
      password = password.slice(0, -1);
    } else {
      password += character;
    }
  }
  break;
}
input.close();
if (!password) {
  console.error('Senha vazia; .env não foi alterado.');
  process.exit(1);
}
const encodedPassword = encodeURIComponent(password).replace(/[!'()*]/g, character => `%${character.charCodeAt(0).toString(16).toUpperCase()}`);
const databaseUrl = `postgresql://${user}:${encodedPassword}@${host}:5432/${database}`;
const client = new pg.Client({ connectionString: databaseUrl, ssl: { rejectUnauthorized: false }, connectionTimeoutMillis: 15000 });
try {
  await client.connect();
  const result = await client.query('SELECT 1 AS result');
  if (result.rows[0]?.result !== 1) throw new Error('SELECT 1 não retornou 1.');
  const envPath = new URL('../.env', import.meta.url);
  const current = existsSync(envPath) ? readFileSync(envPath, 'utf8') : '';
  const lines = current.split(/\r?\n/).filter(line => !/^\s*DATABASE_URL\s*=/.test(line));
  while (lines.length && lines.at(-1) === '') lines.pop();
  lines.push(`DATABASE_URL=${JSON.stringify(databaseUrl)}`);
  writeFileSync(envPath, `${lines.join('\n')}\n`, { mode: 0o600 });
  console.log('SELECT 1 passou. DATABASE_URL gravada no .env; outras variáveis foram preservadas.');
} catch {
  console.error('Conexão PostgreSQL ou SELECT 1 falhou. .env não foi alterado. Confira a senha, host e acesso de rede.');
  process.exitCode = 1;
} finally {
  password = '';
  await client.end().catch(() => {});
}
