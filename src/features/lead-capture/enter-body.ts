// Leitura defensiva do corpo de POST /api/enter (null, número e tipos errados não derrubam a rota). Onda 1.
import { isLang } from '../i18n/detect-locale';
import type { Lang } from '../../i18n/routes';

export interface EnterBody {
  name: string;
  email: string;
  lang: Lang;
  /** visitante que recusou dar o e-mail: entra sem cadastro */
  anonymous: boolean;
}

const text = (v: unknown): string => (typeof v === 'string' ? v.trim() : '');

export function parseEnterBody(raw: unknown): EnterBody | null {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return null;
  const b = raw as Record<string, unknown>;
  const lang = text(b.lang);
  return {
    name: text(b.name),
    email: text(b.email),
    lang: isLang(lang) ? lang : 'pt',
    anonymous: b.anonymous === true,
  };
}
