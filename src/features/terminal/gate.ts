export const GATE_COOKIE = 'livro_entered';

export interface GateInput {
  path: string;
  hasPassed: boolean;
  isCrawler: boolean;
  /** ?terminal=1 (link do rodapé): reabre mesmo para quem já entrou */
  reopen?: boolean;
}

// O portão só age na home (PT `/` ou EN `/en`); conteúdo profundo e crawlers passam direto (SEO).
export function shouldShowTerminal({ path, hasPassed, isCrawler, reopen = false }: GateInput): boolean {
  if (isCrawler || (hasPassed && !reopen)) return false;
  return path === '/' || path === '/en' || path === '/en/';
}

const BOT_RE = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|preview/i;
export function isCrawlerUA(ua: string | null): boolean {
  return !!ua && BOT_RE.test(ua);
}
