import { describe, it, expect } from 'vitest';
import { parseEnterBody } from './enter-body';

describe('parseEnterBody', () => {
  it('recusa null, lista e tipos simples', () => {
    for (const raw of [null, undefined, 3, 'x', []]) expect(parseEnterBody(raw)).toBeNull();
  });
  it('limpa os campos e assume pt', () => {
    expect(parseEnterBody({ name: ' Ana ', email: ' a@b.com ', lang: 'fr' })).toEqual({
      name: 'Ana', email: 'a@b.com', lang: 'pt', anonymous: false,
    });
  });
  it('tipos errados viram vazio, não erro', () => {
    expect(parseEnterBody({ name: 1, email: {}, lang: 'en' })).toEqual({
      name: '', email: '', lang: 'en', anonymous: false,
    });
  });
  it('anônimo só com true explícito', () => {
    expect(parseEnterBody({ anonymous: true })?.anonymous).toBe(true);
    expect(parseEnterBody({ anonymous: 'true' })?.anonymous).toBe(false);
  });
});
