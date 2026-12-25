// "Captura automática": rostos que não existem giram por 3 s, a busca falha, e o quadro passa por câmeras de rua.
// Os rostos são desenhados por IA. A marcação segue movimento e some com a página: nada é reconhecido nem enviado.
import { isFrozen } from './freeze';
import { onVisible, stageClear } from './stage';
import { groupCells, looksLikeWalker, movingCells, updateTracks, type Track } from './track';

export interface CaptureCam { id: string; place: string; credit: string; tz: string }
export interface CaptureText { matching: string; none: string; noneNote: string; searching: string; local: string }

const FACE_MS = 60;
const FACES_FOR = 3000;
const NONE_FOR = 2600;
const CAM_FOR = 5000;
const STALE_MS = 60 * 60_000;
const REFRESH_MS = 5 * 60_000;
const W = 352, H = 288;
const GREEN = '#3dff8a';

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Ordem embaralhada sem repetir o mesmo rosto em seguida, mesmo na virada das voltas. */
export function shuffledFaces(total: number, count: number, rnd: () => number = Math.random): number[] {
  const out: number[] = [];
  while (out.length < count) {
    const bag = Array.from({ length: total }, (_, i) => i);
    for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; }
    if (total > 1 && bag[0] === out[out.length - 1]) bag.push(bag.shift() as number);
    out.push(...bag);
  }
  return out.slice(0, count);
}

/** Câmera parada há mais de uma hora não entra: o quadro não finge que é de agora. */
export function isFresh(recordedAt: string | null, now: number): boolean {
  if (!recordedAt) return false;
  const age = now - Date.parse(recordedAt);
  return age > -5 * 60_000 && age < STALE_MS;
}

export async function initCapture(root: HTMLElement): Promise<void> {
  const q = <T extends Element>(s: string) => root.querySelector<T>(s) as T;
  const faces = q<HTMLElement>('[data-cap-faces]'), video = q<HTMLVideoElement>('[data-cap-video]');
  const canvas = q<HTMLCanvasElement>('[data-cap-marks]'), msg = q<HTMLElement>('[data-cap-msg]');
  const label = q<HTMLElement>('[data-cap-label]'), credit = root.parentElement?.querySelector<HTMLElement>('[data-cap-credit]');
  const cams = JSON.parse(root.dataset.cams ?? '[]') as CaptureCam[];
  const text = JSON.parse(root.dataset.text ?? '{}') as CaptureText;
  const sheets = (root.dataset.sheets ?? '').split(',').filter(Boolean);
  const ctx = canvas.getContext('2d');
  const probe = Object.assign(document.createElement('canvas'), { width: W, height: H }).getContext('2d', { willReadFrequently: true });
  if (!ctx || !probe) return;

  let seen = false;
  new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; }, { threshold: 0.2 }).observe(root);
  const phase = (name: string) => { root.dataset.phase = name; };
  const rest = () => { phase('idle'); video.pause(); ctx.clearRect(0, 0, W, H); label.textContent = ''; if (credit) credit.textContent = ''; msg.textContent = ''; };
  const active = () => seen && !document.hidden && !isFrozen();
  const untilActive = async () => { while (!active()) { video.pause(); await wait(300); } };
  document.addEventListener('livro:freeze', () => { if (isFrozen()) rest(); });

  async function spinFaces(): Promise<void> {
    const ready = await Promise.all(sheets.map(async (src) => { const i = new Image(); i.src = src; try { await i.decode(); return src; } catch { return ''; } }));
    const ok = ready.filter(Boolean);
    if (!ok.length || isFrozen()) return;
    phase('faces');
    msg.textContent = text.matching;
    for (const n of shuffledFaces(ok.length * 25, Math.round(FACES_FOR / FACE_MS))) {
      if (isFrozen()) return;
      const cell = n % 25;
      faces.style.backgroundImage = `url(${ok[Math.floor(n / 25)]})`;
      faces.style.backgroundPosition = `${(cell % 5) * 25}% ${Math.floor(cell / 5) * 25}%`;
      await wait(FACE_MS);
    }
    phase('none');
    msg.textContent = text.none;
    label.textContent = text.noneNote;
    await wait(NONE_FOR);
  }

  const clips = new Map<string, { url: string; at: string; got: number }>();
  async function clip(id: string) {
    const have = clips.get(id);
    if (have && Date.now() - have.got < REFRESH_MS) return have;
    try {
      const res = await fetch(`/api/rua?c=${id}`);
      const at = res.headers.get('x-recorded-at');
      if (!res.ok || !isFresh(at, Date.now())) throw new Error('sem vídeo recente');
      const next = { url: URL.createObjectURL(await res.blob()), at: at as string, got: Date.now() };
      if (have) URL.revokeObjectURL(have.url);
      clips.set(id, next);
      return next;
    } catch {
      return null;
    }
  }

  let serial = 0;
  function mark(tracks: Track[]): void {
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = GREEN; ctx.fillStyle = GREEN; ctx.lineWidth = 1.25; ctx.font = '7px "IBM Plex Mono", monospace';
    for (const t of tracks) {
      if (t.age < 2) continue;
      const w = Math.max(14, Math.min(24, t.w)), x = t.x + t.w / 2 - w / 2, y = t.y - 3, h = w * 1.25;
      ctx.setLineDash([3, 2]);
      ctx.strokeRect(x, y, w, h);
      ctx.setLineDash([]);
      ctx.fillRect(x + w / 2 - 1, y + h / 2 - 1, 2, 2);
      if (t.id % 3 === 0) ctx.fillText(`#${String(t.id).padStart(4, '0')}`, x, y - 2);
    }
  }

  async function watch(cam: CaptureCam): Promise<boolean> {
    const c = await clip(cam.id);
    if (!c || !active()) return Boolean(c);
    phase('cut');
    if (video.dataset.url !== c.url) { video.src = c.url; video.dataset.url = c.url; }
    try { await video.play(); } catch { return false; }
    msg.textContent = text.searching;
    const time = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: cam.tz }).format(new Date(c.at));
    label.textContent = `${cam.place} · ${time} ${text.local}`;
    if (credit) credit.textContent = cam.credit;
    phase('street');
    const past: Uint8Array[] = [];
    let tracks: Track[] = [];
    const end = performance.now() + CAM_FOR;
    while (performance.now() < end && active()) {
      probe!.drawImage(video, 0, 0, W, H);
      const px = probe!.getImageData(0, 0, W, H).data, cur = new Uint8Array(W * H);
      for (let i = 0; i < cur.length; i++) cur[i] = (px[i * 4] * 77 + px[i * 4 + 1] * 150 + px[i * 4 + 2] * 29) >> 8;
      // Compara com ~0,3 s atrás: quem anda ao longe quase não se mexe de um quadro para o outro.
      if (past.length) {
        const boxes = groupCells(movingCells(past[0], cur, W, H)).filter((b) => looksLikeWalker(b, H));
        tracks = updateTracks(tracks, boxes, () => ++serial);
        mark(tracks);
      }
      past.push(cur);
      if (past.length > 3) past.shift();
      await wait(110);
    }
    ctx!.clearRect(0, 0, W, H);
    return true;
  }

  rest();
  await stageClear();
  await new Promise<void>((r) => onVisible(root, r));
  await untilActive();
  await spinFaces();
  const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (saver) { rest(); return; }
  for (let i = 0, misses = 0; misses < cams.length; i++) {
    await untilActive();
    if (await watch(cams[i % cams.length])) misses = 0; else misses++;
  }
  rest();
}
