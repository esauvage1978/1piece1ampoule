/**
 * Produits du guide « ampoule dimmable ou non » : ASIN déjà présents sur le site (products.ts)
 * et suivis par le relevé automatique (src/data/prix-amazon.json, tâche « Prix central »).
 * Marchés : fr, uk, de, it, es, nl = fiche renvoyée par l'API Amazon (relevé du 02/12/2026).
 * en (amazon.com) et ca (amazon.ca) : aucun relevé API, B09F9MZ4PH (et B07MRBVNWM sur .ca) répondent 404
 * au contrôle HTTP du 02/12/2026, et les trois produits sont prévus pour le 230 V européen
 * (variateur pour boîte d'encastrement française) : aucune carte produit sur ces deux marchés.
 * Caractéristiques : uniquement celles des titres des fiches Amazon et de products.ts.
 */
export const DIMMABLE_ASINS = {
  e27: { asin: 'B09F9MZ4PH', image: '/images/amazon/B09F9MZ4PH.jpg', w: 264, h: 500 },
  gu10: { asin: 'B073FT1QT2', image: '/images/amazon/B073FT1QT2.jpg', w: 500, h: 462 },
  dimmer: { asin: 'B07MRBVNWM', image: '/images/amazon/B07MRBVNWM.jpg', w: 500, h: 500 },
} as const;

export const MARKETS_E27 = ['fr', 'uk', 'de', 'it', 'es', 'nl'] as const;
export const MARKETS_GU10 = ['fr', 'uk', 'de', 'it', 'es', 'nl'] as const;
export const MARKETS_DIMMER = ['fr', 'uk', 'de', 'it', 'es', 'nl'] as const;

export const ILLUSTRATION = {
  src: '/images/illustrations/ampoule-dimmable-variateur-1200.webp',
  srcSmall: '/images/illustrations/ampoule-dimmable-variateur-720.webp',
  width: 1200,
  height: 904,
};
