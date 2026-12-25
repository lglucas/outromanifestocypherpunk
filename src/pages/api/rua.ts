// Vídeo de rua para a "captura automática". O IP do visitante não chega à fonte: quem pede é este servidor.
import type { APIRoute } from 'astro';
import { STREET_CAMS } from '../../config/street-cams';
import { createClipCache } from '../../features/street-cams/clip-cache';

export const prerender = false;
const getClip = createClipCache();

export const GET: APIRoute = async ({ url }) => {
  const cam = STREET_CAMS.find((c) => c.id === url.searchParams.get('c'));
  if (!cam) return new Response(null, { status: 404 });
  const clip = await getClip(cam.src);
  if (!clip) return new Response(null, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  const headers = new Headers({ 'Content-Type': 'video/mp4', 'Cache-Control': 'public, max-age=60' });
  if (clip.recordedAt) headers.set('X-Recorded-At', clip.recordedAt);
  return new Response(clip.body, { headers });
};
