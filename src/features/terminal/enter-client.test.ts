import { describe, it, expect, vi, afterEach } from 'vitest';
import { postEnter, isRefusal, EMPTY_VISITOR } from './enter-client';

const body = { lang: 'pt', name: 'Ana', email: 'a@b.com' } as const;
const stub = (impl: () => Promise<unknown>) => vi.stubGlobal('fetch', vi.fn(impl));

describe('postEnter', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('repassa a confirmação do servidor', async () => {
    const visitor = { ...EMPTY_VISITOR, ip: '1.2.3.4' };
    stub(async () => ({ ok: true, json: async () => ({ ok: true, registered: true, visitor }) }));
    expect(await postEnter(body)).toEqual({ registered: true, visitor });
  });
  it('lista fora do ar: não finge que cadastrou, mas mantém os dados do visitante', async () => {
    const visitor = { ...EMPTY_VISITOR, ip: '1.2.3.4' };
    stub(async () => ({ ok: true, json: async () => ({ ok: true, registered: false, visitor }) }));
    expect(await postEnter(body)).toEqual({ registered: false, visitor });
  });
  it('rede caída e erro HTTP viram registered:false sem lançar', async () => {
    stub(async () => { throw new Error('offline'); });
    expect(await postEnter(body)).toEqual({ registered: false, visitor: EMPTY_VISITOR });
    stub(async () => ({ ok: false, status: 500 }));
    expect((await postEnter(body)).registered).toBe(false);
  });
});

describe('isRefusal', () => {
  it('aceita a recusa em PT e EN', () => {
    for (const s of ['não', 'NAO', 'n', ' no ', 'pular', 'skip.']) expect(isRefusal(s)).toBe(true);
  });
  it('não confunde com e-mail', () => {
    for (const s of ['nao@x.com', 'noel', 'a@b.com', '']) expect(isRefusal(s)).toBe(false);
  });
});
