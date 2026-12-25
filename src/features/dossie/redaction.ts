import { nextReveal, docLang } from './reveal-state';

// Interações do dossiê: revelar tarjas ao rolar + botão toggle + seções dobráveis.
// Port da mecânica de 03-dossie.html.
export function initRedaction(doc: Document = document): void {
  // Blocos com botão manual (REVELAR) só abrem no clique, menos o marcado com data-auto (o primeiro trecho).
  const blocks = Array.from(doc.querySelectorAll<HTMLElement>('.redact-block, .redact')).filter(
    (b) => !b.hasAttribute('data-scroll') && (b.closest('[data-auto]') || !b.closest('.transcript, .redact-group')?.querySelector('[data-reveal]')),
  );

  // Troca o estado do bloco e mantém o botão dele em dia.
  const toggle = (rb: HTMLElement) => {
    const state = nextReveal(rb.classList.contains('revealed'), docLang(doc));
    rb.classList.toggle('revealed', state.revealed);
    const btn = rb.closest('.transcript, .redact-group')?.querySelector<HTMLElement>('[data-reveal]');
    if (!btn) return;
    btn.classList.toggle('done', state.revealed);
    btn.textContent = state.label;
    btn.setAttribute('aria-pressed', String(state.revealed));
  };

  if (typeof IntersectionObserver !== 'undefined') {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const el = en.target as HTMLElement;
            setTimeout(() => { if (!el.classList.contains('revealed')) toggle(el); }, 120);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.45 },
    );
    blocks.forEach((b) => io.observe(b));
  } else {
    blocks.forEach(toggle);
  }

  // botão REVELAR / RE-TARJAR
  doc.querySelectorAll<HTMLElement>('[data-reveal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.transcript, .redact-group');
      const rb = group?.querySelector<HTMLElement>('.redact-block, .redact');
      if (rb) toggle(rb);
    });
  });

  // tocar na própria tarja também abre
  doc.querySelectorAll<HTMLElement>('.declass-cta').forEach((cta) => {
    cta.addEventListener('click', () => { const rb = cta.closest<HTMLElement>('.redact-block'); if (rb) toggle(rb); });
  });

  // a etiqueta "desclassificado" volta a tarjar, e deixa de fora só o que incomoda
  doc.querySelectorAll<HTMLElement>('[data-retarja]').forEach((tag) => {
    tag.addEventListener('click', () => {
      const on = tag.closest('.redact-block')!.classList.toggle('retarjada');
      tag.setAttribute('aria-pressed', String(on));
      tag.textContent = (on ? tag.dataset.on : tag.dataset.off) ?? '';
    });
  });

  // a confissão abre no ritmo da rolagem e só avança; parada na tela, termina sozinha
  doc.querySelectorAll<HTMLElement>('.redact-block[data-scroll]').forEach((rb) => {
    let max = 0, timer = 0;
    const done = () => { rb.classList.add('revealed'); removeEventListener('scroll', paint); clearTimeout(timer); };
    const paint = () => {
      const top = rb.getBoundingClientRect().top / innerHeight;
      if (top > 1) return;
      max = Math.max(max, Math.min(1, (0.85 - top) / 0.4));
      rb.style.setProperty('--p', String(max));
      clearTimeout(timer);
      if (max >= 1 || doc.documentElement.classList.contains('frozen')) done(); else timer = window.setTimeout(done, 1600);
    };
    addEventListener('scroll', paint, { passive: true });
    rb.addEventListener('click', done);
    paint();
  });

  // seções dobráveis (AMOSTRA)
  doc.querySelectorAll<HTMLElement>('[data-fold]').forEach((head) => {
    head.addEventListener('click', () => {
      const fold = head.closest('.fold'), open = fold?.classList.toggle('open') ?? false;
      fold?.classList.add('rompido');
      head.setAttribute('aria-expanded', String(open));
      const seal = head.querySelector<HTMLElement>('.seal');
      if (seal?.dataset.opened) seal.firstElementChild!.textContent = seal.dataset.opened;
    });
  });
}
