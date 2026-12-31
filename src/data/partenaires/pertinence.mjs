import { PUBLIES, PREFIX } from './registre.mjs';

/**
 * Source unique : correspondance thème éditorial -> slugs de partenaires publiés (PARTENAIRES.md)
 * ayant un lien d'affiliation actif (bouton non vide) et vendant réellement des produits liés au sujet.
 * Aucun lien n'est inventé : tout vient de PUBLIES et PREFIX.
 * Les listes sont définies par marché de page (fr, en, uk, ca, de, nl, es, it) : un partenaire
 * ne s'affiche que sur le marché qu'il dessert (pas de boutique AT/CH/BE sur DE ou NL,
 * pas de boutique britannique ni américaine sur /ca/, pas d'enseigne généraliste hors sujet).
 */
export const THEMES_PARTENAIRES = {
  'accueil-eclairage': {
    fr: ['luminaire-fr', 'osram-homelighting-fr', 'manomano-fr', '2echoix'],
    en: ['lights-co-uk', 'lightbulbs-direct', 'simply-led', 'house-of-lamps-us'],
    uk: ['lights-co-uk', 'lightbulbs-direct', 'simply-led'],
    ca: ['starlight-lighting'],
    de: ['lampenwelt-de'],
    nl: ['lampen24-nl', 'besselink-licht'],
    es: ['lampara-es', 'shelly-es'],
    it: ['lampade-it'],
  },
  'outils-eclairage': {
    fr: ['manomano-fr', 'luminaire-fr', 'osram-homelighting-fr'],
    en: ['lightbulbs-direct', 'lights-co-uk', 'simply-led'],
    uk: ['lightbulbs-direct', 'lights-co-uk', 'simply-led'],
    ca: ['starlight-lighting'],
    de: ['lampenwelt-de'],
    nl: ['lampen24-nl', 'besselink-licht'],
    es: ['lampara-es'],
    it: ['lampade-it'],
  },
  'accessoires-eclairage': {
    fr: ['luminaire-fr', 'osram-homelighting-fr', 'manomano-fr', 'tessan', '2echoix'],
    en: ['lights-co-uk', 'lightbulbs-direct', 'simply-led', 'shelly-uk', 'tessan'],
    uk: ['lights-co-uk', 'lightbulbs-direct', 'simply-led', 'shelly-uk', 'tessan'],
    ca: ['starlight-lighting', 'tessan'],
    de: ['lampenwelt-de', 'getgoods-de', 'tessan'],
    nl: ['lampen24-nl', 'besselink-licht', 'tessan'],
    es: ['lampara-es', 'shelly-es', 'tessan'],
    it: ['lampade-it', 'tessan'],
  },
  'guirlandes-reparation': {
    fr: ['luminaire-fr', 'manomano-fr'],
    en: ['lights-co-uk'],
    uk: ['lights-co-uk'],
    ca: ['starlight-lighting'],
    de: ['lampenwelt-de'],
    nl: ['lampen24-nl'],
    es: ['lampara-es'],
    it: ['lampade-it'],
  },
  'guirlandes-exterieur': {
    fr: ['luminaire-fr', 'manomano-fr', 'tessan'],
    en: ['lights-co-uk', 'tessan', 'shelly-uk'],
    uk: ['lights-co-uk', 'tessan', 'shelly-uk'],
    ca: ['starlight-lighting', 'tessan'],
    de: ['lampenwelt-de', 'tessan'],
    nl: ['lampen24-nl', 'tessan'],
    es: ['lampara-es', 'tessan'],
    it: ['lampade-it', 'tessan'],
  },
  'ampoules-four-frigo': {
    fr: ['osram-homelighting-fr', 'luminaire-fr', 'manomano-fr'],
    en: ['lightbulbs-direct', 'simply-led', 'lights-co-uk'],
    uk: ['lightbulbs-direct', 'simply-led', 'lights-co-uk'],
    ca: ['starlight-lighting'],
    de: ['lampenwelt-de'],
    nl: ['lampen24-nl', 'besselink-licht'],
    es: ['lampara-es'],
    it: ['lampade-it'],
  },
  'ampoules-crepusculaires': {
    fr: ['osram-homelighting-fr', 'luminaire-fr', 'manomano-fr'],
    en: ['lightbulbs-direct', 'lights-co-uk', 'simply-led'],
    uk: ['lightbulbs-direct', 'lights-co-uk', 'simply-led'],
    ca: ['starlight-lighting'],
    de: ['lampenwelt-de'],
    nl: ['lampen24-nl', 'besselink-licht'],
    es: ['lampara-es'],
    it: ['lampade-it'],
  },
  'lampe-detecteur-sans-fil': {
    fr: ['luminaire-fr', 'osram-homelighting-fr', 'manomano-fr', '2echoix'],
    en: ['lights-co-uk', 'lightbulbs-direct', 'lights-4-living', 'lighting-go-uk'],
    uk: ['lights-co-uk', 'lightbulbs-direct', 'lights-4-living', 'lighting-go-uk'],
    ca: ['starlight-lighting'],
    de: ['lampenwelt-de'],
    nl: ['lampen24-nl', 'besselink-licht'],
    es: ['lampara-es'],
    it: ['lampade-it'],
  },
  'spots-gu10-gu53': {
    fr: ['osram-homelighting-fr', 'luminaire-fr', 'manomano-fr'],
    en: ['lightbulbs-direct', 'simply-led', 'lights-co-uk', 'lights-4-living'],
    uk: ['lightbulbs-direct', 'simply-led', 'lights-co-uk', 'lights-4-living'],
    ca: ['starlight-lighting'],
    de: ['lampenwelt-de'],
    nl: ['lampen24-nl'],
    es: ['lampara-es'],
    it: ['lampade-it'],
  },
  'ampoules-dimmables': {
    fr: ['osram-homelighting-fr', 'luminaire-fr', 'manomano-fr'],
    en: ['lightbulbs-direct', 'simply-led', 'lights-co-uk', 'shelly-uk'],
    uk: ['lightbulbs-direct', 'simply-led', 'lights-co-uk', 'shelly-uk'],
    ca: ['starlight-lighting'],
    de: ['lampenwelt-de'],
    nl: ['lampen24-nl', 'besselink-licht'],
    es: ['lampara-es', 'shelly-es'],
    it: ['lampade-it'],
  },
};

