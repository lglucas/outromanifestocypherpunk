// Palco: espera o terminal sair da frente e avisa quando um elemento entra na tela. Onda 2.
import { isFrozen } from './freeze';

/** Resolve quando o dossiê está visível (sem o terminal por cima). */
export function stageClear(doc: Document = document): Promise<void> {
  const html = doc.documentElement;
  if (!html.classList.contains('term-open')) return Promise.resolve();
  return new Promise((resolve) => {
    const mo = new MutationObserver(() => {
      if (html.classList.contains('term-open')) return;
      mo.disconnect();
      resolve();
    });
    mo.observe(html, { attributes: true, attributeFilter: ['class'] });
  });
}

export function onVisible(el: Element, run: () => void, threshold = 0.35): void {
  if (typeof IntersectionObserver === 'undefined') { run(); return; }
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    run();
  }, { threshold });
  io.observe(el);
}

/** Entrada única de cada [data-fx]. O texto já está na página: sem script ou congelado, nada some. */
export async function initEntrances(doc: Document = document): Promise<void> {
  if (isFrozen(doc)) return;
  const els = Array.from(doc.querySelectorAll<HTMLElement>('[data-fx], .folha-tag, .annexB .field'));
  els.forEach((el) => el.classList.add('fx-wait'));
  const show = (el: HTMLElement) => { el.classList.remove('fx-wait'); el.classList.add('fx-go'); };
  doc.addEventListener('livro:freeze', () => els.forEach(show), { once: true });
  await stageClear(doc);
  els.forEach((el) => onVisible(el, () => show(el)));
}
