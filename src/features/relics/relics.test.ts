import { describe, it, expect } from 'vitest';
import { RELIC_IDS, parseFound } from './store';
import { relics } from '../../i18n/content/relics';
import { GENESIS_HASH, GENESIS_HEADER, blockHash } from '../dossie/genesis';
import { evidenceChain } from '../dossie/evidence-chain';
import { stepFor } from '../motion/scores';
import { scrambleFrame } from '../motion/mottos';
import { aim, rotate } from '../motion/camera3d';
import { readVaultHash } from '../vault/vault-client';
import { nearSignal } from '../dossie/tuner';

describe('relíquias', () => {
  it('ignora lixo guardado, repetição e nome desconhecido', () => {
    expect(parseFound('["fatia","x","cidadao","fatia"]')).toEqual(['cidadao', 'fatia']);
    for (const bad of [null, '', '{', '{"a":1}', '3']) expect(parseFound(bad)).toEqual([]);
  });
  it('as oito têm nome, pista e texto nos dois idiomas, duas por página', () => {
    for (const lang of ['pt', 'en'] as const) {
      expect(Object.keys(relics[lang].items).sort()).toEqual([...RELIC_IDS].sort());
      for (const r of Object.values(relics[lang].items)) expect(Boolean(r.name && r.hint && r.text)).toBe(true);
      const pages = Object.values(relics[lang].items).map((r) => r.page);
      for (const p of ['home', 'book', 'author', 'download']) expect(pages.filter((x) => x === p)).toHaveLength(2);
    }
  });
});

describe('segredos', () => {
  it('o hash do bloco gênesis bate, e um dígito trocado não', async () => {
    expect(await blockHash(GENESIS_HEADER)).toBe(GENESIS_HASH);
    expect(await blockHash(GENESIS_HEADER.replace('29ab5f49', '29ab5f48'))).not.toBe(GENESIS_HASH);
  });
  it('mudar uma prova muda todas as seguintes e nenhuma anterior', () => {
    const a = evidenceChain(['a', 'b', 'c', 'd']), b = evidenceChain(['a', 'b*', 'c', 'd']);
    expect(a.map((x, i) => x === b[i])).toEqual([true, false, false, false]);
  });
  it('o sinal só trava em 1.993', () => {
    expect(nearSignal(1.993)).toBe('locked');
    expect(nearSignal(1.99)).toBe('locked');
    expect(nearSignal(1.96)).toBe('near');
    expect(nearSignal(1.404)).toBe('weak');
  });
  it('a âncora do cofre não confunde outras âncoras', () => {
    expect(readVaultHash('#cofre')).toEqual({ code: '' });
    expect(readVaultHash('#cofre=uma%20palavra')).toEqual({ code: 'uma palavra' });
    expect(readVaultHash('#cofres')).toBeNull();
    expect(readVaultHash('')).toBeNull();
  });
});

describe('movimento', () => {
  it('a escala só mostra o último degrau com tudo aceso', () => {
    expect([0, 1, 6, 7].map((n) => stepFor(n, 7, 8))).toEqual([0, 1, 6, 7]);
    expect(stepFor(4, 5, 4)).toBeLessThan(3);
    expect(stepFor(5, 5, 4)).toBe(3);
  });
  it('a decifração preserva espaço e pontuação e termina no texto', () => {
    expect(scrambleFrame("DON'T, X", 0, () => 0)).toBe("000'0, 0");
    expect(scrambleFrame('CODE', 4, () => 0)).toBe('CODE');
  });
  it('a câmera olha para o cursor e respeita o limite', () => {
    const { yaw, pitch } = aim(-300, 200), look = rotate([0, 0, 1], yaw, pitch);
    expect(look[0]).toBeLessThan(0);
    expect(look[1]).toBeGreaterThan(0);
    expect(Math.abs(aim(-9999, 0).yaw)).toBeLessThan(1.1);
  });
});
