export interface ListmonkConfig {
  apiUrl: string;
  user: string;
  token: string;
  listId: number;
}

export interface Lead {
  name: string;
  email: string;
}

export interface SubscribeResult {
  ok: boolean;
  status: number;
}

/** Listmonk fora do ar não pode prender o visitante na tela. */
const TIMEOUT_MS = 6000;

/** Está na lista? 409 = o e-mail já estava cadastrado, o que para o leitor é sucesso. */
export function isRegistered(res: SubscribeResult): boolean {
  return res.ok || res.status === 409;
}

export async function subscribeLead(
  lead: Lead,
  cfg: ListmonkConfig,
  attribs?: Record<string, unknown>,
): Promise<SubscribeResult> {
  try {
    const res = await fetch(`${cfg.apiUrl}/api/subscribers`, {
      method: 'POST',
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: {
        'Content-Type': 'application/json',
        Authorization: `token ${cfg.user}:${cfg.token}`,
      },
      body: JSON.stringify({
        email: lead.email,
        name: lead.name,
        status: 'enabled',
        lists: [cfg.listId],
        preconfirm_subscriptions: false, // dispara double opt-in
        ...(attribs ? { attribs } : {}),
      }),
    });
    return { ok: res.ok, status: res.status };
  } catch {
    return { ok: false, status: 0 };
  }
}
