// Nome que cada clique recebe no painel do Umami. Sai de uma lista fixa ou do destino do link:
// nunca do que a pessoa digitou, nem do texto da tela (que muda com o idioma e pode mostrar dados dela).
const BUTTONS: [selector: string, name: string | null][] = [
  ['[data-relics-close], [data-card-close], [data-vault-close]', null], // fechar janela não interessa
  ['.term-send', 'terminal: enviar'],
  ['[data-term-exit]', 'terminal: sair'],
  ['[data-ghost]', 'cofre: toque na frase'],
  ['[data-vault-form] button', 'cofre: conferir senha'],
  ['.btn-notify', 'aviso de lançamento: enviar'],
  ['[data-freeze]', 'congelar vigilância'],
  ['[data-relics-open]', 'relíquias: abrir lista'],
  ['[data-motto]', 'carimbo de lema'],
  ['[data-fold]', 'abrir dobra'],
  ['[data-retarja], [data-reveal]', 'tarja'],
  ['[data-tune]', 'dial de frequência'],
  ['[data-word]', 'palavra riscada'],
  ['[data-file-no]', 'arquivo zero'],
  ['[data-key], .evno', 'prova: adulterar'],
  ['[data-informant]', 'retrato do autor'],
  ['[data-drawer]', 'gaveta'],
  ['[data-oracle]', 'oráculo'],
  ['[data-comma]', 'vírgula'],
  ['[data-digit]', 'tranca do ano'],
  ['[data-peel]', 'carimbo que descola'],
];

type Clickable = Pick<Element, 'matches' | 'getAttribute'>;

/** null = não conta. Arquivos do cofre ficam de fora: o servidor já conta, e o endereço deles é um bilhete. */
export function clickName(el: Clickable, page: string): string | null {
  const href = el.getAttribute('href');
  if (href === null) {
    const hit = BUTTONS.find(([selector]) => el.matches(selector));
    return hit ? hit[1] : 'outro botão';
  }
  let to: URL;
  try { to = new URL(href, page); } catch { return null; }
  if (to.protocol === 'mailto:') return 'e-mail de contato';
  if (!/^https?:$/.test(to.protocol)) return null;
  if (to.origin !== new URL(page).origin) return `link externo: ${to.hostname.replace(/^www\./, '')}`;
  if (to.pathname.startsWith('/api/')) return null;
  if (to.searchParams.has('terminal')) return 'terminal: reabrir';
  if (to.searchParams.has('lang')) return `idioma: ${to.searchParams.get('lang') === 'en' ? 'en' : 'pt'}`;
  return `link: ${to.pathname}`.slice(0, 50); // limite de nome do Umami
}
