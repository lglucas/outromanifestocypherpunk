// Dicionário de UI compartilhada (moldura, abas, CTAs, tarjas). PT + EN. Sprint D3.
import type { Lang } from './routes';
export type { Lang } from './routes';

const pt = {
  htmlLang: 'pt-BR',
  ogLocale: 'pt_BR',
  timeLocale: 'pt-BR',
  siteTitle: 'O Outro Manifesto Cypherpunk',
  siteTagline: 'por que a tecnologia que prometia libertar virou braço do controle',
  classbar: 'CLASSIFICADO · NÍVEL VERMELHO',
  sector: 'SETOR:',
  agency: 'DEPARTAMENTO DE INFERÊNCIA TOTAL',
  division: 'DIVISÃO DE ANÁLISE COMPORTAMENTAL',
  protocol: 'PROTOCOLO 0001 · © TODOS OS DIREITOS RESERVADOS · CC BY-SA 4.0 EM 22/05/2028',
  lastSweep: 'última varredura · operadora',
  informant: 'o informante',
  privacy: 'privacidade',
  privacyPolicy: 'Política de privacidade',
  tabsAria: 'Anexos do dossiê',
  tabs: {
    home: ['ANEXO —', 'SUJEITO'],
    book: ['ANEXO A', 'DOCUMENTO'],
    author: ['ANEXO B', 'INFORMANTE'],
    download: ['ANEXO C', 'LIBERAÇÃO'],
  } as Record<'home' | 'book' | 'author' | 'download', [string, string]>,
  ctaNotify: 'Avise-me do lançamento',
  ctaNotifyFree: 'Avise-me quando for livre',
  freeNote: 'Livre para copiar em 22/05/2028, sob CC BY-SA 4.0.',
  ctaAmazon: 'Adquirir na Amazon',
  ctaPreorder: 'Pré-venda na Amazon',
  ctaPreorderWhen: 'Chega em 31 de dezembro',
  ctaAmazonSoon: 'Na Amazon em 31 de dezembro',
  declassified: 'DESCLASSIFICADO',
  reclassified: 'RECLASSIFICADO',
  reveal: 'REVELAR',
  redactAgain: 'RE-TARJAR',
  tapToReveal: 'toque para desclassificar',
  freeze: 'congelar vigilância',
  unfreeze: 'retomar vigilância',
  coverAlt: 'Capa do livro O Outro Manifesto Cypherpunk: uma figura de capuz entre a cidade vigiada, em azul, e a rede em brasa',
  reopen: '› reabrir transmissão',
  testimonials: 'Testemunhos',
};

export type UiDict = typeof pt;

const en: UiDict = {
  htmlLang: 'en',
  ogLocale: 'en_US',
  timeLocale: 'en-GB',
  siteTitle: 'The Other Cypherpunk Manifesto',
  siteTagline: 'why the technology that promised to set us free became an arm of control',
  classbar: 'CLASSIFIED · LEVEL RED',
  sector: 'SECTOR:',
  agency: 'DEPARTMENT OF TOTAL INFERENCE',
  division: 'BEHAVIORAL ANALYSIS DIVISION',
  protocol: 'PROTOCOL 0001 · © ALL RIGHTS RESERVED · CC BY-SA 4.0 ON 22 MAY 2028',
  lastSweep: 'last sweep · carrier',
  informant: 'the informant',
  privacy: 'privacy',
  privacyPolicy: 'Privacy policy',
  tabsAria: 'Dossier annexes',
  tabs: {
    home: ['ANNEX —', 'SUBJECT'],
    book: ['ANNEX A', 'DOCUMENT'],
    author: ['ANNEX B', 'INFORMANT'],
    download: ['ANNEX C', 'RELEASE'],
  },
  ctaNotify: 'Tell me when it launches',
  ctaNotifyFree: 'Tell me when it goes free',
  freeNote: 'Free to copy on 22 May 2028, under CC BY-SA 4.0.',
  ctaAmazon: 'Get it on Amazon',
  ctaPreorder: 'Pre-order on Amazon',
  ctaPreorderWhen: 'Out December 31',
  ctaAmazonSoon: 'On Amazon December 31',
  declassified: 'DECLASSIFIED',
  reclassified: 'RECLASSIFIED',
  reveal: 'REVEAL',
  redactAgain: 'REDACT AGAIN',
  tapToReveal: 'tap to declassify',
  freeze: 'freeze surveillance',
  unfreeze: 'resume surveillance',
  coverAlt: 'Cover of The Other Cypherpunk Manifesto: a hooded figure between the watched city, in blue, and the burning network',
  reopen: '› reopen transmission',
  testimonials: 'Testimony',
};

export const ui: Record<Lang, UiDict> = { pt, en };

export function t(lang: Lang): UiDict {
  return ui[lang] ?? ui.pt;
}

/** Idioma a partir do Astro.currentLocale (qualquer coisa ≠ 'en' é PT). */
export function langOf(locale: string | undefined): Lang {
  return locale === 'en' ? 'en' : 'pt';
}
