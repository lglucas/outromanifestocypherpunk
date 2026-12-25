// Liga a câmera 3D à página: segue o cursor (ou o último toque), ronda quando ninguém se mexe, desliga ao congelar.
import { aim, drawCamera, type Pose } from './camera3d';
import { isFrozen } from './freeze';

const IDLE_AFTER = 4500;
const RESTING: Pose = { yaw: -0.5, pitch: 0.66, iris: 0.35, led: 0 };

export function initCamera(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const pose: Pose = { yaw: -0.55, pitch: 0.3, iris: 1, led: 1 };
  let point: { x: number; y: number } | null = null;
  let movedAt = -Infinity, averted = false, blinkAt = -Infinity, visible = true, raf = 0;

  const paint = () => {
    const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
    if (!w || !h) return;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    drawCamera(ctx, w, h, pose);
  };
  const step = (now: number) => {
    raf = 0;
    if (isFrozen()) { Object.assign(pose, RESTING); paint(); return; }
    const r = canvas.getBoundingClientRect();
    let goal = { yaw: Math.sin(now / 2600) * 0.75 - 0.25, pitch: 0.34 + Math.sin(now / 4100) * 0.12 };
    if (averted) goal = { yaw: 1.05, pitch: -0.35 };
    else if (point && now - movedAt < IDLE_AFTER) goal = aim(point.x - (r.left + r.width * 0.46), point.y - (r.top + r.height * 0.6));
    const ease = averted || (point && now - movedAt < IDLE_AFTER) ? 0.14 : 0.03;
    pose.yaw += (goal.yaw - pose.yaw) * ease;
    pose.pitch += (goal.pitch - pose.pitch) * ease;
    const iris = now - blinkAt < 380 ? 0.05 : averted ? 0.2 : 1;
    pose.iris += (iris - pose.iris) * 0.3;
    pose.led = averted ? 0 : 0.55 + Math.sin(now / 420) * 0.35;
    paint();
    wake();
  };
  const wake = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(step); };

  addEventListener('pointermove', (e) => { point = { x: e.clientX, y: e.clientY }; movedAt = performance.now(); }, { passive: true });
  addEventListener('pointerdown', (e) => { point = { x: e.clientX, y: e.clientY }; movedAt = blinkAt = performance.now(); }, { passive: true });
  document.addEventListener('livro:desviar', (e) => { averted = (e as CustomEvent<boolean>).detail; });
  document.addEventListener('livro:freeze', wake);
  document.addEventListener('visibilitychange', wake);
  addEventListener('resize', wake);
  if (typeof IntersectionObserver !== 'undefined') {
    new IntersectionObserver((en) => { visible = en.at(-1)!.isIntersecting; wake(); }).observe(canvas);
  }
  wake();
}
