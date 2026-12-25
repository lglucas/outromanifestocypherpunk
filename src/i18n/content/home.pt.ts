// Home (ARQUIVO Nº 0001) — PT. Sprint D3.
import { LAUNCH_DATE } from '../../config/links';

const SITE = 'https://outromanifesto.space';

export const home = {
  title: 'ARQUIVO Nº 0001 — VOCÊ',
  description:
    'Você deixou de ser cidadão. Virou usuário. O Outro Manifesto Cypherpunk — por que a tecnologia que prometia libertar virou o braço mais eficiente de controle. Na Amazon em 31/12/2026; livre (CC BY-SA 4.0) em 22/05/2028.',
  h1: ['ARQUIVO Nº ', ' — '],
  names: ['PERFIL', 'PRODUTO', 'PADRÃO'],
  before: 'ANTES DE VOCÊ',
  zero: {
    head: '3 JAN 2009 · SUJEITO: bloco gênesis do Bitcoin',
    quote: 'The Times 03/Jan/2009 Chancellor on brink of second bailout for banks',
    gloss: 'A manchete que Satoshi gravou no primeiro bloco: o governo à beira de um segundo socorro aos bancos.',
    clue: 'Não confie nesta ficha. Um carimbo, mais abaixo, manda conferir.',
  },
  you: 'VOCÊ',
  byline: 'um livro de Lucas Lopes Galvão',
  pitch: 'Por que a tecnologia que prometia libertar virou braço do controle.',
  subjectTag: 'Ficha do sujeito',
  thesisA: 'Você deixou de ser ',
  thesisStruck: 'cidadão',
  thesisB: 'Virou usuário.',
  sloganA: 'A tecnologia que prometia libertar virou o braço mais eficiente de controle que já existiu. ',
  sloganB: 'E ainda transformou isso numa palestra de inovação.',
  hintA: 'abra os anexos · ',
  hintB: 'há oito relíquias escondidas',
  jsonLd: [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'O Outro Manifesto Cypherpunk', url: SITE, inLanguage: 'pt-BR' },
    {
      '@context': 'https://schema.org', '@type': 'Book', name: 'O Outro Manifesto Cypherpunk',
      alternativeHeadline: 'por que a tecnologia que prometia libertar virou braço do controle',
      author: { '@type': 'Person', name: 'Lucas Lopes Galvão' }, inLanguage: 'pt-BR',
      about: 'privacidade, vigilância, criptografia, blockchain, inteligência artificial',
      isAccessibleForFree: false,
      datePublished: LAUNCH_DATE,
      image: `${SITE}/capa/capa-2027-pt-800.webp`,
      url: SITE,
    },
  ] as Record<string, unknown>[],
};

export type HomeContent = typeof home;
