// Annex C (launch + release on 22 May 2028) — EN. Sprint D3 (license D-034/D-035).
import type { DownloadContent } from './download.pt';

export const download: DownloadContent = {
  title: 'Free on 22 May 2028 | The Other Cypherpunk Manifesto',
  description:
    'The book goes free on 22 May 2028, in PDF and EPUB, under CC BY-SA 4.0. Until then, it is on Amazon. Leave your email and get notified.',
  tag: 'Annex C · release',
  h2a: 'THE ',
  h2b: 'RELEASE',
  h3: 'Scheduled declassification',
  introHtml:
    'For now, the document is <strong>© all rights reserved</strong>. It comes out on <strong>Amazon</strong> first, on <strong>December 31, 2026</strong>. On <strong>22 May 2028</strong> — Bitcoin Pizza Day — it goes properly free: <strong>PDF and EPUB under CC BY-SA 4.0</strong>, to copy, study and pass around. Leave a contact channel and we’ll ping you on both dates: the launch and the release.',
  introLaunchedHtml:
    'The document is <strong>© all rights reserved</strong> and is out now on <strong>Amazon</strong>. On <strong>22 May 2028</strong> — Bitcoin Pizza Day — it goes properly free: <strong>PDF and EPUB under CC BY-SA 4.0</strong>, to copy, study and pass around. Leave a contact channel and we’ll ping you on release day.',
  placeholder: 'your-email@encrypted.domain',
  emailAria: 'your email',
  button: 'Notify me',
  privacyLine:
    'We keep your email, the page language and the date you agreed, on our own server. We don’t sell it, don’t infer from it, don’t hand it to anyone. (Yes — the irony has not escaped us.)',
  lock: { label: 'Time lock · 22 May', digit: ['turn the tens of the year', 'turn the units of the year'],
    notes: { now: 'Opens in {n} days. The date is no accident.', born: 'Clack. That unlocked something else.', near: 'Close. The coin existed that year, but no one had bought anything with it.', locked: 'Nothing. Still locked.', late: 'By then it will already be free.' } },
  meter: { typed: 'You typed {n} characters. Sent: 0.', sending: 'Sending now, because you said so.', sent: 'Sent: 1 email.', lost: 'It left here, but was not saved.' },
  inside: { open: 'see what the button sends', note: 'This is what leaves your browser, and nothing else. The server adds the date and the consent text.' },
  daysLeft: '{n} days left',
  freeStamp: 'Free on 22 May 2028',
  okLaunched: '► CHANNEL REGISTERED. YOU WILL HEAR FROM US ON RELEASE DAY. NO DATA INFERRED.',
  hintA: '© all rights reserved · CC BY-SA 4.0 on 22 May 2028 · ',
  hintB: "don't trust, verify",
  leadName: 'reader (release)',
  msg: {
    invalid: '✕ INVALID ADDRESS — TRY AGAIN.',
    processing: '► PROCESSING...',
    ok: '► CHANNEL REGISTERED. YOU WILL HEAR FROM US ON BOTH DATES: THE LAUNCH AND THE RELEASE. NO DATA INFERRED.',
    fail: '✕ REGISTRATION FAILED. YOUR EMAIL WAS NOT SAVED — TRY AGAIN.',
  },
};
