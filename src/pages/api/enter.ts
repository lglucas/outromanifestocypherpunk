// Entrada no dossiê: cadastra o lead (se houver e-mail) e devolve os dados do visitante. Onda 1.
// Contrato: `registered` diz a verdade sobre o cadastro; o cliente avisa quando for false.
import type { APIRoute } from 'astro';
import { subscribeLead, isRegistered, parseEnterBody, buildConsentNote, validateEmail } from '../../features/lead-capture';
import { GATE_COOKIE } from '../../features/terminal/gate';

export const prerender = false;

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

export const POST: APIRoute = async ({ request, locals, cookies }) => {
  const parsed = parseEnterBody(await request.json().catch(() => null));
  if (!parsed) return json({ ok: false, error: 'invalid' }, 400);
  const { name, email, lang, anonymous } = parsed;

  // Defesa server-side: o cliente já valida, mas não confiamos no cliente.
  if (!anonymous && (!name || !validateEmail(email).ok)) return json({ ok: false, error: 'invalid' }, 422);

  // Vars não-PUBLIC vêm de process.env no runtime do adapter Node (env_file no compose).
  let registered = false;
  if (!anonymous) {
    const res = await subscribeLead(
      { name, email },
      {
        apiUrl: process.env.LISTMONK_API_URL ?? '',
        user: process.env.LISTMONK_API_USER ?? '',
        token: process.env.LISTMONK_API_TOKEN ?? '',
        listId: Number(process.env.LISTMONK_LIST_ID ?? 0),
      },
      { consentimento: buildConsentNote(new Date().toISOString(), lang), lang },
    );
    registered = isRegistered(res);
    // Só o status: nada de nome ou e-mail no log.
    if (!registered) console.error(`[lead] cadastro falhou (listmonk status=${res.status})`);
  }

  // Falha na lista não barra a entrada no dossiê.
  cookies.set(GATE_COOKIE, '1', {
    path: '/', maxAge: 60 * 60 * 24 * 365, httpOnly: false, sameSite: 'lax',
  });
  return json({ ok: true, registered, visitor: locals.visitor }, 200);
};
