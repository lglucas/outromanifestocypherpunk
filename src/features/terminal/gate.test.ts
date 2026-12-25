import { describe, it, expect } from 'vitest';
import { shouldShowTerminal, isCrawlerUA, GATE_COOKIE } from './gate';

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
  it('leitor de assistente de IA e prévia do WhatsApp contam como robô; gente, não', () => {
    for (const ua of ['Mozilla/5.0 (compatible; ChatGPT-User/1.0)', 'Claude-User/1.0', 'Perplexity-User/1.0', 'WhatsApp/2.24.1 A']) expect(isCrawlerUA(ua)).toBe(true);
    expect(isCrawlerUA('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130.0 Safari/537.36')).toBe(false);
  });
  it('expõe o nome do cookie', () => {
    expect(GATE_COOKIE).toBe('livro_entered');
  });
});
