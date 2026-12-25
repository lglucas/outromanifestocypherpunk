// Um endereço só por página: https e sem barra no fim. Decisão pura; o middleware responde o 301.
import { findRoute, normalizePath } from '../../i18n/routes';

const HOST = 'outromanifesto.space';

export interface CanonicalRequest {
  method: string;
  host: string | null;
  /** x-forwarded-proto do Cloudflare; ausente em desenvolvimento e na checagem de saúde. */
  proto: string | null;
  path: string;
  /** query string com o "?" (pode ser vazia) */
  search: string;
}

/** Endereço certo, ou null se o pedido já está nele. */
export function canonicalRedirect({ method, host, proto, path, search }: CanonicalRequest): string | null {
  if (method !== 'GET' && method !== 'HEAD') return null;
  const clean = findRoute(path) ? normalizePath(path) : path;
  if (host === HOST && proto === 'http') return `https://${HOST}${clean}${search}`;
  return clean !== path ? `${clean}${search}` : null;
}
