// Medidores que sobem: o valor passa por cada degrau enquanto as casas acendem. Sem script, já nascem cheios.
import { isFrozen } from './freeze';
import { onVisible, stageClear } from './stage';

/** Degrau do texto para `lit` casas acesas de `total`. O último degrau só aparece com tudo aceso. */
export function stepFor(lit: number, total: number, steps: number): number {
  if (total <= 0 || lit >= total) return steps - 1;
  return Math.min(steps - 2, Math.floor((lit / total) * (steps - 1)));
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function initScores(doc: Document = document): Promise<void> {
  if (isFrozen(doc)) return;
  const cards = Array.from(doc.querySelectorAll<HTMLElement>('[data-score]')).map((el) => ({
    el, val: el.querySelector<HTMLElement>('[data-val]')!, steps: JSON.parse(el.dataset.steps ?? '[]') as string[],
    lit: Array.from(el.querySelectorAll<HTMLElement>('.cells i.on')),
  }));
  const full = (c: (typeof cards)[number]) => { c.lit.forEach((i) => { i.classList.add('on'); i.classList.remove('hot'); }); c.val.textContent = c.steps.at(-1) ?? ''; c.el.classList.add('done'); };
  const climb = async (c: (typeof cards)[number]) => {
    for (let n = 1; n <= c.lit.length; n++) {
      if (isFrozen(doc)) break;
      c.lit[n - 2]?.classList.remove('hot');
      c.lit[n - 1].classList.add('on', 'hot');
      c.val.textContent = c.steps[stepFor(n, c.lit.length, c.steps.length)];
      await wait(1500 / c.lit.length);
    }
    full(c);
  };
  cards.forEach((c) => { c.lit.forEach((i) => i.classList.remove('on')); c.val.textContent = c.steps[0]; });
  await stageClear(doc);
  cards.forEach((c, i) => {
    let busy = false;
    const run = async () => { if (busy) return; busy = true; await climb(c); busy = false; };
    onVisible(c.el, () => setTimeout(run, i * 260), 0.5);
    // Passar o mouse de novo refaz a leitura.
    c.el.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || busy || isFrozen(doc) || !c.el.classList.contains('done')) return;
      c.el.classList.remove('done'); c.lit.forEach((x) => x.classList.remove('on')); void run();
    });
  });
}
