// Guarda o último vídeo de cada câmera na memória por pouco tempo. Nada vai para o disco.
export interface Clip { body: ArrayBuffer; recordedAt: string | null }
export interface ClipCacheOptions { ttlMs?: number; maxBytes?: number; timeoutMs?: number; now?: () => number; fetcher?: typeof fetch }

export function createClipCache({ ttlMs = 60_000, maxBytes = 3_000_000, timeoutMs = 8_000, now = Date.now, fetcher = fetch }: ClipCacheOptions = {}) {
  const kept = new Map<string, { at: number; clip: Clip }>();
  const running = new Map<string, Promise<Clip | null>>();

  async function load(src: string): Promise<Clip | null> {
    try {
      const res = await fetcher(src, { signal: AbortSignal.timeout(timeoutMs) });
      if (!res.ok || !(res.headers.get('content-type') ?? '').startsWith('video/')) return null;
      const body = await res.arrayBuffer();
      if (body.byteLength === 0 || body.byteLength > maxBytes) return null;
      const seen = Date.parse(res.headers.get('last-modified') ?? '');
      return { body, recordedAt: Number.isNaN(seen) ? null : new Date(seen).toISOString() };
    } catch {
      return null;
    }
  }

  /** Mil visitantes ao mesmo tempo = um pedido à fonte. Se a fonte falhar, vale o último vídeo bom. */
  return async function get(src: string): Promise<Clip | null> {
    const old = kept.get(src);
    if (old && now() - old.at < ttlMs) return old.clip;
    let job = running.get(src);
    if (!job) {
      job = load(src).finally(() => running.delete(src));
      running.set(src, job);
    }
    const clip = await job;
    if (clip) kept.set(src, { at: now(), clip });
    else if (old) kept.set(src, { at: now(), clip: old.clip });
    return clip ?? old?.clip ?? null;
  };
}
