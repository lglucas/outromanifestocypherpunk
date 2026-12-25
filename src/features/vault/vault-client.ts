// Porta do cofre: três toques na frase, ou um link terminado em #cofre=palavra (o que vem depois do # não vai ao servidor).
interface Found { files: { id: string; bytes: number; url: string }[] }
interface Texts { busy: string; err: Record<string, string>; files: Record<string, string> }

/** "#cofre" abre a porta; "#cofre=palavra" já preenche. Qualquer outra âncora não é daqui. */
export function readVaultHash(hash: string): { code: string } | null {
  const m = /^#cofre(?:=(.*))?$/.exec(hash);
  if (!m) return null;
  try { return { code: decodeURIComponent(m[1] ?? '') }; } catch { return { code: '' }; }
}

export function initVault(doc: Document = document): void {
  const ghost = doc.querySelector<HTMLElement>('[data-ghost]');
  const box = doc.querySelector<HTMLDialogElement>('[data-vault]');
  if (!ghost || !box) return;
  const text = JSON.parse(box.dataset.text ?? '{}') as Texts;
  const form = box.querySelector<HTMLFormElement>('[data-vault-form]')!;
  const msg = box.querySelector<HTMLElement>('[data-vault-msg]')!;
  const input = form.querySelector<HTMLInputElement>('input')!;
  const opened = box.querySelector<HTMLElement>('[data-vault-open]')!;

  let timer = 0;
  ghost.addEventListener('click', () => {
    clearTimeout(timer);
    const hits = Math.min(3, Number(ghost.dataset.hits) + 1);
    ghost.dataset.hits = String(hits);
    if (hits === 3) { setTimeout(() => { if (!box.open) box.showModal(); }, 650); return; }
    timer = window.setTimeout(() => { ghost.dataset.hits = '0'; }, 2500);
  });
  box.addEventListener('close', () => { ghost.dataset.hits = '0'; });
  box.querySelector('[data-vault-close]')!.addEventListener('click', () => box.close());

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (box.classList.contains('girando')) return;
    box.classList.add('girando');
    msg.textContent = text.busy;
    try {
      const res = await fetch('/api/cofre', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: input.value }) });
      const data = (await res.json()) as Partial<Found> & { error?: string };
      if (!res.ok || !data.files) { msg.textContent = text.err[data.error ?? 'net'] ?? text.err.net; return; }
      msg.textContent = '';
      box.querySelector('[data-vault-files]')!.replaceChildren(...data.files.map((f) => {
        const a = doc.createElement('a');
        a.href = f.url; a.rel = 'nofollow'; a.setAttribute('download', '');
        a.textContent = `${text.files[f.id]} · ${(f.bytes / 1_048_576).toFixed(1)} MB`;
        return a;
      }));
      form.hidden = true; opened.hidden = false; input.value = '';
      box.classList.add('livre');
      opened.querySelector<HTMLElement>('h2')!.focus();
    } catch { msg.textContent = text.err.net; } finally { box.classList.remove('girando'); }
  });

  // Guardado e apagado do endereço no <head>, antes da estatística carregar.
  const door = readVaultHash((window as { __cofre?: string }).__cofre ?? '');
  if (!door) return;
  box.showModal();
  if (door.code) { input.value = door.code; form.requestSubmit(); }
}
