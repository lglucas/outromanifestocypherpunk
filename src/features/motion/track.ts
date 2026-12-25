// Marcação sobre o vídeo: segue o que se mexe entre dois quadros. Não reconhece nem identifica ninguém.
export interface Box { x: number; y: number; w: number; h: number }
export interface Track extends Box { id: number; age: number; missed: number }

export interface Cells { on: Uint8Array; cols: number; rows: number; cell: number }

/** Células (cell×cell) em que mudou pelo menos `share` dos pixels. */
export function movingCells(prev: Uint8Array, cur: Uint8Array, width: number, height: number, cell = 8, diff = 18, share = 0.2): Cells {
  const cols = Math.floor(width / cell), rows = Math.floor(height / cell);
  const on = new Uint8Array(cols * rows);
  for (let cy = 0; cy < rows; cy++) for (let cx = 0; cx < cols; cx++) {
    let hits = 0;
    for (let y = cy * cell; y < (cy + 1) * cell; y++) for (let x = cx * cell; x < (cx + 1) * cell; x++) {
      if (Math.abs(prev[y * width + x] - cur[y * width + x]) > diff) hits++;
    }
    if (hits >= cell * cell * share) on[cy * cols + cx] = 1;
  }
  return { on, cols, rows, cell };
}

/** Junta células vizinhas (coluna e linha) em caixas. */
export function groupCells({ on, cols, rows, cell }: Cells): Box[] {
  const seen = new Uint8Array(on.length);
  const boxes: Box[] = [];
  for (let start = 0; start < on.length; start++) {
    if (!on[start] || seen[start]) continue;
    let x0 = cols, y0 = rows, x1 = 0, y1 = 0;
    const queue = [start];
    seen[start] = 1;
    while (queue.length) {
      const i = queue.pop() as number;
      const x = i % cols, y = (i - x) / cols;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      const near = [x > 0 ? i - 1 : -1, x < cols - 1 ? i + 1 : -1, y > 0 ? i - cols : -1, y < rows - 1 ? i + cols : -1];
      for (const j of near) if (j >= 0 && on[j] && !seen[j]) { seen[j] = 1; queue.push(j); }
    }
    boxes.push({ x: x0 * cell, y: y0 * cell, w: (x1 - x0 + 1) * cell, h: (y1 - y0 + 1) * cell });
  }
  return boxes;
}

/** Tamanho de gente: mais alto que largo e nem perto do tamanho de um carro ou ônibus. */
export function looksLikeWalker(b: Box, height: number): boolean {
  return b.w <= height * 0.14 && b.h <= height * 0.3 && b.h >= b.w * 0.9;
}

/** Liga as caixas novas às antigas pela distância, com suavização, e esquece as que sumiram. */
export function updateTracks(tracks: Track[], boxes: Box[], nextId: () => number, reach = 26, maxMissed = 7, max = 18, apart = 13): Track[] {
  const free = [...boxes];
  const kept: Track[] = [];
  for (const t of tracks) {
    let best = -1, bestD = reach;
    free.forEach((b, i) => {
      const d = Math.hypot(b.x + b.w / 2 - t.x - t.w / 2, b.y - t.y);
      if (d < bestD) { bestD = d; best = i; }
    });
    if (best >= 0) {
      const [b] = free.splice(best, 1);
      const mix = (a: number, z: number) => a + (z - a) * 0.4;
      kept.push({ id: t.id, age: t.age + 1, missed: 0, x: mix(t.x, b.x), y: mix(t.y, b.y), w: mix(t.w, b.w), h: mix(t.h, b.h) });
    } else if (t.missed < maxMissed) kept.push({ ...t, missed: t.missed + 1 });
  }
  const crowded = (b: Box) => kept.some((k) => Math.hypot(b.x + b.w / 2 - k.x - k.w / 2, b.y - k.y) < apart);
  for (const b of free) if (kept.length < max && !crowded(b)) kept.push({ ...b, id: nextId(), age: 0, missed: 0 });
  return kept;
}
