// Privacy policy — EN. Sprint D3 (license D-034/D-035 + language cookie). Items are inline HTML.
import type { PrivacyContent } from './privacy.pt';

export const privacy: PrivacyContent = {
  title: 'Site privacy | The Other Cypherpunk Manifesto',
  description:
    'What the book’s site collects (email and anonymous statistics), why, and how to have it deleted. Your browser’s "Do Not Track" setting is honored.',
  tag: 'Annex · legal duty',
  h2a: 'PRIVACY ',
  h2b: '(for real)',
  docsub:
    'A book about surveillance can’t be careless with your data. So here it is, minus the decorative legalese: exactly what we collect, why, and how to get out.',
  sections: [
    {
      h: 'What we collect',
      items: [
        '<strong>Your email and name</strong>, if you give them in the terminal or the notification form. Stored in our <strong>Listmonk</strong> (our own server), with your explicit consent, its date and the language you signed up in (pt/en). In the terminal, you can get in without giving anything.',
        '<strong>Anonymous traffic stats</strong>, via <strong>self-hosted Umami</strong> (on our server) — no cookies, nothing that identifies you, no raw IP or User-Agent kept. Aggregate numbers only (page views, country, referrer, and which links and buttons get clicked, never what you type).',
        '<strong>Downloads:</strong> when a file is downloaded from here, the server adds one to that day’s count. This is all it stores: the day, the file and the total. Nothing about who downloaded it.',
        '<strong>What the terminal and the dossier record show you</strong> (IP, approximate city, carrier, device) <strong>is not stored on the server</strong>: it comes from your connection and your browser on the spot, is shown only to you and disappears when you close the tab. The record fills itself in even if you told the terminal nothing. The demonstration is the point; the collection isn’t.',
        '<strong>Wrong password:</strong> if you get a password wrong on this site, the server holds your IP in memory only, for ten minutes, to stop anyone guessing. Then it erases it.',
        '<strong>The streets in "automatic capture"</strong> are official London cameras, with video recorded minutes ago. Our server fetches the video: your IP never reaches them. The green markers run only in your browser, follow movement and identify no one. The faces were made by AI. Your camera is never requested.',
        '<strong>Two functional cookies</strong>, no tracking: <code>livro_entered</code> (remembers you already went through the terminal) and <code>lang</code> (remembers the language you picked in the switcher). If you use the "freeze surveillance" button, that choice is kept only in your browser (<code>livro_frozen</code>). The relics you find also stay only in your browser (<code>livro_reliquias</code>). Your browser’s language is read only to choose the PT or EN version of the page — it isn’t stored.',
      ],
    },
    {
      h: 'Why',
      items: [
        'Email: to let you know when the book launches on Amazon and when it’s released for free (PDF/EPUB, CC BY-SA 4.0) on 22 May 2028.',
        'Stats: to see how many people show up, from where, and what gets clicked and downloaded — nothing more.',
      ],
    },
    {
      h: 'Retention and your rights',
      items: [
        'Your email stays until you <strong>unsubscribe</strong> (link in every email we send).',
        'Want to see, correct or <strong>delete</strong> your data? Write to <a href="mailto:contato@lucasgalvao.com.br">contato@lucasgalvao.com.br</a> — we’ll sort it out.',
        'We don’t sell, rent or hand your data to anyone. (Yes, the irony of a book about this promising this has not escaped us.)',
      ],
    },
  ],
  dntH: '"Do Not Track"',
  dntHtml:
    'If your browser sends the <em>Do Not Track</em> signal, our analytics <strong>honors it</strong> and doesn’t count you: no visit, no click, no download. Here, it works. The book is about why that little checkbox almost never protects you anywhere else on the internet.',
  foot: 'Book license: © all rights reserved; CC BY-SA 4.0 from 22 May 2028. Last updated: December 2026.',
  hintA: "don't trust, ",
  hintB: 'verify',
};
