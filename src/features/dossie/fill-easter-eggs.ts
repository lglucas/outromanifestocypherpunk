import { readVisitorSession, type VisitorSession } from './visitor-session';
import { formatSubject } from './format-subject';
import { docLang } from './reveal-state';
import { collectFingerprint } from '../visitor-data/client-fingerprint';

/** Quem não passou pelo terminal: aparelho lido na hora e conexão que o servidor já viu (data-visitor). Onda 2. */
async function readLive(doc: Document): Promise<VisitorSession | null> {
  try {
    const server = JSON.parse(doc.body.dataset.visitor ?? 'null') as VisitorSession['server'] | null;
    return server ? { name: '', server, fp: await collectFingerprint() } : null;
  } catch {
    return null;
  }
}

function readSaved(): VisitorSession | null {
  try { return readVisitorSession(); } catch { return null; } // modo restrito: sem sessionStorage
}

export async function fillEasterEggs(doc: Document = document): Promise<void> {
  const s = readSaved() ?? (await readLive(doc));
  const f = formatSubject(s, docLang(doc));
  const map: Record<string, string> = {
    nome: f.nome,
    localizacao: f.localizacao,
    operadora: f.operadora,
    maquina: f.maquina,
    gpu: s?.fp.gpu ?? '—',
    ip: s?.server.ip ?? '—',
    cidade: s?.server.geo.city ?? '—',
    navegador: s?.fp.browser ?? '—',
  };
  for (const el of doc.querySelectorAll<HTMLElement>('[data-egg]')) {
    const key = el.dataset.egg;
    if (key && key in map) el.textContent = map[key];
  }
}
