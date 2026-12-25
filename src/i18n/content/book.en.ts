// Annex A (the book) — EN. Sprint D3. Chapter titles from manuscrito-en/_toc.en.md;
// intercepted excerpts quoted from the EN edition (manuscrito-en/*.en.md), not re-translated.
import type { BookContent } from './book.pt';

export const book: BookContent = {
  title: 'ANNEX A · THE DOCUMENT',
  description:
    'The document: 7 chapters + conclusion + manifesto on how cryptography, blockchain and AI turned into surveillance. Read the intercepted excerpts. On Amazon December 31, 2026; free (CC BY-SA 4.0) on 22 May 2028.',
  tag: 'Annex A · seized evidence',
  h2a: 'THE ',
  h2b: 'DOCUMENT',
  docsub:
    'Non-fiction. 7 chapters. The thesis: the technology that promised to set us free — cryptography, blockchain, AI — was captured by States and corporations and became the most efficient arm of control that ever existed. The pattern is structural, not an accident.',
  meta: '≈ 170 pages · 7 chapters + conclusion + manifesto · © all rights reserved · CC BY-SA 4.0 on 22 May 2028',
  indexTag: 'Evidence index',
  broken: 'mismatch',
  tamper: 'tamper with evidence',
  chapters: [
    ['CH 01', 'The internet that was never ours again'],
    ['CH 02', 'Privacy: the thing they tried to codify as a right'],
    ['CH 03', 'Bitcoin: the first serious attempt to give it back'],
    ['CH 04', 'Boom and hangover: crypto from 2020 to 2024'],
    ['CH 05', 'GDPR, LGPD and the tension of immutability'],
    ['CH 06', 'AI changes everything (again)'],
    ['CH 07', 'x402 and the agent economy'],
    ['CLOSE', 'Conclusion · back to the beginning'],
    ['CLOSE', 'Manifesto · one more cypherpunk manifesto'],
  ],
  interceptTag: 'Intercepts',
  excerpts: [
    {
      tilt: 1, freq: '1.404 MHz', cap: 'CHAPTER 1',
      text: 'Surveillance used to be uniforms, file cabinets, authorized wiretaps. It still belongs to the state — except the state outsourced it. Whoever does the dirty work now has a pretty interface, gentle microcopy, and asks permission before rummaging through your life. Same job, outsourced and sanitized.',
    },
    {
      tilt: 2, freq: '0.953 MHz', cap: 'CHAPTER 6',
      text: 'Artificial intelligence didn’t invent surveillance. It inherited it. […] What changes is the kind of reading. Until now, the machine recorded what you did. From here on, it deduces what you are.',
    },
    {
      tilt: 3, freq: '2.110 MHz', cap: 'CHAPTER 2',
      text: 'Privacy isn’t the right to hide something ugly. It’s the right to fuck up in peace, to be wrong, to change — and, for millions of people, it’s the right that comes before all the others: the right to go on existing.',
    },
  ],
  opened: 'BROKEN',
  secretPage: {
    title: 'Page IV · Not in the inventory', seal: 'NO RECORD',
    text: "Don't trust the State. Don't trust the company. Don't trust me. Verify.", link: 'Start with me: verify the informant',
  },
  sampleTag: 'Seized sample',
  folds: [
    {
      title: 'Page I · Chapter 1', seal: 'SEALED',
      paras: [
        'This is where this book begins. Not with a state conspiracy. Not with a software bug. Not with a lone villain. With the banal fact that the largest privacy fine in history changed exactly nothing — because the problem was never one company. It was, and still is, an architecture. Let’s call it by the names it uses.',
      ],
    },
    {
      title: 'Page II · Convenience', seal: 'SEALED',
      paras: [
        'Every wave of the internet came in through the same door, and the justification is always a good one: national defense at the start, access to information next, connecting people after that, the convenience of everything now.',
        'Each wave also repeated the same economic pattern: it promises one thing and charges for another. And what it charges is always the same — attention, profile, preference, behavioral pattern. In a word, personal data. In another, more accurate word, privacy.',
      ],
    },
    {
      title: 'Page III · From the manifesto', seal: 'CLASSIFIED',
      paras: [
        'This is a tired manifesto.',
        'I wish I had the breath to scream. All I have is the words, and the stubbornness to still write them. I don’t write standing up, fist in the air. I write sitting down, from inside the trap, small before the machine that was built around me before I ever got here. There is nowhere to point the finger from. There is no outside left.',
      ],
    },
  ],
  epigraph: '"Wer sich nicht selbst befiehlt, / Bleibt immer ein Knecht."',
  epigraphCredit: '— Johann Wolfgang von Goethe · he who does not command himself remains forever a servant.',
  hintA: 'the full document goes free on 22 May 2028 · ',
  hintLink: 'get notified',
};
