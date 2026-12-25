// Página do livro: corrente de provas que denuncia adulteração e a quarta página, fora do inventário.
import { isFrozen } from './freeze';
import { collect } from '../relics/store';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function initEvidence(list: HTMLElement): void {
  const rows = Array.from(list.querySelectorAll<HTMLElement>('.evrow'));
  const broken = list.dataset.broken ?? '';
  let busy = false;
  rows.forEach((row, i) => row.querySelector('button')!.addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    for (const r of rows.slice(i)) {
      r.classList.add('solta');
      const h = r.querySelector<HTMLElement>('[data-hash]')!;
      h.textContent = r === row ? h.dataset.bad ?? '' : broken;
      if (!isFrozen()) await wait(80);
    }
    if (row.hasAttribute('data-key')) collect('corrente');
    await wait(2600);
    rows.forEach((r) => { r.classList.remove('solta'); const h = r.querySelector<HTMLElement>('[data-hash]')!; h.textContent = h.dataset.hash ?? ''; });
    busy = false;
  }));
}

/** Abrir III, II, I (nessa ordem, sem outra no meio) solta a página IV. */
export function initFourthPage(sample: HTMLElement): void {
  const secret = sample.querySelector<HTMLElement>('[data-secret-fold]');
  let trail = '';
  sample.querySelectorAll<HTMLElement>('[data-notch]').forEach((f) => f.querySelector('[data-fold]')!.addEventListener('click', () => {
    if (!f.classList.contains('open')) return;
    trail = `${trail}${f.dataset.notch} `.slice(-9);
    if (!secret?.hidden || !trail.endsWith('III II I ')) return;
    secret.hidden = false;
    secret.classList.add('surge', 'open', 'rompido');
    secret.querySelector('[data-fold]')!.setAttribute('aria-expanded', 'true');
    secret.scrollIntoView({ block: 'nearest', behavior: isFrozen() ? 'auto' : 'smooth' });
  }));
}
