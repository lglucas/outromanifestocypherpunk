import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { clickName } from './click-name';

const PAGE = 'https://outromanifesto.space/livro?utm_source=x';
const link = (href: string) => clickName({ getAttribute: () => href, matches: () => false }, PAGE);
const button = (attr: string) => clickName({ getAttribute: () => null, matches: (s) => s.includes(attr) }, PAGE);

describe('nome do clique', () => {
  it('link interno leva o caminho, sem busca nem âncora', () => {
    expect(link('/download?x=segredo#cofre=senha')).toBe('link: /download');
    expect(link('https://outromanifesto.space')).toBe('link: /');
  });
  it('separa idioma, terminal, e-mail e link externo', () => {
    expect(link('/en/book?lang=en')).toBe('idioma: en');
    expect(link('/?terminal=1')).toBe('terminal: reabrir');
    expect(link('mailto:alguem@exemplo.com')).toBe('e-mail de contato');
    expect(link('https://www.amazon.com.br/dp/B0?tag=x')).toBe('link externo: amazon.com.br');
  });
  it('não conta arquivo do cofre, para não repetir nem vazar o bilhete', () => {
    expect(link('/api/cofre?t=pt-pdf.1.abc')).toBeNull();
    expect(link('javascript:void 0')).toBeNull();
  });
  it('botão conhecido tem nome, fechar não conta, e o resto cai em "outro botão"', () => {
    expect(button('[data-freeze]')).toBe('congelar vigilância');
    expect(button('[data-vault-close]')).toBeNull();
    expect(button('[data-novo]')).toBe('outro botão');
  });
  it('nenhum nome passa do limite do Umami', () => {
    expect(link(`/${'a'.repeat(80)}`)!.length).toBe(50);
  });
  it('todo botão marcado nas páginas está na lista', () => {
    const src = new URL('../../', import.meta.url);
    const list = readFileSync(new URL('./click-name.ts', import.meta.url), 'utf8');
    const files = readdirSync(src, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.astro'));
    const missing = files.flatMap((f) => [...readFileSync(new URL(f.replaceAll('\\', '/'), src), 'utf8').matchAll(/<button\b[^>]*?(?:=>[^>]*)*>/g)]
      .filter(([tag]) => { const marks = tag.match(/data-[a-z-]+/g) ?? []; return marks.length > 0 && !marks.some((m) => list.includes(`[${m}]`)); })
      .map(([tag]) => `${f}: ${tag}`));
    expect(missing).toEqual([]);
  });
});
