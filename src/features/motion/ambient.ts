// Vida comum às páginas: luz que segue o cursor nas fichas, mira que persegue e linhas de seção que se traçam.
import { isFrozen } from './freeze';

export function initAmbient(doc: Document = document): void {
  const cross = doc.querySelector<HTMLElement>('.m-cross');
  let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
  const chase = () => {
    raf = 0;
    if (!cross || isFrozen()) return;
    cx += (x - cx) * 0.045; cy += (y - cy) * 0.045;
    cross.style.transform = `translate(${cx}px, ${cy}px) rotate(${(cx + cy) / 9}deg)`;
    if (Math.abs(x - cx) + Math.abs(y - cy) > 1) raf = requestAnimationFrame(chase);
  };
  addEventListener('pointermove', (e) => {
    if (isFrozen()) return;
    const lit = (e.target as Element | null)?.closest?.<HTMLElement>('[data-lit], .field, .score, .liberation');
    if (lit) { const r = lit.getBoundingClientRect(); lit.style.setProperty('--mx', `${e.clientX - r.left}px`); lit.style.setProperty('--my', `${e.clientY - r.top}px`); }
    if (!cross || e.pointerType !== 'mouse' || innerWidth <= 900) return;
    const r = cross.getBoundingClientRect();
    if (!raf && !cross.dataset.home) cross.dataset.home = `${r.left + r.width / 2},${r.top + r.height / 2}`;
    const [hx, hy] = (cross.dataset.home ?? '0,0').split(',').map(Number);
    x = e.clientX - hx; y = e.clientY - hy;
    if (!raf) raf = requestAnimationFrame(chase);
  }, { passive: true });
  addEventListener('resize', () => { if (cross) { delete cross.dataset.home; cross.style.transform = ''; x = y = cx = cy = 0; } });
}
