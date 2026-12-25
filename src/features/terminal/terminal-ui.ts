// Camada de tela do terminal: digitar falas, pedir respostas, rolar e fechar. Onda 1.
export class TerminalClosed extends Error {}

const TYPE_MS = 14;
const LINE_PAUSE = 300;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export interface AskOptions {
  label: string;
  send: string;
  type?: 'text' | 'email';
  autocomplete?: string;
  /** texto exibido acima do campo (consentimento), com link */
  note?: { text: string; linkText: string; href: string };
}

export interface TerminalUi {
  type(lines: string[]): Promise<void>;
  ask(opts: AskOptions): Promise<string>;
  pause(ms: number): Promise<void>;
  close(): void;
}

export function createTerminalUi(root: HTMLElement, out: HTMLElement): TerminalUi {
  const scroller = root.querySelector<HTMLElement>('[data-term-scroll]') ?? root;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let closed = false;
  let rush = false;
  let fields = 0;

  const toEnd = () => { scroller.scrollTop = scroller.scrollHeight; };
  const guard = () => { if (closed) throw new TerminalClosed(); };
  const hurry = (e: Event) => {
    if (!(e.target as HTMLElement | null)?.closest?.('input, button, a')) rush = true;
  };

  // Toque ou tecla completa a fala que está sendo digitada.
  root.addEventListener('pointerdown', hurry);
  document.addEventListener('keydown', hurry);
  // `term:close` vem do botão/Esc (script inline do Terminal.astro) ou do fim do roteiro.
  root.addEventListener('term:close', () => {
    closed = true;
    document.removeEventListener('keydown', hurry);
  });

  return {
    async type(lines) {
      rush = false;
      for (const line of lines) {
        guard();
        const el = document.createElement('div');
        out.appendChild(el);
        for (const ch of line) {
          if (rush || calm) break;
          el.textContent += ch;
          toEnd();
          await sleep(TYPE_MS);
          guard();
        }
        el.textContent = line;
        toEnd();
        if (!rush) await sleep(calm ? 80 : LINE_PAUSE);
      }
      guard();
    },

    ask({ label, send, type = 'text', autocomplete = 'off', note }) {
      return new Promise((resolve) => {
        const form = document.createElement('form');
        form.className = 'term-ask';
        form.noValidate = true;
        const id = `term-field-${++fields}`;

        if (note) {
          const p = document.createElement('p');
          p.className = 'term-note';
          p.id = `${id}-note`;
          const a = document.createElement('a');
          a.href = note.href;
          a.target = '_blank';
          a.rel = 'noopener';
          a.textContent = note.linkText;
          p.append(`${note.text} `, a);
          form.append(p);
        }

        const lab = document.createElement('label');
        lab.className = 'term-label';
        lab.htmlFor = id;
        lab.textContent = label;
        const input = document.createElement('input');
        Object.assign(input, { id, type, className: 'term-input', autocomplete, spellcheck: false });
        input.setAttribute('autocapitalize', 'off');
        input.setAttribute('enterkeyhint', 'send');
        if (note) input.setAttribute('aria-describedby', `${id}-note`);
        const btn = document.createElement('button');
        btn.className = 'term-send';
        btn.textContent = send;
        const row = document.createElement('div');
        row.className = 'term-row';
        row.append(input, btn);
        form.append(lab, row);

        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const value = input.value.trim();
          if (!value) return input.focus();
          input.disabled = true;
          btn.remove();
          resolve(value);
        });

        out.appendChild(form);
        input.focus({ preventScroll: true });
        toEnd();
      });
    },

    pause: sleep as (ms: number) => Promise<void>,
    close: () => { root.dispatchEvent(new CustomEvent('term:close')); },
  };
}
