// Vida e segredos da home: luz no título, nomes que o arquivo tenta, palavra riscada e Arquivo 0000.
import { isFrozen } from './freeze';
import { onVisible, stageClear } from './stage';
import { readingPercent } from './live-file';
import { collect } from '../relics/store';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function titleLight(h1: HTMLElement): void {
  const set = (x: number) => h1.style.setProperty('--x', `${x}px`);
  h1.addEventListener('pointermove', (e) => { if (isFrozen()) return; h1.classList.add('luz'); set(e.clientX - h1.getBoundingClientRect().left); });
  h1.addEventListener('pointerleave', () => h1.classList.remove('luz'));
  void stageClear().then(async () => {
    if (isFrozen()) return;
    h1.classList.add('luz');
    const w = h1.offsetWidth + 400, t0 = performance.now();
    const go = (now: number) => {
      const k = (now - t0) / 1500;
      set(k * w - 200);
      if (k < 1 && !isFrozen()) requestAnimationFrame(go); else h1.classList.remove('luz');
    };
    requestAnimationFrame(go);
  });
}

function renames(you: HTMLElement): void {
  const names = JSON.parse(you.dataset.names ?? '[]') as string[], real = you.textContent ?? '';
  let busy = false;
  const run = async () => {
    if (busy || isFrozen() || document.body.dataset.arquivo === '0000') return;
    busy = true;
    for (const n of names) { if (isFrozen() || document.body.dataset.arquivo === '0000') break; you.dataset.alias = n; await wait(380); }
    delete you.dataset.alias;
    you.classList.add('trava'); await wait(260); you.classList.remove('trava');
    busy = false;
  };
  onVisible(you, run, 0.8);
  you.addEventListener('pointerenter', run);
  you.setAttribute('aria-label', real);
}

function struckWord(word: HTMLElement): void {
  let n = 0;
  word.addEventListener('click', () => {
    n = Math.min(3, n + 1);
    word.style.setProperty('--r', String([1, 0.66, 0.33, 0][n]));
    if (n < 3) return;
    word.classList.add('livre');
    collect('cidadao');
    setTimeout(() => { word.classList.remove('livre'); word.style.removeProperty('--r'); n = 0; }, 9000);
  });
}

function fileZero(num: HTMLButtonElement, box: HTMLElement, you: HTMLElement): void {
  const real = you.textContent ?? '';
  num.addEventListener('click', () => {
    const open = num.getAttribute('aria-expanded') !== 'true';
    num.setAttribute('aria-expanded', String(open));
    num.textContent = open ? '0000' : '0001';
    delete you.dataset.alias;
    you.textContent = open ? you.dataset.before ?? real : real;
    if (open) document.body.dataset.arquivo = '0000'; else delete document.body.dataset.arquivo;
    box.hidden = !open;
  });
}

function prediction(box: HTMLElement): void {
  const pct = box.querySelector<HTMLElement>('[data-conf]')!, bar = box.querySelector<HTMLElement>('[data-conf-bar]')!;
  const paint = () => {
    const read = readingPercent(scrollY, innerHeight, document.documentElement.scrollHeight), c = Math.max(12, 98 - Math.round(read * 0.94));
    pct.textContent = `${c}%`;
    bar.style.scale = `${c / 100} 1`;
    if (read >= 85) document.documentElement.classList.add('leu-tudo');
  };
  addEventListener('scroll', paint, { passive: true });
}

export function initHome(doc: Document = document): void {
  const q = <T extends HTMLElement>(s: string) => doc.querySelector<T>(s);
  const h1 = q('[data-title-light]'), you = q('[data-names]'), word = q('[data-word]'), num = q<HTMLButtonElement>('[data-file-no]'), zero = q('[data-file-zero]'), pred = q('[data-prediction]');
  if (h1) titleLight(h1);
  if (you) renames(you);
  if (word) struckWord(word);
  if (num && zero && you) fileZero(num, zero, you);
  if (pred) prediction(pred);
}
