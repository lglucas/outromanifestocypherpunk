// Gestos dos lemas: decifrar e conferir de verdade, desviar a câmera, bater de novo. Nada sai do navegador.
import { isFrozen } from './freeze';
import { GENESIS_HASH, GENESIS_HEADER, blockHash } from '../dossie/genesis';
import { collect } from '../relics/store';

const GLYPHS = '0123456789ABCDEF#$%&';

/** Quadro da decifração: `done` letras certas, o resto em ruído. Pontuação fica no lugar. */
export function scrambleFrame(text: string, done: number, pick: (n: number) => number): string {
  return Array.from(text).map((ch, i) => (i < done || !/[A-Z]/i.test(ch) ? ch : GLYPHS[pick(GLYPHS.length)])).join('');
}

export async function sha256Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
}

export function initMottos(root: HTMLElement): void {
  const out = root.querySelector<HTMLElement>('[data-motto-why]')!;
  const hint = out.textContent ?? '';
  const why = JSON.parse(root.dataset.why ?? '{}') as Record<string, string>;
  const btns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-motto]'));

  const decode = (b: HTMLElement) => {
    const letters = Array.from(b.querySelectorAll<HTMLElement>('.l'));
    if (isFrozen() || b.dataset.busy) return;
    b.dataset.busy = '1';
    const text = letters.map((l) => (l.dataset.c ??= l.textContent ?? '')).join('');
    let n = -4;
    const id = setInterval(() => {
      const f = Array.from(scrambleFrame(text, Math.max(0, n), (m) => Math.floor(Math.random() * m)));
      letters.forEach((l, i) => { l.textContent = f[i]; });
      if (n++ >= text.length || isFrozen()) { clearInterval(id); letters.forEach((l) => { l.textContent = l.dataset.c ?? ''; }); delete b.dataset.busy; }
    }, 42);
  };
  const avert = (on: boolean) => document.dispatchEvent(new CustomEvent('livro:desviar', { detail: on }));

  btns.forEach((b) => {
    const id = b.dataset.motto!;
    b.addEventListener('pointerenter', () => { if (id === 'verify') decode(b); if (id === 'privacy') avert(true); });
    b.addEventListener('pointerleave', () => { if (id === 'privacy') avert(false); });
    b.addEventListener('click', async () => {
      const open = b.getAttribute('aria-expanded') !== 'true';
      btns.forEach((x) => { x.setAttribute('aria-expanded', String(open && x === b)); x.classList.remove('toca'); });
      out.classList.toggle('on', open);
      out.textContent = open ? why[id] : hint;
      if (!open) return;
      b.classList.add('toca');
      setTimeout(() => b.classList.remove('toca'), 1800);
      if (id === 'privacy') { avert(true); setTimeout(() => avert(false), 2600); }
      if (id !== 'verify') return;
      // Com o Arquivo 0000 aberto, a ordem do carimbo vale para o bloco gênesis.
      if (document.body.dataset.arquivo === '0000') {
        const hash = globalThis.crypto?.subtle ? await blockHash(GENESIS_HEADER) : null;
        const line = document.createElement('code');
        line.textContent = hash ?? GENESIS_HASH;
        out.replaceChildren((hash ? root.dataset.zero : root.dataset.nomath) ?? '', line);
        if (!hash || hash === GENESIS_HASH) collect('arquivo-zero');
        return;
      }
      decode(b);
      if (!globalThis.crypto?.subtle) return;
      const code = document.createElement('code');
      code.textContent = `${await sha256Hex(b.getAttribute('aria-label') ?? '')} ✓ ${root.dataset.checked}`;
      if (b.getAttribute('aria-expanded') === 'true') out.append(code);
    });
  });

  let turn = 0;
  let seen = false;
  if (typeof IntersectionObserver !== 'undefined') new IntersectionObserver((e) => { seen = e.at(-1)!.isIntersecting; }).observe(root);
  setInterval(() => {
    if (!seen || isFrozen() || document.hidden || root.matches(':hover')) return;
    const b = btns[turn++ % btns.length];
    b.classList.add('bate');
    setTimeout(() => b.classList.remove('bate'), 460);
  }, 5200);
}
