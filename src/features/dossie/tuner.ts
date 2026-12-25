// Rádio das interceptações: a onda procura sinal, e o dial esconde uma frequência a mais.
import { isFrozen } from '../motion/freeze';
import { onVisible } from '../motion/stage';
import { collect } from '../relics/store';

const TARGET = 1.993;
export type Signal = 'weak' | 'near' | 'locked';
export function nearSignal(freq: number): Signal {
  const d = Math.abs(freq - TARGET);
  return d < 0.012 ? 'locked' : d < 0.05 ? 'near' : 'weak';
}

function wave(cv: HTMLCanvasElement, noise: number, t: number): void {
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  const { width: w, height: h } = cv;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = noise < 0.05 ? '#3dff8a' : '#e0731f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 3) {
    const clean = Math.sin(x / 11 + t / 170) * h * 0.3, dirt = (Math.sin(x * 1.7 + t / 23) + Math.sin(x * 0.61 - t / 31)) * h * 0.24;
    ctx.lineTo(x, h / 2 + clean * (1 - noise) + dirt * noise);
  }
  ctx.stroke();
}

export function initTuner(card: HTMLElement): void {
  const cv = card.querySelector<HTMLCanvasElement>('[data-wave]')!, btn = card.querySelector<HTMLButtonElement>('[data-tune]')!;
  const panel = card.querySelector<HTMLElement>('[data-dial]')!, range = panel.querySelector<HTMLInputElement>('input')!, say = panel.querySelector<HTMLElement>('[data-dial-say]')!;
  const words = JSON.parse(panel.dataset.words ?? '{}') as Record<Signal, string>;
  const label = btn.querySelector<HTMLElement>('[data-freq]')!;
  let noise = 0.85, goal = 0.85, visible = false, raf = 0, hold = 0;
  const run = (t: number) => {
    raf = 0;
    noise += (goal - noise) * 0.08;
    wave(cv, noise, isFrozen() ? 0 : t);
    if (visible && !isFrozen() && !document.hidden) raf = requestAnimationFrame(run);
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(run); };
  new IntersectionObserver((e) => { visible = e.at(-1)!.isIntersecting; if (visible) wake(); }).observe(cv);
  document.addEventListener('livro:freeze', wake);
  document.addEventListener('visibilitychange', wake);

  // Trecho revelado = sinal limpo.
  const block = card.querySelector<HTMLElement>('.redact-block')!;
  const sync = () => { goal = block.classList.contains('revealed') ? 0 : 0.85; wake(); };
  new MutationObserver(() => { if (panel.hidden) sync(); }).observe(block, { attributes: true, attributeFilter: ['class'] });
  onVisible(card, sync);

  const tune = () => {
    clearTimeout(hold);
    let f = Number(range.value);
    const s = nearSignal(f);
    if (s === 'locked') f = TARGET;
    const shown = f.toFixed(3);
    label.textContent = shown;
    say.textContent = words[s];
    range.setAttribute('aria-valuetext', `${shown} MHz, ${words[s]}`);
    goal = s === 'locked' ? 0 : s === 'near' ? 0.4 : 0.9;
    if (isFrozen()) noise = goal;
    wake();
    if (s === 'locked') hold = window.setTimeout(() => { range.value = String(TARGET); collect('sinal'); }, 900);
  };
  btn.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    btn.setAttribute('aria-expanded', String(!panel.hidden));
    if (panel.hidden) { label.textContent = btn.dataset.home ?? ''; clearTimeout(hold); sync(); } else { range.focus(); }
  });
  range.addEventListener('input', tune);
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') { btn.click(); btn.focus(); } });
}
