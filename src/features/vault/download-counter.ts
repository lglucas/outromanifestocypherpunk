// Contador de downloads do cofre: só dia, arquivo e quantidade, em downloads.json. Nada sobre quem baixou.
import { readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { VaultFile } from './vault';

export type Tally = Record<string, Partial<Record<VaultFile, number>>>;

const brasilia = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Sao_Paulo' });
export const dayOf = (d: Date): string => brasilia.format(d);

export function createDownloadCounter({ dir, ticketMs = 600_000, now = () => new Date(), warn = console.error }:
  { dir: string; ticketMs?: number; now?: () => Date; warn?: (...a: unknown[]) => void }) {
  const path = join(dir, 'downloads.json');
  const seen = new Set<string>();
  let queue: Promise<void> = Promise.resolve();

  const write = async (file: VaultFile, day: string) => {
    const raw = await readFile(path, 'utf8').catch((e: NodeJS.ErrnoException) => { if (e.code === 'ENOENT') return '{}'; throw e; });
    const tally = JSON.parse(raw) as Tally; // arquivo estragado para aqui, sem ser sobrescrito
    const today = (tally[day] ??= {});
    today[file] = (today[file] ?? 0) + 1;
    await writeFile(`${path}.tmp`, `${JSON.stringify(tally, null, 2)}\n`);
    await rename(`${path}.tmp`, path);
  };

  /** O mesmo bilhete conta uma vez só (toque duplo, nova tentativa). Falha ao gravar nunca atrapalha o download. */
  return function count(file: VaultFile, ticket: string): Promise<void> {
    if (seen.has(ticket)) return queue;
    seen.add(ticket);
    setTimeout(() => seen.delete(ticket), ticketMs).unref();
    const day = dayOf(now());
    queue = queue.then(() => write(file, day)).catch((e) => warn('contador de downloads:', e));
    return queue;
  };
}
