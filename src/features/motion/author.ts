// Página do autor: gaveta, conversa a sós, oráculo que decide sozinho e a tarja que desiste.
import { isFrozen } from './freeze';
import { onVisible, stageClear } from './stage';
import { collect } from '../relics/store';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function drawer(btn: HTMLButtonElement): void {
  const box = document.getElementById(btn.getAttribute('aria-controls') ?? '')!;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    box.hidden = !open;
    if (open) collect('gaveta');
  });
}

function informant(mug: HTMLElement): void {
  const cap = document.querySelector<HTMLElement>('[data-informant-cap]')!;
  const words = JSON.parse(mug.dataset.words ?? '{}') as { alone: string; watched: string; met: string };
  const usual = cap.textContent ?? '';
  let timer = 0;
  const rest = () => { cap.textContent = mug.classList.contains('olhos') ? words.met : isFrozen() ? words.alone : usual; };
  document.addEventListener('livro:freeze', () => { clearTimeout(timer); if (!isFrozen()) mug.classList.remove('olhos'); rest(); });
  mug.addEventListener('click', () => {
    clearTimeout(timer);
    if (isFrozen()) { mug.classList.add('olhos'); rest(); collect('a-sos'); return; }
    cap.textContent = words.watched;
    timer = window.setTimeout(rest, 4000);
  });
  rest();
}

function depth(mug: HTMLElement): void {
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || isFrozen()) return;
    const r = mug.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    mug.style.setProperty('--dx', String(Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / 500))));
    mug.style.setProperty('--dy', String(Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / 500))));
  }, { passive: true });
}

function oracle(btn: HTMLElement): void {
  const spans = Array.from(btn.querySelectorAll('span')), note = document.querySelector<HTMLElement>('[data-oracle-note]')!;
  let busy = false;
  const light = (k: number) => spans.forEach((s, i) => s.classList.toggle('aceso', i === k));
  const run = async () => {
    if (busy) return;
    busy = true;
    if (!isFrozen()) for (let i = 0; i < 9; i++) { light(i % 3); await wait(70 + i * 26); }
    light(2);
    busy = false;
  };
  btn.addEventListener('click', () => { note.textContent = btn.dataset.note ?? ''; void run(); });
  void stageClear().then(() => onVisible(btn, run, 1));
}

function stubborn(bar: HTMLElement): void {
  const note = document.querySelector<HTMLElement>('[data-objection]')!;
  let tries = 0;
  const go = () => {
    if (!bar.classList.contains('revealed') || !note.hidden) return;
    tries += 1;
    if (tries >= 3) { note.hidden = false; return; }
    bar.classList.add('tenta');
    setTimeout(() => bar.classList.remove('tenta'), 420);
  };
  bar.addEventListener('click', go);
  bar.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
}

function comma(btn: HTMLElement): void {
  btn.addEventListener('click', () => { btn.textContent = btn.dataset.almost ?? ''; btn.classList.add('virgula'); document.querySelector<HTMLElement>('[data-comma-note]')!.hidden = false; });
}

export function initAuthor(doc: Document = document): void {
  const on = <T extends HTMLElement>(s: string, f: (el: T) => void) => doc.querySelectorAll<T>(s).forEach(f);
  on<HTMLButtonElement>('[data-drawer]', drawer);
  on('[data-informant]', informant);
  on('[data-depth]', depth);
  on('[data-oracle]', oracle);
  on('.testimony .redact', stubborn);
  on('[data-comma]', comma);
}
