import { describe, it, expect } from 'vitest';
import { codeMatches, createLimiter, makeTicket, normalizeCode, readTicket } from './vault';

describe('cofre', () => {
  it('aceita a senha com acento, maiúscula ou espaço no lugar do hífen', () => {
    expect(normalizeCode('  Lanterna BRASÃO 42 ')).toBe('lanterna-brasao-42');
    expect(codeMatches('Lanterna Brasão 42', 'lanterna-brasao-42')).toBe(true);
    expect(codeMatches('lanterna-brasao-43', 'lanterna-brasao-42')).toBe(false);
  });
  it('sem senha configurada, ou curta demais, nada abre', () => {
    for (const s of [undefined, '', 'abc']) for (const g of ['', 'abc', null, 7]) expect(codeMatches(g, s)).toBe(false);
  });
  it('bloqueia depois de seis erros, só aquela origem, e libera com o tempo', () => {
    let t = 0;
    const l = createLimiter({ max: 6, windowMs: 100, now: () => t });
    for (let i = 0; i < 6; i++) { expect(l.blocked('a')).toBe(false); l.miss('a'); }
    expect(l.blocked('a')).toBe(true);
    expect(l.blocked('b')).toBe(false);
    t = 101;
    expect(l.blocked('a')).toBe(false);
  });
  it('bilhete vale até a hora marcada e não aceita troca de arquivo nem de assinatura', () => {
    const key = Buffer.from('k'.repeat(32)), t = makeTicket('pt', 1000, key);
    expect(readTicket(t, key, 999)).toBe('pt');
    expect(readTicket(t, key, 1000)).toBeNull();
    expect(readTicket(t.replace('pt', 'en'), key, 999)).toBeNull();
    expect(readTicket(t, Buffer.from('x'.repeat(32)), 999)).toBeNull();
    for (const bad of [null, '', 'pt', '../x.9999.a', `${t}.y`, 'toString.9999.a']) expect(readTicket(bad, key, 999)).toBeNull();
  });
});
