// Câmera de vigilância em 3D, desenhada em canvas sem biblioteca: sólidos de revolução, luz e perspectiva.
// Eixo z = para onde a lente aponta. Tudo aqui é cálculo; quem liga ao mouse é camera.ts.
export type Vec = [number, number, number];
export interface Pose { yaw: number; pitch: number; iris: number; led: number }
interface Face { pts: Vec[]; normal: Vec; color: Vec; gloss: number; twoSided?: boolean }

const TAU = Math.PI * 2;
const BODY: Vec = [104, 128, 146];
const DARK: Vec = [30, 36, 42];
const HOOD: Vec = [150, 172, 188];
const STEEL: Vec = [74, 88, 100];

/** Ângulos para a câmera olhar um ponto da tela, com limite de giro. `reach` = distância fingida até a tela. */
export function aim(dx: number, dy: number, reach = 380): { yaw: number; pitch: number } {
  const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));
  return { yaw: clamp(Math.atan2(dx, reach), 1.05), pitch: clamp(Math.atan2(dy, reach), 0.72) };
}

export function rotate([x, y, z]: Vec, yaw: number, pitch: number): Vec {
  const cp = Math.cos(pitch), sp = Math.sin(pitch), cy = Math.cos(yaw), sy = Math.sin(yaw);
  const y1 = y * cp + z * sp, z1 = z * cp - y * sp; // y para baixo: pitch positivo olha para baixo
  return [x * cy + z1 * sy, y1, z1 * cy - x * sy];
}

/** Superfície entre dois anéis (z0,r0)→(z1,r1), do ângulo a0 ao a1. */
function band(z0: number, r0: number, z1: number, r1: number, color: Vec, gloss: number, n = 28, a0 = 0, a1 = TAU, twoSided = false): Face[] {
  const nz = r0 - r1, nr = z1 - z0, len = Math.hypot(nz, nr) || 1;
  return Array.from({ length: n }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n, b = a0 + ((a1 - a0) * (i + 1)) / n, m = (a + b) / 2;
    const p = (r: number, z: number, t: number): Vec => [Math.cos(t) * r, Math.sin(t) * r, z];
    return { pts: [p(r0, z0, a), p(r1, z1, a), p(r1, z1, b), p(r0, z0, b)],
      normal: [(Math.cos(m) * nr) / len, (Math.sin(m) * nr) / len, nz / len], color, gloss, twoSided };
  });
}

const HOOD_FROM = Math.PI * 1.02, HOOD_TO = Math.PI * 1.98; // metade de cima (y negativo)
const HEAD: Face[] = [
  ...band(-1.42, 0, -1.42, 0.4, DARK, 0.1),
  ...band(-1.42, 0.4, -1.26, 0.56, STEEL, 0.4),
  ...[0, 1, 2, 3].flatMap((i) => band(-1.26 + i * 0.5, 0.56, -0.76 + i * 0.5, 0.56, BODY, 0.55)),
  ...band(-0.62, 0.585, -0.5, 0.585, DARK, 0.2),
  ...band(0.74, 0.56, 0.82, 0.62, STEEL, 0.6),
  ...band(0.82, 0.62, 1.0, 0.62, DARK, 0.5),
  ...band(1.0, 0.62, 1.03, 0.55, STEEL, 0.9),
  ...band(1.03, 0.55, 0.9, 0.36, DARK, 0.3),
  ...[0, 1, 2, 3, 4].flatMap((i) => band(-1.15 + i * 0.52, 0.72, -0.63 + i * 0.52, 0.72, HOOD, 0.7, 18, HOOD_FROM, HOOD_TO, true)),
];

const LIGHT: Vec = [-0.42, -0.72, 0.55];
const EMBER: Vec = [0.75, 0.55, 0.1];
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** Cor de uma face virada para `n`: luz fria de cima e um resto de brasa por baixo. */
export function shade(color: Vec, n: Vec, gloss: number): string {
  const key = Math.max(0, dot(n, LIGHT)), rim = Math.max(0, dot(n, EMBER));
  const spec = Math.pow(Math.max(0, dot(n, [-0.24, -0.42, 0.875])), 18) * gloss * 120;
  const ch = (i: number, ember: number) => Math.min(255, Math.round(color[i] * (0.2 + key * 0.95) + rim * ember + spec));
  return `rgb(${ch(0, 70)},${ch(1, 32)},${ch(2, 12)})`;
}

