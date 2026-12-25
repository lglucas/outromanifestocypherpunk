// Chamada a /api/enter pelo terminal. Nunca lança: `registered` só é true se o servidor confirmou. Onda 1.
import type { ServerVisitorData } from '../visitor-data/types';
import type { Lang } from '../../i18n/routes';

const TIMEOUT_MS = 12000;

export type EnterRequest = { lang: Lang } & ({ name: string; email: string } | { anonymous: true });
export interface EnterResult { registered: boolean; visitor: ServerVisitorData }

export const EMPTY_VISITOR: ServerVisitorData = {
  ip: null,
  geo: { country: null, region: null, city: null, isp: null, accuracyKm: null },
};

export async function postEnter(body: EnterRequest): Promise<EnterResult> {
  try {
    const res = await fetch('/api/enter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(String(res.status));
    const data = (await res.json()) as Partial<EnterResult>;
    return { registered: data.registered === true, visitor: data.visitor ?? EMPTY_VISITOR };
  } catch {
    return { registered: false, visitor: EMPTY_VISITOR };
  }
}

/** "não", "no", "pular"... no campo de e-mail: a pessoa recusou, e recusar é permitido. */
export function isRefusal(input: string): boolean {
  return /^(n|nao|não|no|nope|pular|skip|sair|exit)[.!]?$/i.test(input.trim());
}
