// A ficha se preenche ao vivo: campos digitados um a um e leitura que progride com a rolagem. Onda 2.
import { isFrozen } from './freeze';
import { onVisible, stageClear } from './stage';

/** Quadros da digitação: no máximo `max`, sempre terminando no texto inteiro. */
export function typingFrames(text: string, max = 22): string[] {
  const chars = Array.from(text);
  const n = Math.min(max, chars.length);
  return Array.from({ length: n }, (_, i) => chars.slice(0, Math.ceil(((i + 1) * chars.length) / n)).join(''));
}

/** Quanto da página já passou pela tela, de 0 a 100. */
export function readingPercent(scrollY: number, viewport: number, height: number): number {
  const room = height - viewport;
  return room <= 0 ? 100 : Math.max(0, Math.min(100, Math.round((scrollY / room) * 100)));
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function type(el: HTMLElement): Promise<void> {
  const full = el.textContent ?? '';
  el.classList.remove('live-wait');
  for (const frame of typingFrames(full)) {
    if (isFrozen()) break;
    el.textContent = frame;
    await wait(16);
  }
  el.textContent = full;
}

export async function initLiveFile(root: HTMLElement): Promise<void> {
  const note = root.querySelector<HTMLElement>('[data-progress]');
  if (note) {
    const base = note.textContent ?? '';
    const paint = () => {
      note.textContent = `${base}: ${readingPercent(scrollY, innerHeight, document.documentElement.scrollHeight)}%`;
    };
    addEventListener('scroll', paint, { passive: true });
    paint();
  }
  if (isFrozen()) return;
  const groups = Array.from(root.querySelectorAll<HTMLElement>('[data-live]'));
  const lines = groups.map((g) => Array.from(g.querySelectorAll<HTMLElement>('[data-type]')));
  lines.flat().forEach((el) => el.classList.add('live-wait'));
  document.addEventListener('livro:freeze', () => lines.flat().forEach((el) => el.classList.remove('live-wait')), { once: true });
  await stageClear();
  groups.forEach((g, i) => onVisible(g, async () => { for (const el of lines[i]) await type(el); }, 0.2));
}
