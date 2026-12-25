// Links da Amazon e virada do lançamento. Sprint D3.
import { describe, expect, it } from 'vitest';
import { AMAZON_URL, isLaunched } from './links';

describe('links da Amazon', () => {
  it('cada idioma aponta para a página da sua edição', () => {
    expect(AMAZON_URL.pt).toBe('https://www.amazon.com.br/dp/B0HV15N64P');
    expect(AMAZON_URL.en).toBe('https://www.amazon.com/dp/B0HTKV9WHV');
  });
  it('é pré-venda até a meia-noite de Brasília de 31/12/2026', () => {
    expect(isLaunched(Date.parse('2026-12-31T02:59:59Z'))).toBe(false);
    expect(isLaunched(Date.parse('2026-12-31T03:00:00Z'))).toBe(true);
  });
});
