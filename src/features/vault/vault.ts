// Cofre: senha conferida no servidor, bilhete curto para baixar e limite de tentativas. Sem senha configurada, não abre.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

export const VAULT_FILES = {
  pt: { path: 'pt.epub', name: 'O Outro Manifesto Cypherpunk.epub' },
  en: { path: 'en.epub', name: 'The Other Cypherpunk Manifesto.epub' },
} as const;
export type VaultFile = keyof typeof VAULT_FILES;

/** Acento, maiúscula, espaço e pontuação não importam: a senha costuma ser ditada ou digitada no celular. */
export function normalizeCode(raw: unknown): string {
  if (typeof raw !== 'string' || raw.length > 200) return '';
  return raw.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '');
}

const digest = (s: string) => createHash('sha256').update(s).digest();

export function codeMatches(given: unknown, secret: string | undefined): boolean {
  const want = normalizeCode(secret ?? ''), got = normalizeCode(given);
  return timingSafeEqual(digest(got), digest(want)) && want.length >= 8;
}

/** Uma senha por idioma. Qualquer uma abre os dois livros; devolve o idioma dela, para o livro certo vir primeiro. */
export function openedBy(given: unknown, secrets: Record<VaultFile, string | undefined>): VaultFile | null {
  const pt = codeMatches(given, secrets.pt), en = codeMatches(given, secrets.en);
  return pt ? 'pt' : en ? 'en' : null;
}

/** Erros por origem numa janela de tempo. Só memória; nada vai a disco. */
export function createLimiter({ max = 6, windowMs = 600_000, maxKeys = 5000, now = Date.now } = {}) {
  const misses = new Map<string, { n: number; until: number }>();
  const live = (key: string) => {
    const m = misses.get(key);
    if (m && m.until <= now()) { misses.delete(key); return undefined; }
    return m;
  };
  return {
    blocked: (key: string) => (live(key)?.n ?? 0) >= max,
    miss: (key: string) => {
      const m = live(key);
      if (m) { m.n += 1; return; }
      if (misses.size >= maxKeys) { const oldest = misses.keys().next().value; if (oldest !== undefined) misses.delete(oldest); }
      misses.set(key, { n: 1, until: now() + windowMs });
      // A /privacidade promete dez minutos: apaga na hora, sem esperar outra consulta.
      setTimeout(() => live(key), windowMs + 50).unref();
    },
    clear: (key: string) => { misses.delete(key); },
  };
}

const sign = (body: string, key: Buffer) => createHmac('sha256', key).update(body).digest('base64url');

export function makeTicket(file: VaultFile, expires: number, key: Buffer): string {
  const body = `${file}.${expires}`;
  return `${body}.${sign(body, key)}`;
}

export function readTicket(ticket: string | null, key: Buffer, now = Date.now()): VaultFile | null {
  const [file, expires, mac, extra] = (ticket ?? '').split('.');
  if (!mac || extra !== undefined || !Object.hasOwn(VAULT_FILES, file) || !(Number(expires) > now)) return null;
  const want = Buffer.from(sign(`${file}.${expires}`, key)), got = Buffer.from(mac);
  return want.length === got.length && timingSafeEqual(want, got) ? (file as VaultFile) : null;
}