export function drawCamera(ctx: CanvasRenderingContext2D, w: number, h: number, pose: Pose): void {
  const scale = Math.min(w / 3.5, h / 2.75), cx = w * 0.46, cy = h * 0.6, eye = 6.5;
  const project = ([x, y, z]: Vec): [number, number] => { const k = (eye / (eye - z)) * scale; return [cx + x * k, cy + y * k]; };
  const turn = (v: Vec) => rotate(v, pose.yaw, pose.pitch);
  const path = (pts: [number, number][]) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); };
  ctx.clearRect(0, 0, w, h);
  ctx.lineJoin = 'round';

  // suporte preso à parede da direita: placa, braço e junta (não giram)
  const joint: [number, number] = [cx, cy - scale * 0.98];
  const metal = ctx.createLinearGradient(0, joint[1] - scale * 0.2, 0, joint[1] + scale * 0.2);
  metal.addColorStop(0, '#8ea6b6'); metal.addColorStop(0.45, '#4c5f6d'); metal.addColorStop(1, '#1b2329');
  ctx.fillStyle = metal;
  ctx.fillRect(joint[0], joint[1] - scale * 0.13, w - joint[0] - scale * 0.2, scale * 0.26);
  ctx.fillStyle = '#2a343c'; ctx.fillRect(w - scale * 0.24, joint[1] - scale * 0.44, scale * 0.2, scale * 0.88);
  ctx.fillStyle = '#7f98a8'; ctx.fillRect(w - scale * 0.27, joint[1] - scale * 0.44, scale * 0.05, scale * 0.88);
  ctx.fillStyle = metal; ctx.fillRect(joint[0] - scale * 0.13, joint[1], scale * 0.26, scale * 0.42);
  ctx.beginPath(); ctx.arc(joint[0], joint[1], scale * 0.2, 0, TAU); ctx.fill();

  const faces = HEAD.map((f) => ({ f, pts: f.pts.map(turn), n: turn(f.normal) }))
    .map((x) => ({ ...x, depth: x.pts.reduce((s, p) => s + p[2], 0) / x.pts.length }))
    .sort((a, b) => a.depth - b.depth);
  const lens = turn([0, 0, 0.9]), facing = turn([0, 0, 1])[2];
  for (const { f, pts, n } of faces) {
    const c = pts[0], seen = dot(n, [-c[0], -c[1], eye - c[2]]) > 0;
    if (!seen && !f.twoSided) continue;
    const back: Vec = [-n[0], -n[1], -n[2]];
    ctx.fillStyle = ctx.strokeStyle = seen ? shade(f.color, n, f.gloss) : shade([44, 52, 60], back, 0.1);
    ctx.lineWidth = 1.6;
    path(pts.map(project)); ctx.fill(); ctx.stroke();
  }
  if (facing < 0.12) return;

  // luzes infravermelhas em volta da lente
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU, [x, y] = project(turn([Math.cos(a) * 0.46, Math.sin(a) * 0.46, 0.98]));
    ctx.fillStyle = `rgba(255,70,60,${0.18 + pose.led * 0.7})`;
    ctx.beginPath(); ctx.arc(x, y, scale * 0.032, 0, TAU); ctx.fill();
  }
  // vidro: discos no plano da lente, íris que abre e fecha, reflexos parados no mundo
  const disc = (r: number, z: number, fill: string | CanvasGradient) => {
    path(Array.from({ length: 36 }, (_, i) => project(turn([Math.cos((i / 36) * TAU) * r, Math.sin((i / 36) * TAU) * r, z]))));
    ctx.fillStyle = fill; ctx.fill();
  };
  const [lx, ly] = project(lens), R = scale * 0.4;
  const glass = ctx.createRadialGradient(lx - R * 0.3, ly - R * 0.35, R * 0.05, lx, ly, R);
  glass.addColorStop(0, '#5f93b4'); glass.addColorStop(0.45, '#1f3b50'); glass.addColorStop(1, '#05080b');
  disc(0.37, 0.9, '#05070a'); disc(0.33, 0.92, glass);
  disc(0.21 * pose.iris + 0.02, 0.93, '#020304');
  if (pose.led > 0) { const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, R * 0.5); g.addColorStop(0, `rgba(255,60,50,${0.85 * pose.led})`); g.addColorStop(1, 'rgba(255,40,30,0)'); disc(0.17, 0.94, g); }
  ctx.fillStyle = 'rgba(235,246,255,.85)'; ctx.beginPath(); ctx.ellipse(lx - R * 0.3, ly - R * 0.34, R * 0.14, R * 0.09, -0.6, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,170,110,.35)'; ctx.beginPath(); ctx.arc(lx + R * 0.28, ly + R * 0.3, R * 0.07, 0, TAU); ctx.fill();
}
