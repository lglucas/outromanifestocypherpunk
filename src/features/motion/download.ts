// Página da liberação: tranca de ano, carimbo que descola, medidor honesto e o avesso do formulário.
import { collect } from '../relics/store';

export const OPENS = 2028;
export const BORN = 2010;
export type YearNote = 'now' | 'born' | 'near' | 'locked' | 'late';
export function yearNote(y: number): YearNote {
  if (y === OPENS) return 'now';
  if (y === BORN) return 'born';
  if (y === 2009) return 'near';
  return y < OPENS ? 'locked' : 'late';
}

function yearLock(root: HTMLElement): void {
  const say = root.querySelector<HTMLElement>('[data-lock-say]')!, notes = JSON.parse(root.dataset.notes ?? '{}') as Record<YearNote, string>;
  const digits = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-digit]'));
  let hold = 0;
  const turn = (b: HTMLButtonElement, by: number) => {
    const size = Number(b.dataset.size), v = (Number(b.textContent) + by + size) % size;
    b.textContent = String(v);
    b.classList.remove('girou'); void b.offsetWidth; b.classList.add('girou');
    const kind = yearNote(2000 + Number(digits[0].textContent) * 10 + Number(digits[1].textContent));
    say.textContent = notes[kind];
    root.dataset.state = kind;
    clearTimeout(hold);
    if (kind === 'born') hold = window.setTimeout(() => collect('fatia'), 500);
  };
  digits.forEach((b) => {
    b.addEventListener('click', () => turn(b, 1));
    b.addEventListener('keydown', (e) => { const by = { ArrowUp: 1, ArrowDown: -1 }[e.key]; if (by) { e.preventDefault(); turn(b, by); } });
  });
}

function peel(btn: HTMLElement): void {
  btn.addEventListener('click', () => {
    const n = Number(btn.dataset.peel) >= 3 ? 0 : Number(btn.dataset.peel) + 1;
    btn.dataset.peel = String(n);
    if (n === 3) collect('carimbo');
  });
}

export function initDownload(doc: Document = document): void {
  doc.querySelectorAll<HTMLElement>('[data-year-lock]').forEach(yearLock);
  doc.querySelectorAll<HTMLElement>('[data-peel]').forEach(peel);
}
