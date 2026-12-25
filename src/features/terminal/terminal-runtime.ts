// Roteiro do terminal, do boot à entrada no dossiê. A tela fica em terminal-ui.ts. Onda 1.
import { initialState, reduce } from './machine';
import { getScript } from './script';
import { pathFor, type Lang } from '../../i18n/routes';
import { t } from '../../i18n/ui';
import { buildRevealLines } from './build-reveal-lines';
import { createTerminalUi, TerminalClosed, type TerminalUi } from './terminal-ui';
import { postEnter, isRefusal, type EnterResult } from './enter-client';
import { collectFingerprint } from '../visitor-data/client-fingerprint';
import { validateEmail } from '../lead-capture/validate-email';
import { CONSENT_STATEMENTS } from '../lead-capture/consent';
import { writeVisitorSession } from '../dossie/visitor-session';
import { fillEasterEggs } from '../dossie/fill-easter-eggs';

type Script = ReturnType<typeof getScript>;
const isNo = (answer: string) => answer.toUpperCase().startsWith('N');

/** Pede o e-mail até ser válido; null = a pessoa recusou. */
async function askEmail(ui: TerminalUi, S: Script, lang: Lang): Promise<string | null> {
  await ui.type(S.askEmail);
  for (;;) {
    const value = await ui.ask({
      label: S.prompts.email, send: S.prompts.send, type: 'email', autocomplete: 'email',
      note: { text: CONSENT_STATEMENTS[lang], linkText: t(lang).privacyPolicy, href: pathFor('privacy', lang) },
    });
    if (isRefusal(value)) return null;
    const v = validateEmail(value);
    if (v.ok) return value;
    await ui.type(S.emailReject[v.reason]);
  }
}

/** Cadastra; se falhar, conta a verdade e oferece nova tentativa. */
async function register(ui: TerminalUi, S: Script, lang: Lang, name: string, email: string): Promise<EnterResult> {
  for (;;) {
    const res = await postEnter({ name, email, lang });
    if (res.registered) return res;
    await ui.type(S.signupFail);
    if (isNo(await ui.ask({ label: S.prompts.answer, send: S.prompts.send }))) return res;
  }
}

async function play(ui: TerminalUi, root: HTMLElement, lang: Lang) {
  const S = getScript(lang);
  let s = initialState();

  await ui.type(S.boot);
  s = reduce(s, { type: 'BOOT_DONE' });
  await ui.type(S.contact);
  s = reduce(s, { type: 'CONTACT_DONE' });

  await ui.type(S.askName);
  const name = await ui.ask({ label: S.prompts.name, send: S.prompts.send, autocomplete: 'given-name' });
  s = reduce(s, { type: 'NAME_SUBMIT', value: name });

  const email = await askEmail(ui, S, lang);
  s = reduce(s, { type: 'EMAIL_SUBMIT', value: email ?? '' });
  if (email === null) await ui.type(S.noEmail);
  const { visitor: server } = email === null
    ? await postEnter({ anonymous: true, lang })
    : await register(ui, S, lang, name, email);

  const fp = await collectFingerprint();
  // O dossiê lê daqui; sem sessionStorage (modo restrito) ele só fica sem os dados.
  try { writeVisitorSession({ name, server, fp }); } catch { /* segue sem a ficha */ }

  await ui.type(buildRevealLines(name, server, fp, lang));
  s = reduce(s, { type: 'REVEAL_DONE' });
  await ui.type(S.confession);
  s = reduce(s, { type: 'CONFESSION_DONE' });
  await ui.type(S.question);
  const no = isNo(await ui.ask({ label: S.prompts.answer, send: S.prompts.send }));
  s = reduce(s, { type: 'ANSWER', value: no ? 'N' : 'S' });

  if (s.act === 'denied') {
    await ui.type(S.denied);
    root.classList.add('term-shutdown');
    await ui.pause(900);
  } else {
    await ui.type(S.handoff);
    await ui.pause(600);
  }
}

export async function runTerminal(root: HTMLElement, lang: Lang = 'pt') {
  const out = root.querySelector<HTMLElement>('[data-term-out]');
  if (!out) return;
  const ui = createTerminalUi(root, out);
  try {
    await play(ui, root, lang);
  } catch (e) {
    // Saiu pelo botão ou Esc: nada a fazer. Erro inesperado: também não prende ninguém aqui.
    if (!(e instanceof TerminalClosed)) console.error(e);
  }
  // O dossiê já está na página, por baixo: basta fechar e preencher a ficha.
  if (root.isConnected) ui.close();
  await fillEasterEggs();
}
