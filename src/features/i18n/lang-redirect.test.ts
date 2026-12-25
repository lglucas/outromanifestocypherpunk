import { describe, it, expect } from 'vitest';
import { decideLang, type LangRequest } from './lang-redirect';

const base: LangRequest = {
  method: 'GET', path: '/', search: '', cookieLang: undefined, acceptLanguage: null, isCrawler: false,
};
const req = (o: Partial<LangRequest>) => ({ ...base, ...o });

describe('decideLang — detecção', () => {
  it('en-US sem cookie → /en', () => {
    expect(decideLang(req({ acceptLanguage: 'en-US,en;q=0.9' }))).toEqual({ type: 'redirect', location: '/en' });
  });
  it('preserva a query', () => {
    expect(decideLang(req({ search: 'utm_source=x', acceptLanguage: 'de' })))
      .toEqual({ type: 'redirect', location: '/en?utm_source=x' });
  });
  it('página interna não redireciona: sugere o outro idioma', () => {
    expect(decideLang(req({ path: '/livro', acceptLanguage: 'en-US' }))).toEqual({ type: 'none', suggest: 'en' });
    expect(decideLang(req({ path: '/en/book', acceptLanguage: 'pt-BR' }))).toEqual({ type: 'none', suggest: 'pt' });
    expect(decideLang(req({ path: '/en', acceptLanguage: 'pt-BR' }))).toEqual({ type: 'none', suggest: 'pt' });
  });
  it('sem preferência declarada, nenhum aviso em página EN', () => {
    expect(decideLang(req({ path: '/en/book' }))).toEqual({ type: 'none' });
  });
  it('pt-BR fica', () => {
    expect(decideLang(req({ acceptLanguage: 'pt-BR' }))).toEqual({ type: 'none' });
  });
  it('sem Accept-Language fica', () => {
    expect(decideLang(req({}))).toEqual({ type: 'none' });
  });
  it('cookie lang=pt vence o navegador', () => {
    expect(decideLang(req({ cookieLang: 'pt', acceptLanguage: 'en-US' }))).toEqual({ type: 'none' });
  });
  it('cookie lang=en vale mais que o navegador pt', () => {
    expect(decideLang(req({ cookieLang: 'en', acceptLanguage: 'pt-BR' }))).toEqual({ type: 'redirect', location: '/en' });
    expect(decideLang(req({ path: '/en/author', cookieLang: 'en', acceptLanguage: 'pt-BR' }))).toEqual({ type: 'none' });
  });
  it('crawler nunca é redirecionado nem vê aviso', () => {
    expect(decideLang(req({ isCrawler: true, acceptLanguage: 'en-US' }))).toEqual({ type: 'none' });
    expect(decideLang(req({ path: '/livro', isCrawler: true, acceptLanguage: 'en-US' }))).toEqual({ type: 'none' });
  });
  it('fora das páginas / não-GET: nada', () => {
    expect(decideLang(req({ path: '/api/enter', acceptLanguage: 'en' }))).toEqual({ type: 'none' });
    expect(decideLang(req({ method: 'POST', acceptLanguage: 'en' }))).toEqual({ type: 'none' });
  });
});

describe('decideLang — escolha manual', () => {
  it('?lang=pt em /en/book grava cookie e vai para /livro', () => {
    expect(decideLang(req({ path: '/en/book', search: 'lang=pt' })))
      .toEqual({ type: 'redirect', location: '/livro', setCookie: 'pt' });
  });
  it('?lang=en em / grava cookie e vai para /en, mantendo outros params', () => {
    expect(decideLang(req({ search: 'lang=en&ref=x' })))
      .toEqual({ type: 'redirect', location: '/en?ref=x', setCookie: 'en' });
  });
  it('?lang inválido só limpa a URL', () => {
    expect(decideLang(req({ path: '/livro', search: 'lang=de' }))).toEqual({ type: 'redirect', location: '/livro' });
  });
});
