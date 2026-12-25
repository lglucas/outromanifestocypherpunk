// Vitrine: atualiza contador e lista, mostra o cartão do achado e abre a mensagem final com as oito.
import { RELIC_IDS, foundRelics, saveRelic, type RelicId } from './store';

export function initRelics(doc: Document = document): void {
  const box = doc.querySelector<HTMLDialogElement>('[data-relics-box]'), card = doc.querySelector<HTMLElement>('[data-relic-card]');
  if (!box || !card) return;
  const items = JSON.parse(box.dataset.items ?? '{}') as Record<RelicId, { name: string; text: string }>;
  const paint = () => {
    const have = foundRelics();
    doc.querySelectorAll('[data-relics-count]').forEach((el) => { el.textContent = `${have.length}/${RELIC_IDS.length}`; });
    for (const id of have) {
      doc.querySelector(`[data-mark="${id}"]`)?.classList.add('on');
      const li = box.querySelector<HTMLElement>(`[data-relic="${id}"]`)!;
      li.classList.add('on');
      li.querySelector('[data-relic-name]')!.textContent = items[id].name;
      li.querySelector('[data-relic-text]')!.textContent = items[id].text;
    }
    box.querySelector<HTMLElement>('[data-relics-all]')!.hidden = have.length < RELIC_IDS.length;
  };
  doc.addEventListener('livro:reliquia', (e) => {
    const id = (e as CustomEvent<RelicId>).detail, isNew = saveRelic(id);
    paint();
    card.hidden = true;
    card.querySelector('[data-card-name]')!.textContent = items[id].name;
    card.querySelector('[data-card-text]')!.textContent = items[id].text;
    requestAnimationFrame(() => { card.hidden = false; });
    if (isNew && foundRelics().length === RELIC_IDS.length) setTimeout(() => { card.hidden = true; if (!box.open) box.showModal(); }, 9000);
  });
  card.querySelector('[data-card-close]')!.addEventListener('click', () => { card.hidden = true; });
  doc.addEventListener('keydown', (e) => { if (e.key === 'Escape') card.hidden = true; });
  doc.querySelector('[data-relics-open]')!.addEventListener('click', () => { card.hidden = true; box.showModal(); });
  box.querySelector('[data-relics-close]')!.addEventListener('click', () => box.close());
  paint();
}
