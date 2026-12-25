import { describe, it, expect } from 'vitest';
import { codeMatches, createLimiter, filesFor, makeTicket, normalizeCode, openedBy, readTicket } from './vault';

describe('cofre', () => {
  it('aceita a senha com acento, maiúscula, espaço, apóstrofo ou tudo junto', () => {
    expect(normalizeCode('  Lanterna BRASÃO 42 ')).toBe('lanternabrasao42');
    expect(codeMatches('Lanterna Brasão 42', 'lanterna-brasao-42')).toBe(true);
    expect(codeMatches("lanterna'brasao42", 'lanterna-brasao-42')).toBe(true);
    expect(codeMatches('lanterna-brasao-43', 'lanterna-brasao-42')).toBe(false);
  });
  it('sem senha configurada, ou curta demais, nada abre', () => {
    for (const s of [undefined, '', 'abc']) for (const g of ['', 'abc', null, 7]) expect(codeMatches(g, s)).toBe(false);
  });
  it('cada idioma tem a sua senha, e uma que falte não abre nada', () => {
    const both = { pt: 'porta-de-casa', en: 'front-door-key' };
    expect(openedBy('Porta de casa', both)).toBe('pt');
    expect(openedBy('front door key', both)).toBe('en');
    expect(openedBy('outra coisa', both)).toBeNull();
    for (const g of ['', undefined, 'front door key']) expect(openedBy(g, { pt: 'porta-de-casa', en: undefined })).toBeNull();
  });
  it('oferece PDF e EPUB, com o idioma da senha primeiro', () => {
    expect(filesFor('pt')).toEqual(['pt-pdf', 'pt-epub', 'en-pdf', 'en-epub']);
    expect(filesFor('en')).toEqual(['en-pdf', 'en-epub', 'pt-pdf', 'pt-epub']);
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
    const key = Buffer.from('k'.repeat(32)), t = makeTicket('pt-pdf', 1000, key);
    expect(readTicket(t, key, 999)).toBe('pt-pdf');
    expect(readTicket(t, key, 1000)).toBeNull();
    expect(readTicket(t.replace('pt-pdf', 'en-pdf'), key, 999)).toBeNull();
    expect(readTicket(t, Buffer.from('x'.repeat(32)), 999)).toBeNull();
    for (const bad of [null, '', 'pt', '../x.9999.a', `${t}.y`, 'toString.9999.a']) expect(readTicket(bad, key, 999)).toBeNull();
  });
});
