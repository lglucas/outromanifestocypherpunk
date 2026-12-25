// Conta cliques no mesmo Umami das visitas. Ele já respeita o "Não me rastreie"; bloqueado, nada acontece.
import { clickName } from './click-name';

interface Tracker { track: (name: string) => unknown }

export function initClicks(doc: Document = document): void {
  // Captura: conta mesmo que outro script pare o clique antes de ele chegar ao documento.
  doc.addEventListener('click', (e) => {
    const el = e.target instanceof Element ? e.target.closest('a[href], button') : null;
    const name = el && clickName(el, location.href);
    if (name) (window as { umami?: Tracker }).umami?.track(name);
  }, true);
}
