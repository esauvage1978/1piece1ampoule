/**
 * Articles branchés sur le gabarit « guide pilote » (nouveau visuel, 02/12/2026).
 * FR : par slug d'article ; autres langues : par chemin public complet.
 */
import type { PiloteGuide, PiloteMarket } from './types';
import { DIMMABLE_FR } from './ampoule-dimmable/fr';
import { DIMMABLE_EN } from './ampoule-dimmable/en';
import { DIMMABLE_DE } from './ampoule-dimmable/de';
import { DIMMABLE_NL } from './ampoule-dimmable/nl';
import { DIMMABLE_ES } from './ampoule-dimmable/es';
import { DIMMABLE_IT } from './ampoule-dimmable/it';

export const GUIDE_PILOTE_FR: Record<string, PiloteGuide> = {
  'ampoule-dimmable-ou-non': DIMMABLE_FR,
};

/** Variante anglaise pour un marché : fil d'Ariane et liens internes vers /uk/ ou /ca/. */
function enFor(prefix: 'uk' | 'ca'): PiloteGuide {
  const swap = (s: string) => s.replace(/(href=")\/en\//g, `$1/${prefix}/`);
  const swapHref = (h: string) => h.replace(/^\/en(\/|$)/, `/${prefix}$1`);
  return {
    ...DIMMABLE_EN,
    breadcrumb: DIMMABLE_EN.breadcrumb.map((c) => ({ ...c, href: c.href ? swapHref(c.href) : undefined })),
    answer: { ...DIMMABLE_EN.answer, html: swap(DIMMABLE_EN.answer.html) },
    points: DIMMABLE_EN.points.map((p) => ({ ...p, text: swap(p.text) })),
    proseHtml: DIMMABLE_EN.proseHtml ? swap(DIMMABLE_EN.proseHtml) : undefined,
    faq: DIMMABLE_EN.faq.map((f) => ({ ...f, aHtml: swap(f.aHtml) })),
    readAlso: DIMMABLE_EN.readAlso.map((r) => ({ ...r, href: swapHref(r.href) })),
    ui: {
      ...DIMMABLE_EN.ui,
      aboutHref: swapHref(DIMMABLE_EN.ui.aboutHref),
      colPrice: prefix === 'uk' ? 'Amazon.co.uk price' : 'Amazon.ca',
      priceNote: prefix === 'uk' ? 'Amazon.co.uk prices checked automatically on' : DIMMABLE_EN.ui.priceNote,
      disclosureHtml: swap(DIMMABLE_EN.ui.disclosureHtml),
      dateLocale: prefix === 'uk' ? 'en-GB' : 'en-CA',
    },
  };
}

export const GUIDE_PILOTE_BY_PATH: Record<string, { guide: PiloteGuide; market: PiloteMarket }> = {
  '/en/articles/dimmable-or-non-dimmable-bulb/': { guide: DIMMABLE_EN, market: 'en' },
  '/uk/articles/dimmable-or-non-dimmable-bulb/': { guide: enFor('uk'), market: 'uk' },
  '/ca/articles/dimmable-or-non-dimmable-bulb/': { guide: enFor('ca'), market: 'ca' },
  '/de/artikel/dimmbare-oder-nicht-dimmbare-lampe/': { guide: DIMMABLE_DE, market: 'de' },
  '/nl/artikelen/dimbare-of-niet-dimbare-lamp/': { guide: DIMMABLE_NL, market: 'nl' },
  '/es/articulos/bombilla-regulable-o-no/': { guide: DIMMABLE_ES, market: 'es' },
  '/it/articoli/lampadina-dimmerabile-o-no/': { guide: DIMMABLE_IT, market: 'it' },
};

export function piloteFaqSchema(guide: PiloteGuide) {
  const strip = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: strip(f.aHtml) } })),
  };
}

export function piloteMinutes(guide: PiloteGuide) {
  const words = JSON.stringify(guide).replace(/<[^>]+>/g, ' ').split(/\s+/).length;
  return Math.max(3, Math.round((words * 0.8) / 220));
}
