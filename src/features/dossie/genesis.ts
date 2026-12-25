// Bloco gênesis do Bitcoin: os 80 bytes do cabeçalho e a conta que qualquer um pode refazer. Sem rede.
export const GENESIS_HEADER = '01000000' + '00'.repeat(32) +
  '3ba3edfd7a7b12b27ac72c3e67768f617fc81bc3888a51323a9fb8aa4b1e5e4a' + '29ab5f49' + 'ffff001d' + '1dac2b7c';
export const GENESIS_HASH = '000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f';

export async function blockHash(headerHex: string): Promise<string> {
  const bytes = Uint8Array.from(headerHex.match(/../g) ?? [], (h) => parseInt(h, 16));
  const twice = await crypto.subtle.digest('SHA-256', await crypto.subtle.digest('SHA-256', bytes));
  return Array.from(new Uint8Array(twice), (b) => b.toString(16).padStart(2, '0')).reverse().join('');
}
