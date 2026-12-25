// Frase de consentimento: a MESMA string é exibida no terminal e em /download e gravada no Listmonk.
// Não reescreva numa tela só: mude aqui.
// D3: por idioma + finalidade alinhada à licença (aviso de lançamento e liberação em 22/05/2028).
import type { Lang } from '../../i18n/routes';

export const CONSENT_STATEMENTS: Record<Lang, string> = {
  pt: 'Ao enviar meu e-mail, aceito receber por e-mail o aviso de lançamento do livro e da liberação gratuita (PDF/EPUB) em 22/05/2028. Troca declarada: e-mail pelo dossiê.',
  en: 'By sending my email, I agree to receive emails about the book launch and its free release (PDF/EPUB) on 22 May 2028. Declared trade: email for the dossier.',
};

/** Mantido por compatibilidade (PT). */
export const CONSENT_STATEMENT = CONSENT_STATEMENTS.pt;

export function buildConsentNote(timestampIso: string, lang: Lang = 'pt'): string {
  return `${CONSENT_STATEMENTS[lang]} [consentido em ${timestampIso}]`;
}
