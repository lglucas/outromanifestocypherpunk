import { describe, it, expect } from 'vitest';
import { canonicalRedirect, type CanonicalRequest } from './canonical-redirect';

const go = (o: Partial<CanonicalRequest>) =>
  canonicalRedirect({ method: 'GET', host: 'outromanifesto.space', proto: 'https', path: '/', search: '', ...o });

describe('canonicalRedirect', () => {
  it('endereço certo fica', () => {
    for (const path of ['/', '/en', '/livro', '/en/book', '/sitemap.xml', '/api/rua']) expect(go({ path })).toBeNull();
  });
  it('http vai para https, com a query', () => {
    expect(go({ proto: 'http', path: '/livro', search: '?utm_source=x' })).toBe('https://outromanifesto.space/livro?utm_source=x');
  });
  it('barra no fim sai, num salto só', () => {
    expect(go({ path: '/livro/' })).toBe('/livro');
    expect(go({ path: '/en/', search: '?a=1' })).toBe('/en?a=1');
    expect(go({ proto: 'http', path: '/en/book/' })).toBe('https://outromanifesto.space/en/book');
  });
  it('desenvolvimento, checagem de saúde e outros hosts não vão para https', () => {
    expect(go({ host: 'localhost:3000', proto: null })).toBeNull();
    expect(go({ host: 'localhost:3000', proto: 'http' })).toBeNull();
    expect(go({ proto: null })).toBeNull();
  });
  it('envio de formulário nunca é redirecionado', () => {
    expect(go({ method: 'POST', proto: 'http', path: '/api/enter' })).toBeNull();
  });
  it('não vira redirecionamento para outro site', () => {
    expect(go({ path: '//evil.com/' })).toBeNull();
  });
});
