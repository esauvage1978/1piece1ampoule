/**
 * Rubriques « Lampes torches et frontales » et « Éclairage des vans aménagés » (05/12/2026).
 * Gabarit commun : guide pilote de la PR #32 (structure robot-educatif.info), charte 1piece1ampoule.fr.
 * Produits : ASIN vendus sur Amazon.fr, photo de la fiche Amazon (public/images/amazon/ASIN.jpg),
 * caractéristiques reprises des titres et des points clés des fiches (contrôle du 05/12/2026).
 * Aucun prix saisi ici : le relevé central (C:\grokbot\affiliate\prix-central) alimente src/data/prix-amazon.json.
 */
import type { PiloteGuide, PiloteProduct, PiloteUi } from '../guide-pilote/types';

export const UI_FR: PiloteUi = {
  home: 'Accueil',
  crumbAria: 'Fil d’Ariane',
  by: 'Par',
  aboutHref: '/a-propos/',
  updated: 'Mis à jour le',
  minRead: 'min de lecture',
  toc: 'Sommaire',
  forWho: 'Pour qui ?',
  strengths: 'Les points forts',
  toKnow: 'À savoir',
  on: 'sur',
  checked: 'Prix relevé le',
  seeOffer: 'Voir l’offre sur Amazon',
  seePrice: 'Voir le prix sur Amazon',
  affiliate: 'Lien affilié',
  colProduct: 'Produit',
  colType: 'Type',
  colSpecs: 'Caractéristiques annoncées',
  colUse: 'Pour quel usage',
  colPrice: 'Prix Amazon.fr',
  priceNote: 'Prix Amazon.fr relevés automatiquement le',
  disclosureHtml:
    'Liens affiliés : une commission peut nous être versée, sans surcoût pour vous. <a href="/affiliation-amazon/">Notre politique d’affiliation</a>.',
  dateLocale: 'fr-FR',
};

/** Illustration d'ambiance générée dans le Canva du compte Emmanuel Sauvage (webp 1200 et 720 px). */
export function illu(name: string, alt: string, caption: string) {
  return {
    src: `/images/illustrations/${name}-1200.webp`,
    srcSmall: `/images/illustrations/${name}-720.webp`,
    width: 1200,
    height: 904,
    alt,
    caption: `${caption} Illustration : Emmanuel Sauvage (Canva).`,
  };
}

/** Fiche produit : photo de la fiche Amazon.fr, marché fr uniquement (pages en français). */
export function produit(p: Omit<PiloteProduct, 'markets' | 'image'> & { image?: string }): PiloteProduct {
  return { ...p, markets: ['fr'], image: p.image ?? `/images/amazon/${p.asin}.jpg` };
}

export type RubriqueId = 'lampes-torches' | 'eclairage-van';

export interface RubriquePage {
  rubrique: RubriqueId;
  /** Chemin public complet, avec / final. */
  path: string;
  /** Segment d'URL sous le hub ('' pour le hub). */
  slug: string;
  title: string;
  description: string;
  /** Libellé court pour les cartes et le fil d'Ariane. */
  short: string;
  /** Marques des produits (liens vers les fiches marques existantes). */
  brands: string[];
  guide: PiloteGuide;
}

/** Site partenaire pour le solaire et les batteries de van (URL contrôlées en HTTP 200 le 05/12/2026). */
export const WB = 'https://wattbalcon.fr';

/** Test Imalent GR35 : page phare de la rubrique torches (lampe non vendue sur Amazon.fr). */
export const GR35_TEST = '/tests/imalent-gr35/';
export const GR35_BUY =
  'https://www.awin1.com/cread.php?awinmid=94223&awinaffid=3127458&ued=https%3A%2F%2Fwww.imalentstore.com%2Fproducts%2Fimalent-gr35-4-in-1-edc-flashlight';

/** Carte de navigation (hubs et blocs « nos guides »). */
export function card(href: string, title: string, text: string, image: string) {
  return `<li><a class="gp1-readalso__card" href="${href}"><img class="gp1-readalso__img" src="${image}" alt="${title}" width="400" height="210" loading="lazy" decoding="async" /><span class="gp1-readalso__title">${title}</span><span class="gp1-readalso__text">${text}</span></a></li>`;
}
