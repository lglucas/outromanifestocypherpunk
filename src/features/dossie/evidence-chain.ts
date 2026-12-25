// Corrente de provas: cada linha carrega o hash da anterior, como num bloco. Roda só no servidor.
import { createHash } from 'node:crypto';
export function evidenceChain(items: string[]): string[] {
  let prev = '';
  return items.map((x) => (prev = createHash('sha256').update(x + prev).digest('hex')));
}
