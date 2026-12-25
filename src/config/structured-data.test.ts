import { describe, it, expect } from 'vitest';
import { jsonLd } from './structured-data';

type Node = Record<string, any>;
const graph = (key: 'home' | 'book' | 'author', lang: 'pt' | 'en', launched = false) =>
  (jsonLd(key, lang, launched) as { '@graph': Node[] })['@graph'];
const find = (g: Node[], type: string) => g.find((n) => n['@type'] === type)!;

describe('dados estruturados', () => {
  it('cada página leva os seus tipos', () => {
    expect(graph('home', 'pt').map((n) => n['@type'])).toEqual(['WebSite', 'Book', 'Person']);
    expect(graph('book', 'en').map((n) => n['@type'])).toEqual(['Book', 'Person']);
    expect(graph('author', 'pt').map((n) => n['@type'])).toEqual(['ProfilePage', 'Person']);
  });
  it('autor é a mesma pessoa do site do escritório, com os dois sites', () => {
    const p = find(graph('author', 'en'), 'Person');
    expect(p['@id']).toBe('https://lg.adv.br/#lucas-lopes-galvao');
    expect(p.worksFor.url).toBe('https://lg.adv.br');
    expect(p.sameAs).toContain('https://lucasgalvao.com.br');
    expect(find(graph('book', 'en'), 'Book').author['@id']).toBe(p['@id']);
  });
  it('oferta muda de pré-venda para à venda', () => {
    expect(find(graph('book', 'pt'), 'Book').offers.availability).toBe('https://schema.org/PreOrder');
    expect(find(graph('book', 'pt', true), 'Book').offers.availability).toBe('https://schema.org/InStock');
  });
  it('as edições apontam uma para a outra, cada uma com o seu ASIN', () => {
    const pt = find(graph('book', 'pt'), 'Book');
    const en = find(graph('book', 'en'), 'Book');
    expect(pt.workTranslation['@id']).toBe(en['@id']);
    expect(en.translationOfWork['@id']).toBe(pt['@id']);
    expect([pt.identifier.value, en.identifier.value]).toEqual(['B0HV15N64P', 'B0HTKV9WHV']);
  });
});
