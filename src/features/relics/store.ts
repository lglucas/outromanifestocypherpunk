// Relíquias achadas: ficam só no navegador da pessoa. Quem acha chama collect(); a vitrine escuta o evento.
export const RELIC_KEY = 'livro_reliquias';
export const RELIC_IDS = ['cidadao', 'arquivo-zero', 'corrente', 'sinal', 'gaveta', 'a-sos', 'carimbo', 'fatia'] as const;
export type RelicId = (typeof RELIC_IDS)[number];

/** Lê o que foi guardado, na ordem oficial e sem repetição. Lixo vira lista vazia. */
export function parseFound(raw: string | null): RelicId[] {
  try {
    const list = JSON.parse(raw ?? '[]') as unknown;
    return Array.isArray(list) ? RELIC_IDS.filter((id) => list.includes(id)) : [];
  } catch { return []; }
}

let memory: RelicId[] = []; // modo restrito: vale enquanto a página estiver aberta

export function foundRelics(): RelicId[] {
  try { return parseFound(localStorage.getItem(RELIC_KEY)); } catch { return memory; }
}

/** Guarda e devolve se era nova. */
export function saveRelic(id: RelicId): boolean {
  const had = foundRelics();
  if (had.includes(id)) return false;
  memory = parseFound(JSON.stringify([...had, id]));
  try { localStorage.setItem(RELIC_KEY, JSON.stringify(memory)); } catch { /* fica na memória */ }
  return true;
}

export function collect(id: RelicId): void {
  document.dispatchEvent(new CustomEvent<RelicId>('livro:reliquia', { detail: id }));
}
