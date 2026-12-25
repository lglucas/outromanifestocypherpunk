import maxmind, { type Reader } from 'maxmind';
import { join } from 'node:path';
import { formatGeo } from './format-geo';
import type { GeoData } from './types';

const DATA_DIR = join(process.cwd(), 'data');
type Readers = { cityReader: Reader<any>; asnReader: Reader<any> };
let loading: Promise<Readers> | null = null;

async function load(): Promise<Readers> {
  const cityReader = await maxmind.open<any>(join(DATA_DIR, 'dbip-city-lite.mmdb'));
  const asnReader = await maxmind.open<any>(join(DATA_DIR, 'dbip-asn-lite.mmdb'));
  return { cityReader, asnReader };
}

/** Guarda a promessa, não o resultado: visitas simultâneas esperam a mesma carga (o banco de cidades tem ~125 MB). */
function readers(): Promise<Readers> {
  loading ??= load().catch((e) => { loading = null; throw e; });
  return loading;
}

export async function geoLookup(ip: string | null): Promise<GeoData> {
  const empty = formatGeo(null, null);
  if (!ip) return empty;
  try {
    const { cityReader, asnReader } = await readers();
    return formatGeo(cityReader.get(ip) as any, asnReader.get(ip) as any);
  } catch {
    return empty; // degradação graciosa: sem banco / IP inválido → nulls
  }
}
