// Cofre. POST confere a senha e devolve bilhetes de 10 minutos; GET entrega o arquivo de um bilhete válido.
// Senhas em COFRE_SENHA (português) e COFRE_SENHA_EN (inglês), arquivos em COFRE_DIR, só no servidor: nada disso entra no repositório nem na imagem.
import { randomBytes } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import type { APIRoute } from 'astro';
import { VAULT_FILES, createLimiter, makeTicket, openedBy, readTicket, type VaultFile } from '../../features/vault/vault';

export const prerender = false;
const KEY = randomBytes(32);
const limiter = createLimiter();
const TICKET_MS = 600_000;
const fileOf = (f: VaultFile) => join(process.env.COFRE_DIR ?? '/app/cofre', VAULT_FILES[f].path);
const HEAD = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' };
const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { ...HEAD, 'Content-Type': 'application/json' } });

export const POST: APIRoute = async ({ request, locals }) => {
  const from = locals.visitor?.ip ?? 'local';
  if (limiter.blocked(from)) return json({ error: 'wait' }, 429);
  const body = (await request.json().catch(() => null)) as { code?: unknown } | null;
  const first = openedBy(body?.code, { pt: process.env.COFRE_SENHA, en: process.env.COFRE_SENHA_EN });
  if (!first) { limiter.miss(from); return json({ error: 'code' }, 401); }
  limiter.clear(from);
  const files = [];
  for (const id of (Object.keys(VAULT_FILES) as VaultFile[]).sort((a, b) => Number(b === first) - Number(a === first))) {
    const info = await stat(fileOf(id)).catch(() => null);
    if (info) files.push({ id, bytes: info.size, url: `/api/cofre?t=${makeTicket(id, Date.now() + TICKET_MS, KEY)}` });
  }
  return files.length ? json({ files }, 200) : json({ error: 'empty' }, 503);
};

export const GET: APIRoute = async ({ url }) => {
  const id = readTicket(url.searchParams.get('t'), KEY);
  const data = id && (await readFile(fileOf(id)).catch(() => null));
  if (!id || !data) return new Response(null, { status: 404, headers: HEAD });
  return new Response(new Uint8Array(data), { headers: { ...HEAD, 'Content-Type': 'application/epub+zip',
    'Content-Length': String(data.length), 'Content-Disposition': `attachment; filename="${VAULT_FILES[id].name}"` } });
};
