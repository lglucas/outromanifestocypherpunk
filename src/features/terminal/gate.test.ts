import { describe, it, expect } from 'vitest';
import { shouldShowTerminal, GATE_COOKIE } from './gate';

describe('shouldShowTerminal', () => {
  it('mostra o terminal na home sem cookie, humano', () => {
    expect(shouldShowTerminal({ path: '/', hasPassed: false, isCrawler: false })).toBe(true);
  });
  it('não mostra se já passou (cookie)', () => {
    expect(shouldShowTerminal({ path: '/', hasPassed: true, isCrawler: false })).toBe(false);
  });
  it('não mostra para crawler (SEO)', () => {
    expect(shouldShowTerminal({ path: '/', hasPassed: false, isCrawler: true })).toBe(false);
  });
  it('mostra também na home EN', () => {
    expect(shouldShowTerminal({ path: '/en', hasPassed: false, isCrawler: false })).toBe(true);
  });
  it('não mostra em links diretos de conteúdo', () => {
    expect(shouldShowTerminal({ path: '/en/book', hasPassed: false, isCrawler: false })).toBe(false);
    expect(shouldShowTerminal({ path: '/livro', hasPassed: false, isCrawler: false })).toBe(false);
  });
  it('?terminal=1 reabre para quem já passou, só na home e só para humanos', () => {
    expect(shouldShowTerminal({ path: '/', hasPassed: true, isCrawler: false, reopen: true })).toBe(true);
    expect(shouldShowTerminal({ path: '/livro', hasPassed: true, isCrawler: false, reopen: true })).toBe(false);
    expect(shouldShowTerminal({ path: '/', hasPassed: true, isCrawler: true, reopen: true })).toBe(false);
  });
  it('expõe o nome do cookie', () => {
    expect(GATE_COOKIE).toBe('livro_entered');
  });
});
