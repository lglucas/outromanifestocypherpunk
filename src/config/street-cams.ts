// Câmeras de rua da "captura automática". Só câmeras oficiais, publicadas pelo próprio dono e com reuso permitido.
// Trocar um lugar = mudar esta lista. A página nunca fala com a fonte: quem busca o vídeo é o nosso servidor.
import type { Lang } from '../i18n/routes';

export interface StreetCam {
  id: string;
  src: string;
  place: Record<Lang, string>;
  credit: string;
  tz: string;
}

const TFL = 'https://s3-eu-west-1.amazonaws.com/jamcams.tfl.gov.uk';
const CREDIT_TFL = 'Powered by TfL Open Data';

export const STREET_CAMS: readonly StreetCam[] = [
  { id: 'oxford', src: `${TFL}/00001.08858.mp4`, place: { pt: 'Londres · Oxford Street', en: 'London · Oxford Street' }, credit: CREDIT_TFL, tz: 'Europe/London' },
  { id: 'regent', src: `${TFL}/00001.07451.mp4`, place: { pt: 'Londres · Regent Street', en: 'London · Regent Street' }, credit: CREDIT_TFL, tz: 'Europe/London' },
  { id: 'trafalgar', src: `${TFL}/00001.06502.mp4`, place: { pt: 'Londres · Trafalgar Square', en: 'London · Trafalgar Square' }, credit: CREDIT_TFL, tz: 'Europe/London' },
];
