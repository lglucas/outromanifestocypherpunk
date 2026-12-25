import { beforeEach, describe, expect, it, vi } from 'vitest';

const open = vi.fn();
vi.mock('maxmind', () => ({ default: { open } }));
const reader = { get: () => ({ city: { names: { pt: 'Porto Alegre' } } }) };

describe('geoLookup', () => {
  beforeEach(() => { vi.resetModules(); open.mockReset(); });

  // O banco de cidades tem ~125 MB: uma carga por visita simultânea derrubava o container (OOM, 2026-12-25).
  it('visitas simultâneas dividem uma só carga de cada banco', async () => {
    open.mockImplementation(() => new Promise((r) => setTimeout(() => r(reader), 5)));
    const { geoLookup } = await import('./geo-lookup');
    const all = await Promise.all(Array.from({ length: 10 }, () => geoLookup('8.8.8.8')));
    expect(open).toHaveBeenCalledTimes(2);
    expect(all.every((g) => g.city === 'PORTO ALEGRE')).toBe(true);
  });

  it('carga que falha devolve vazio e é tentada de novo na visita seguinte', async () => {
    open.mockRejectedValueOnce(new Error('sem banco')).mockResolvedValue(reader);
    const { geoLookup } = await import('./geo-lookup');
    expect((await geoLookup('8.8.8.8')).city).toBeNull();
    expect((await geoLookup('8.8.8.8')).city).toBe('PORTO ALEGRE');
  });
});
