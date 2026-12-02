/**
 * Gabarit « guide pilote » (nouveau visuel du 02/12/2026), repris de la structure des guides
 * d'achat de robot-educatif.info (« Quel robot choisir pour un enfant de 5 ans ») avec la charte
 * de 1piece1ampoule.fr : réponse en 30 secondes, points à vérifier, fiches produits, tableau
 * comparatif avec prix Amazon relevés, boutiques partenaires, guide détaillé, FAQ, À lire aussi.
 * Les prix ne sont jamais saisis ici : ils viennent de src/data/prix-amazon.json (relevé automatique).
 */
export type PiloteLang = 'fr' | 'en' | 'de' | 'nl' | 'es' | 'it';
/** Marché Amazon de la page (uk et ca réutilisent le texte anglais). */
export type PiloteMarket = 'fr' | 'en' | 'uk' | 'ca' | 'de' | 'nl' | 'es' | 'it';
export type PiloteIcon = 'logo' | 'dimmer' | 'load' | 'need' | 'bolt' | 'arrow';

export interface PilotePoint {
  icon: PiloteIcon;
  title: string;
  text: string;
}

export interface PiloteProduct {
  id: string;
  /** ASIN de la fiche /dp/ ; le lien est construit avec le tag du marché de la page. */
  asin: string;
  /** Marchés Amazon où la fiche existe (relevé API ou contrôle de la fiche). Hors liste : carte masquée. */
  markets: PiloteMarket[];
  name: string;
  kicker: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  /** Colonnes du tableau comparatif */
  type: string;
  specs: string;
  use: string;
  forWho: string;
  strengths: string;
  toKnow: string;
}

export interface PiloteFaq {
  q: string;
  aHtml: string;
}

export interface PiloteReadAlso {
  title: string;
  href: string;
  text: string;
  image?: string;
}

export interface PiloteUi {
  home: string;
  crumbAria: string;
  by: string;
  aboutHref: string;
  updated: string;
  minRead: string;
  toc: string;
  forWho: string;
  strengths: string;
  toKnow: string;
  on: string;
  checked: string;
  seeOffer: string;
  seePrice: string;
  affiliate: string;
  colProduct: string;
  colType: string;
  colSpecs: string;
  colUse: string;
  colPrice: string;
  priceNote: string;
  disclosureHtml: string;
  dateLocale: string;
}

export interface PiloteGuide {
  lang: PiloteLang;
  breadcrumb: { label: string; href?: string }[];
  kicker: string;
  h1: string;
  lede: string;
  authorRole: string;
  illustration: { src: string; srcSmall: string; width: number; height: number; alt: string; caption: string };
  answer: { title: string; html: string; ctaLabel: string };
  pointsTitle: string;
  pointsIntro: string;
  points: PilotePoint[];
  productsTitle: string;
  productsIntro: string;
  products: PiloteProduct[];
  /** Texte affiché à la place des fiches quand aucun produit n'est vendu sur le marché de la page. */
  noProductsHtml?: string;
  compareTitle: string;
  compareIntro: string;
  /** Texte long (langues autres que le français ; le français vient du Markdown). Titres h2 avec id. */
  proseHtml?: string;
  proseToc?: { id: string; label: string }[];
  faqTitle: string;
  faq: PiloteFaq[];
  readAlsoTitle: string;
  readAlso: PiloteReadAlso[];
  ui: PiloteUi;
}