/** Correspondance chemin (sans préfixe de langue) -> thème partenaire (source unique). */
export const THEME_BY_PATH = {
  '/tutoriels/reparer-guirlande-led-partie-eteinte/': 'guirlandes-reparation',
  '/en/tutorials/fix-led-fairy-lights-section-out/': 'guirlandes-reparation',
  '/tutoriels/programmer-guirlande-lumineuse-exterieure/': 'guirlandes-exterieur',
  '/en/tutorials/outdoor-christmas-lights-timer-dusk-smart-plug/': 'guirlandes-exterieur',
  '/articles/ampoule-four-frigo/': 'ampoules-four-frigo',
  '/en/articles/oven-fridge-bulb/': 'ampoules-four-frigo',
  '/de/artikel/backofen-kuehlschrank-lampe/': 'ampoules-four-frigo',
  '/es/articulos/bombilla-horno-nevera/': 'ampoules-four-frigo',
  '/it/articoli/lampadina-forno-frigo/': 'ampoules-four-frigo',
  '/nl/artikelen/oven-koelkast-lamp/': 'ampoules-four-frigo',
  '/articles/ampoule-crepusculaire/': 'ampoules-crepusculaires',
  '/en/articles/dusk-to-dawn-bulb/': 'ampoules-crepusculaires',
  '/de/artikel/daemmerungslampe/': 'ampoules-crepusculaires',
  '/es/articulos/bombilla-crepusculo/': 'ampoules-crepusculaires',
  '/it/articoli/lampadina-creatore/': 'ampoules-crepusculaires',
  '/nl/artikelen/schemerlamp/': 'ampoules-crepusculaires',
  '/meilleur/meilleure-lampe-detecteur-sans-fil/': 'lampe-detecteur-sans-fil',
  '/en/best/rechargeable-motion-sensor-light/': 'lampe-detecteur-sans-fil',
  '/de/vergleiche/sensor/': 'lampe-detecteur-sans-fil',
  '/es/comparativas/sensor/': 'lampe-detecteur-sans-fil',
  '/it/confronti/sensor/': 'lampe-detecteur-sans-fil',
  '/nl/vergelijkingen/sensor/': 'lampe-detecteur-sans-fil',
  '/articles/gu10-ou-gu5-3/': 'spots-gu10-gu53',
  '/en/articles/gu10-or-gu5-3/': 'spots-gu10-gu53',
  '/articles/ampoule-dimmable-ou-non/': 'ampoules-dimmables',
  '/en/articles/dimmable-or-non-dimmable-bulb/': 'ampoules-dimmables',
  '/de/artikel/dimmbare-oder-nicht-dimmbare-lampe/': 'ampoules-dimmables',
  '/es/articulos/bombilla-regulable-o-no/': 'ampoules-dimmables',
  '/it/articoli/lampadina-dimmerabile-o-no/': 'ampoules-dimmables',
  '/nl/artikelen/dimbare-of-niet-dimbare-lamp/': 'ampoules-dimmables',
};

/** Préfixe des fiches partenaires par marché de page (uk et ca ont leurs propres routes). */
const FICHE_PREFIX = {
  ...PREFIX,
  uk: '/uk/partners/',
  ca: '/ca/partners/',
};

const BY_SLUG = new Map(PUBLIES.filter((p) => !p.amazon && p.bouton).map((p) => [p.slug, p]));

/** Marché réel de la page : uk et ca restent distincts de en. */
export function marcheDe(lang = 'fr') {
  return FICHE_PREFIX[lang] ? lang : 'fr';
}

/** Langue d'affichage : uk et ca utilisent les libellés anglais. */
export function normLang(lang = 'fr') {
  if (lang === 'uk' || lang === 'ca') return 'en';
  return PREFIX[lang] ? lang : 'fr';
}

export function themePourChemin(pathname) {
  const n = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const normalized = n.replace(/^\/(uk|ca)\//, '/en/');
  return THEME_BY_PATH[normalized] || '';
}

export function partenairesPourTheme(theme, lang = 'fr') {
  const marche = marcheDe(lang);
  const slugs = THEMES_PARTENAIRES[theme]?.[marche] || [];
  const prefix = FICHE_PREFIX[marche];
  return slugs
    .map((s) => BY_SLUG.get(s))
    .filter(Boolean)
    .map((p) => ({
      slug: p.slug,
      nom: p.nom,
      bouton: p.bouton,
      ficheHref: `${prefix}${p.slug}/`,
    }));
}

