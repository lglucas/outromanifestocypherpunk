import { describe, expect, it, vi } from 'vitest';
import { isFresh, shuffledFaces } from './capture';
import { groupCells, looksLikeWalker, movingCells, updateTracks } from './track';
import { createClipCache } from '../street-cams/clip-cache';

describe('rostos', () => {
  it('nunca repete o mesmo rosto em seguida', () => {
    const s = shuffledFaces(25, 500);
    expect(s).toHaveLength(500);
    expect(s.every((n, i) => n >= 0 && n < 25 && n !== s[i - 1])).toBe(true);
  });
});

describe('isFresh', () => {
  const now = Date.parse('2026-12-25T16:00:00Z');
  it('aceita minutos atrás e recusa câmera parada ou sem data', () => {
    expect(isFresh('2026-12-25T15:52:00Z', now)).toBe(true);
    expect(isFresh('2026-12-25T14:30:00Z', now)).toBe(false);
    expect(isFresh(null, now)).toBe(false);
    expect(isFresh('x', now)).toBe(false);
  });
});

describe('marcação', () => {
  const W = 80, H = 64;
  const withPatch = (x0: number, y0: number, w: number, h: number) => {
    const f = new Uint8Array(W * H);
    for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) f[y * W + x] = 200;
    return f;
  };
  it('cerca só o que mudou', () => {
    expect(groupCells(movingCells(new Uint8Array(W * H), withPatch(16, 8, 8, 24), W, H))).toEqual([{ x: 16, y: 8, w: 8, h: 24 }]);
    expect(groupCells(movingCells(withPatch(16, 8, 8, 24), withPatch(16, 8, 8, 24), W, H))).toEqual([]);
  });
  it('separa gente de ônibus', () => {
    expect(looksLikeWalker({ x: 0, y: 0, w: 16, h: 40 }, 288)).toBe(true);
    expect(looksLikeWalker({ x: 0, y: 0, w: 90, h: 60 }, 288)).toBe(false);
  });
  it('mantém o número de quem anda e esquece quem some', () => {
    let id = 0;
    let t = updateTracks([], [{ x: 10, y: 10, w: 8, h: 24 }], () => ++id);
    t = updateTracks(t, [{ x: 14, y: 10, w: 8, h: 24 }], () => ++id);
    expect(t).toHaveLength(1);
    expect(t[0].id).toBe(1);
    for (let i = 0; i < 9; i++) t = updateTracks(t, [], () => ++id);
    expect(t).toEqual([]);
  });
});

describe('createClipCache', () => {
  const video = () => new Response(new Uint8Array([1, 2, 3]), { headers: { 'content-type': 'video/mp4', 'last-modified': 'Fri, 25 Dec 2026 15:47:11 GMT' } });
  it('muitos visitantes ao mesmo tempo fazem um pedido só', async () => {
    const fetcher = vi.fn(async () => video());
    const get = createClipCache({ fetcher: fetcher as unknown as typeof fetch });
    const all = await Promise.all([get('a'), get('a'), get('a')]);
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(all[0]?.recordedAt).toBe('2026-12-25T15:47:11.000Z');
  });
  it('se a fonte cai, vale o último vídeo; sem nenhum, devolve nulo', async () => {
    let now = 0;
    const fetcher = vi.fn(async () => video()).mockImplementationOnce(async () => video()).mockImplementation(async () => { throw new Error('fora'); });
    const get = createClipCache({ fetcher: fetcher as unknown as typeof fetch, now: () => now });
    expect(await get('a')).not.toBeNull();
    now = 120_000;
    expect(await get('a')).not.toBeNull();
    expect(await get('b')).toBeNull();
  });
  it('recusa o que não é vídeo', async () => {
    const get = createClipCache({ fetcher: (async () => new Response('<html>', { headers: { 'content-type': 'text/html' } })) as unknown as typeof fetch });
    expect(await get('a')).toBeNull();
  });
});
