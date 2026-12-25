// Home (FILE No. 0001) — EN. Sprint D3.
import type { HomeContent } from './home.pt';
import { LAUNCH_DATE } from '../../config/links';

const SITE = 'https://outromanifesto.space';

export const home: HomeContent = {
  title: 'FILE No. 0001 — YOU',
  description:
    'You stopped being a citizen. You became a user. The Other Cypherpunk Manifesto — why the technology that promised to set us free became the most efficient arm of control. On Amazon December 31, 2026; free (CC BY-SA 4.0) on 22 May 2028.',
  h1: ['FILE No. ', ' — '],
  names: ['PROFILE', 'PRODUCT', 'PATTERN'],
  before: 'BEFORE YOU',
  zero: {
    head: '3 JAN 2009 · SUBJECT: Bitcoin genesis block',
    quote: 'The Times 03/Jan/2009 Chancellor on brink of second bailout for banks',
    gloss: 'The headline Satoshi engraved in the first block.',
    clue: 'Do not trust this file. A stamp, further down, tells you to check.',
  },
  you: 'YOU',
  byline: 'a book by Lucas Lopes Galvão',
  pitch: 'Why the technology that promised to set us free became an arm of control.',
  subjectTag: 'Subject record',
  thesisA: 'You stopped being a ',
  thesisStruck: 'citizen',
  thesisB: 'You became a user.',
  sloganA: 'The technology that promised to set us free became the most efficient arm of control that ever existed. ',
  sloganB: 'Then it gave a keynote about innovation.',
  hintA: 'open the annexes · ',
  hintB: 'eight relics are hidden here',
  jsonLd: [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'The Other Cypherpunk Manifesto', url: `${SITE}/en`, inLanguage: 'en' },
    {
      '@context': 'https://schema.org', '@type': 'Book', name: 'The Other Cypherpunk Manifesto',
      alternativeHeadline: 'why the technology that promised to set us free became an arm of control',
      author: { '@type': 'Person', name: 'Lucas Lopes Galvão' }, inLanguage: 'en',
      about: 'privacy, surveillance, cryptography, blockchain, artificial intelligence',
      isAccessibleForFree: false,
      datePublished: LAUNCH_DATE,
      image: `${SITE}/capa/capa-2027-en-800.webp`,
      url: `${SITE}/en`,
    },
  ],
};
