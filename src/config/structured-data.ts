// Dados estruturados (schema.org) do livro e do autor, por idioma. Só fatos que a página também mostra.
// A pessoa usa o mesmo @id do site do escritório: os buscadores entendem que é uma só.
import { AUTHOR_LINKS } from './author-links';
import { AMAZON_URL, LAUNCH_DATE } from './links';
import { pathFor, type Lang, type RouteKey } from '../i18n/routes';
import { t } from '../i18n/ui';

const SITE = 'https://outromanifesto.space';
const PERSON_ID = `${AUTHOR_LINKS.office}/#lucas-lopes-galvao`;
const OFFICE_ID = `${AUTHOR_LINKS.office}/#organization`;

const abs = (key: RouteKey, lang: Lang) => new URL(pathFor(key, lang), SITE).href;
const bookId = (lang: Lang) => `${abs('book', lang)}#book`;
const inLanguage = (lang: Lang) => (lang === 'en' ? 'en' : 'pt-BR');

const TEXT = {
  pt: {
    job: ['Advogado', 'Programador'],
    person: 'Advogado e programador, mestre em Direito Europeu e Alemão. Autor de "O Outro Manifesto Cypherpunk".',
    about: ['Privacidade', 'Vigilância', 'Criptografia', 'Bitcoin', 'Blockchain', 'Inteligência artificial', 'LGPD'],
  },
  en: {
    job: ['Lawyer', 'Programmer'],
    person: 'Lawyer and programmer with a master’s in European and German Law. Author of "The Other Cypherpunk Manifesto".',
    about: ['Privacy', 'Surveillance', 'Cryptography', 'Bitcoin', 'Blockchain', 'Artificial intelligence', 'GDPR'],
  },
} as const;

export function person(lang: Lang) {
  return {
    '@type': 'Person', '@id': PERSON_ID, name: 'Lucas Lopes Galvão',
    jobTitle: TEXT[lang].job, description: TEXT[lang].person, url: abs('author', lang),
    alumniOf: ['UFRGS', 'PUCRS'].map((name) => ({ '@type': 'CollegeOrUniversity', name })),
    worksFor: { '@type': 'LegalService', '@id': OFFICE_ID, name: 'Lopes Galvão Advogados', url: AUTHOR_LINKS.office },
    sameAs: [AUTHOR_LINKS.site, AUTHOR_LINKS.linkedin, AUTHOR_LINKS.github],
  };
}

export function book(lang: Lang, launched: boolean) {
  const buy = AMAZON_URL[lang];
  const asin = buy?.split('/').pop();
  const other: Lang = lang === 'en' ? 'pt' : 'en';
  return {
    '@type': 'Book', '@id': bookId(lang), name: t(lang).siteTitle, alternativeHeadline: t(lang).siteTagline,
    url: abs('book', lang), image: `${SITE}/capa/capa-2027-${lang}-800.webp`,
    author: { '@id': PERSON_ID }, inLanguage: inLanguage(lang), about: TEXT[lang].about,
    bookFormat: 'https://schema.org/EBook', datePublished: LAUNCH_DATE, isAccessibleForFree: false,
    // O original é o português; o inglês é a tradução.
    [lang === 'en' ? 'translationOfWork' : 'workTranslation']: {
      '@type': 'Book', '@id': bookId(other), name: t(other).siteTitle, inLanguage: inLanguage(other),
    },
    ...(buy && {
      identifier: { '@type': 'PropertyValue', propertyID: 'ASIN', value: asin },
      offers: {
        '@type': 'Offer', url: buy, availabilityStarts: LAUNCH_DATE,
        availability: `https://schema.org/${launched ? 'InStock' : 'PreOrder'}`,
      },
    }),
  };
}

/** Bloco JSON-LD de cada página. */
export function jsonLd(key: 'home' | 'book' | 'author', lang: Lang, launched: boolean): Record<string, unknown> {
  const graph: Record<string, unknown>[] = [person(lang)];
  if (key !== 'author') graph.unshift(book(lang, launched));
  if (key === 'home') {
    graph.unshift({
      '@type': 'WebSite', '@id': `${abs('home', lang)}#website`, name: t(lang).siteTitle,
      url: abs('home', lang), inLanguage: inLanguage(lang), author: { '@id': PERSON_ID },
    });
  }
  if (key === 'author') {
    graph.unshift({
      '@type': 'ProfilePage', '@id': `${abs('author', lang)}#page`, url: abs('author', lang),
      inLanguage: inLanguage(lang), mainEntity: { '@id': PERSON_ID },
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
