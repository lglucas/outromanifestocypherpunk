// "Congelar vigilância": para todo o movimento do site. A escolha fica só no navegador do leitor. Onda 2.
export const FREEZE_KEY = 'livro_frozen';

/** A escolha da pessoa vence; sem escolha, vale a preferência do sistema por menos movimento. */
export function decideFrozen(stored: string | null, prefersReduced: boolean): boolean {
  if (stored === '1') return true;
  if (stored === '0') return false;
  return prefersReduced;
}

export function isFrozen(doc: Document = document): boolean {
  return doc.documentElement.classList.contains('frozen');
}

export function initFreeze(doc: Document = document): void {
  const btn = doc.querySelector<HTMLButtonElement>('[data-freeze]');
  if (!btn) return;
  const label = btn.querySelector<HTMLElement>('[data-freeze-label]');
  const paint = () => {
    const on = isFrozen(doc);
    btn.classList.toggle('on', on);
    const text = (on ? btn.dataset.resume : btn.dataset.stop) ?? '';
    btn.setAttribute('aria-label', text);
    if (label) label.textContent = text;
  };
  btn.addEventListener('click', () => {
    const on = !isFrozen(doc);
    doc.documentElement.classList.toggle('frozen', on);
    doc.documentElement.classList.toggle('motion', !on);
    try { localStorage.setItem(FREEZE_KEY, on ? '1' : '0'); } catch { /* modo restrito: vale só nesta página */ }
    doc.dispatchEvent(new CustomEvent('livro:freeze', { detail: on }));
    paint();
  });
  paint();
  btn.hidden = false;
}
