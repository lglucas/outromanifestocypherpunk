import { describe, expect, it } from 'vitest';
import { decideFrozen } from './freeze';
import { readingPercent, typingFrames } from './live-file';

describe('decideFrozen', () => {
  it('sem escolha, segue o sistema', () => {
    expect(decideFrozen(null, true)).toBe(true);
    expect(decideFrozen(null, false)).toBe(false);
  });
  it('a escolha da pessoa vence o sistema', () => {
    expect(decideFrozen('0', true)).toBe(false);
    expect(decideFrozen('1', false)).toBe(true);
  });
});

describe('typingFrames', () => {
  it('termina sempre no texto inteiro e respeita o limite', () => {
    const f = typingFrames('PORTO ALEGRE · RIO GRANDE DO SUL · BRASIL', 10);
    expect(f).toHaveLength(10);
    expect(f.at(-1)).toBe('PORTO ALEGRE · RIO GRANDE DO SUL · BRASIL');
  });
  it('texto vazio não gera quadro', () => expect(typingFrames('')).toEqual([]));
  it('não parte caracteres especiais', () => expect(typingFrames('█░', 5)).toEqual(['█', '█░']));
});

describe('readingPercent', () => {
  it('vai de 0 a 100 e não passa disso', () => {
    expect(readingPercent(0, 800, 2800)).toBe(0);
    expect(readingPercent(1000, 800, 2800)).toBe(50);
    expect(readingPercent(9999, 800, 2800)).toBe(100);
  });
  it('página que cabe na tela conta como lida', () => expect(readingPercent(0, 900, 800)).toBe(100));
});
