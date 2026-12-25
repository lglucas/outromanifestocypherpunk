import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createDownloadCounter, dayOf } from './download-counter';

describe('contador de downloads', () => {
  let dir = '';
  const saved = async () => JSON.parse(await readFile(join(dir, 'downloads.json'), 'utf8'));
  beforeEach(async () => { dir = await mkdtemp(join(tmpdir(), 'contagem-')); });
  afterEach(() => rm(dir, { recursive: true, force: true }));

  it('usa o dia de Brasília', () => {
    expect(dayOf(new Date('2026-12-26T02:59:00Z'))).toBe('2026-12-25');
    expect(dayOf(new Date('2026-12-26T03:00:00Z'))).toBe('2026-12-26');
  });
  it('soma downloads simultâneos sem perder nenhum e continua depois de reiniciar', async () => {
    const now = () => new Date('2026-12-25T15:00:00Z');
    const a = createDownloadCounter({ dir, now });
    await Promise.all(Array.from({ length: 20 }, (_, i) => a(i % 2 ? 'pt-pdf' : 'en-epub', `t${i}`)));
    await createDownloadCounter({ dir, now })('pt-pdf', 'outro');
    expect(await saved()).toEqual({ '2026-12-25': { 'pt-pdf': 11, 'en-epub': 10 } });
  });
  it('conta o mesmo bilhete uma vez só', async () => {
    const c = createDownloadCounter({ dir });
    await c('pt-pdf', 'x'); await c('pt-pdf', 'x');
    expect(Object.values(await saved())).toEqual([{ 'pt-pdf': 1 }]);
  });
  it('sem pasta ou com arquivo estragado, avisa, não derruba e não apaga nada', async () => {
    const warn = vi.fn();
    await createDownloadCounter({ dir: join(dir, 'nao-existe'), warn })('pt-pdf', 'x');
    await writeFile(join(dir, 'downloads.json'), '{quebrado');
    await createDownloadCounter({ dir, warn })('pt-pdf', 'x');
    expect(warn).toHaveBeenCalledTimes(2);
    expect(await readFile(join(dir, 'downloads.json'), 'utf8')).toBe('{quebrado');
  });
});
