// Lançamento e links da Amazon, um por edição. Com `null`, o site mostra a data e o botão "Avise-me".
// Com a URL, a Amazon vira o botão principal: "Pré-venda" até o lançamento, "Adquirir" a partir dele, sem publicar de novo.
import type { Lang } from '../i18n/routes';

export const LAUNCH_DATE = '2026-12-31';
export const AMAZON_URL: Record<Lang, string | null> = {
  pt: 'https://www.amazon.com.br/dp/B0HV15N64P',
  en: 'https://www.amazon.com/dp/B0HTKV9WHV',
};

/** O livro já saiu? Conta a partir da meia-noite de Brasília do dia do lançamento. */
export const isLaunched = (now: number = Date.now()): boolean => now >= Date.parse(`${LAUNCH_DATE}T00:00:00-03:00`);
