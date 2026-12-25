// Lançamento e links da Amazon, um por edição. Com `null`, o site mostra a data e o botão "Avise-me".
// Quando a página da Amazon existir, troque por uma URL: "Comprar" vira o botão principal naquele idioma.
import type { Lang } from '../i18n/routes';

export const LAUNCH_DATE = '2026-12-31';
export const AMAZON_URL: Record<Lang, string | null> = { pt: null, en: null };
