/**
 * Configuration unique du moteur de recherche Pagefind (8 marchés actifs).
 * Cloisonnement par filtre `market:<locale>` sur le corps indexable du layout.
 */
export type SearchLocale = 'fr' | 'en' | 'uk' | 'ca' | 'de' | 'es' | 'it' | 'nl';

export type PagefindLang = 'fr' | 'en' | 'de' | 'it' | 'es' | 'nl';

export interface SiteSearchConfig {
  locale: SearchLocale;
  path: string;
  pagefindLang: PagefindLang;
  pagefindFilters: { market: SearchLocale };
  title: string;
  description: string;
  heading: string;
  lead: string;
  navLabel: string;
  fullPageLabel: string;
  openLabel: string;
  closeLabel: string;
  dialogTitle: string;
  translations: {
    placeholder: string;
    clear_search: string;
    load_more: string;
    search_label: string;
    filters_label: string;
    zero_results: string;
    many_results: string;
    one_result: string;
    alt_search: string;
    search_suggestion: string;
    searching: string;
  };
}

const pfFr = {
  placeholder: 'Rechercher un guide, un comparatif, un outil…',
  clear_search: 'Effacer',
  load_more: 'Afficher plus de résultats',
  search_label: 'Rechercher sur le site',
  filters_label: 'Filtres',
  zero_results: 'Aucun résultat pour « [SEARCH_TERM] »',
  one_result: '1 résultat pour « [SEARCH_TERM] »',
  many_results: '[COUNT] résultats pour « [SEARCH_TERM] »',
  alt_search: 'Aucun résultat pour « [SEARCH_TERM] ». Résultats pour « [DIFFERENT_TERM] » à la place :',
  search_suggestion: 'Aucun résultat pour « [SEARCH_TERM] ». Essayez plutôt :',
  searching: 'Recherche de « [SEARCH_TERM] »…',
} satisfies SiteSearchConfig['translations'];

const pfEn = {
  placeholder: 'Search guides, comparisons, tools and tutorials…',
  clear_search: 'Clear',
  load_more: 'Load more results',
  search_label: 'Search this site',
  filters_label: 'Filters',
  zero_results: 'No results for "[SEARCH_TERM]"',
  one_result: '1 result for "[SEARCH_TERM]"',
  many_results: '[COUNT] results for "[SEARCH_TERM]"',
  alt_search: 'No results for "[SEARCH_TERM]". Showing results for "[DIFFERENT_TERM]" instead:',
  search_suggestion: 'No results for "[SEARCH_TERM]". Try:',
  searching: 'Searching for "[SEARCH_TERM]"…',
} satisfies SiteSearchConfig['translations'];

const pfDe = {
  placeholder: 'Ratgeber, Vergleich, Werkzeug oder Tutorial suchen…',
  clear_search: 'Löschen',
  load_more: 'Weitere Ergebnisse laden',
  search_label: 'Website durchsuchen',
  filters_label: 'Filter',
  zero_results: 'Keine Ergebnisse für „[SEARCH_TERM]“',
  one_result: '1 Ergebnis für „[SEARCH_TERM]“',
  many_results: '[COUNT] Ergebnisse für „[SEARCH_TERM]“',
  alt_search: 'Keine Ergebnisse für „[SEARCH_TERM]“. Stattdessen Ergebnisse für „[DIFFERENT_TERM]“:',
  search_suggestion: 'Keine Ergebnisse für „[SEARCH_TERM]“. Versuchen Sie:',
  searching: 'Suche nach „[SEARCH_TERM]“…',
} satisfies SiteSearchConfig['translations'];

const pfIt = {
  placeholder: 'Cerca guide, confronti, strumenti o tutorial…',
  clear_search: 'Cancella',
  load_more: 'Mostra altri risultati',
  search_label: 'Cerca nel sito',
  filters_label: 'Filtri',
  zero_results: 'Nessun risultato per «[SEARCH_TERM]»',
  one_result: '1 risultato per «[SEARCH_TERM]»',
  many_results: '[COUNT] risultati per «[SEARCH_TERM]»',
  alt_search: 'Nessun risultato per «[SEARCH_TERM]». Risultati per «[DIFFERENT_TERM]»:',
  search_suggestion: 'Nessun risultato per «[SEARCH_TERM]». Prova:',
  searching: 'Ricerca di «[SEARCH_TERM]»…',
} satisfies SiteSearchConfig['translations'];

const pfEs = {
  placeholder: 'Buscar guías, comparativas, herramientas o tutoriales…',
  clear_search: 'Borrar',
  load_more: 'Cargar más resultados',
  search_label: 'Buscar en el sitio',
  filters_label: 'Filtros',
  zero_results: 'Sin resultados para «[SEARCH_TERM]»',
  one_result: '1 resultado para «[SEARCH_TERM]»',
  many_results: '[COUNT] resultados para «[SEARCH_TERM]»',
  alt_search: 'Sin resultados para «[SEARCH_TERM]». Resultados para «[DIFFERENT_TERM]»:',
  search_suggestion: 'Sin resultados para «[SEARCH_TERM]». Prueba:',
  searching: 'Buscando «[SEARCH_TERM]»…',
} satisfies SiteSearchConfig['translations'];

const pfNl = {
  placeholder: 'Zoek gidsen, vergelijkingen, tools of handleidingen…',
  clear_search: 'Wissen',
  load_more: 'Meer resultaten laden',
  search_label: 'Zoeken op de site',
  filters_label: 'Filters',
  zero_results: 'Geen resultaten voor “[SEARCH_TERM]”',
  one_result: '1 resultaat voor “[SEARCH_TERM]”',
  many_results: '[COUNT] resultaten voor “[SEARCH_TERM]”',
  alt_search: 'Geen resultaten voor “[SEARCH_TERM]”. Resultaten voor “[DIFFERENT_TERM]”:',
  search_suggestion: 'Geen resultaten voor “[SEARCH_TERM]”. Probeer:',
  searching: 'Zoeken naar “[SEARCH_TERM]”…',
} satisfies SiteSearchConfig['translations'];

export const SITE_SEARCH: Record<SearchLocale, SiteSearchConfig> = {
  fr: {
    locale: 'fr',
    path: '/recherche/',
    pagefindLang: 'fr',
    pagefindFilters: { market: 'fr' },
    title: 'Recherche — Choisir son ampoule',
    description: 'Recherchez guides, comparatifs, outils et conseils LED sur 1 pièce 1 ampoule.',
    heading: 'Rechercher sur le site',
    lead: 'Tapez un mot-clé : pièce, culot, lumen, Kelvin, variateur, code erreur, marque…',
    navLabel: 'Recherche',
    fullPageLabel: 'Ouvrir la page de recherche complète',
    openLabel: 'Ouvrir la recherche',
    closeLabel: 'Fermer la recherche',
    dialogTitle: 'Recherche sur le site',
    translations: pfFr,
  },
  en: {
    locale: 'en',
    path: '/en/search/',
    pagefindLang: 'en',
    pagefindFilters: { market: 'en' },
    title: 'Search — Choisir son ampoule',
    description: 'Search bulb guides, comparisons, configurators and troubleshooting on 1 pièce 1 ampoule.',
    heading: 'Search the site',
    lead: 'Enter a keyword: room, base type, lumens, Kelvin, dimmer, error code, brand…',
    navLabel: 'Search',
    fullPageLabel: 'Open full search page',
    openLabel: 'Open search',
    closeLabel: 'Close search',
    dialogTitle: 'Search the site',
    translations: pfEn,
  },
  uk: {
    locale: 'uk',
    path: '/uk/search/',
    pagefindLang: 'en',
    pagefindFilters: { market: 'uk' },
    title: 'Search — Choisir son ampoule (UK)',
    description: 'Search lighting guides, comparisons and tools on 1 pièce 1 ampoule (UK).',
    heading: 'Search the site',
    lead: 'Enter a keyword: room, bulb base, lumens, colour temperature, dimmer, error code…',
    navLabel: 'Search',
    fullPageLabel: 'Open full search page',
    openLabel: 'Open search',
    closeLabel: 'Close search',
    dialogTitle: 'Search the site (UK)',
    translations: pfEn,
  },
  ca: {
    locale: 'ca',
    path: '/ca/search/',
    pagefindLang: 'en',
    pagefindFilters: { market: 'ca' },
    title: 'Search — Choisir son ampoule (Canada)',
    description: 'Search lighting guides, comparisons and tools on 1 pièce 1 ampoule (Canada).',
    heading: 'Search the site',
    lead: 'Enter a keyword: room, bulb base, lumens, color temperature, dimmer, error code…',
    navLabel: 'Search',
    fullPageLabel: 'Open full search page',
    openLabel: 'Open search',
    closeLabel: 'Close search',
    dialogTitle: 'Search the site (Canada)',
    translations: pfEn,
  },
  de: {
    locale: 'de',
    path: '/de/suche/',
    pagefindLang: 'de',
    pagefindFilters: { market: 'de' },
    title: 'Suche — Choisir son ampoule',
    description: 'Ratgeber, Vergleiche, Werkzeuge und Fehlercodes zu LED-Beleuchtung durchsuchen.',
    heading: 'Website durchsuchen',
    lead: 'Stichwort eingeben: Raum, Sockel, Lumen, Kelvin, Dimmer, Fehlercode, Marke…',
    navLabel: 'Suche',
    fullPageLabel: 'Vollständige Suchseite öffnen',
    openLabel: 'Suche öffnen',
    closeLabel: 'Suche schließen',
    dialogTitle: 'Auf der Website suchen',
    translations: pfDe,
  },
  it: {
    locale: 'it',
    path: '/it/cerca/',
    pagefindLang: 'it',
    pagefindFilters: { market: 'it' },
    title: 'Cerca — Choisir son ampoule',
    description: 'Cerca guide, confronti, strumenti e codici errore sull’illuminazione LED.',
    heading: 'Cerca nel sito',
    lead: 'Inserisci una parola chiave: stanza, attacco, lumen, Kelvin, dimmer, codice errore…',
    navLabel: 'Cerca',
    fullPageLabel: 'Apri la pagina di ricerca completa',
    openLabel: 'Apri la ricerca',
    closeLabel: 'Chiudi la ricerca',
    dialogTitle: 'Cerca nel sito',
    translations: pfIt,
  },
  es: {
    locale: 'es',
    path: '/es/buscar/',
    pagefindLang: 'es',
    pagefindFilters: { market: 'es' },
    title: 'Buscar — Choisir son ampoule',
    description: 'Busca guías, comparativas, herramientas y códigos de error sobre iluminación LED.',
    heading: 'Buscar en el sitio',
    lead: 'Escribe una palabra clave: estancia, casquillo, lúmenes, Kelvin, regulador, código de error…',
    navLabel: 'Buscar',
    fullPageLabel: 'Abrir la página de búsqueda completa',
    openLabel: 'Abrir búsqueda',
    closeLabel: 'Cerrar búsqueda',
    dialogTitle: 'Buscar en el sitio',
    translations: pfEs,
  },
  nl: {
    locale: 'nl',
    path: '/nl/zoeken/',
    pagefindLang: 'nl',
    pagefindFilters: { market: 'nl' },
    title: 'Zoeken — Choisir son ampoule',
    description: 'Zoek gidsen, vergelijkingen, tools en foutcodes over LED-verlichting.',
    heading: 'Zoeken op de site',
    lead: 'Voer een trefwoord in: ruimte, fitting, lumen, Kelvin, dimmer, foutcode, merk…',
    navLabel: 'Zoeken',
    fullPageLabel: 'Volledige zoekpagina openen',
    openLabel: 'Zoeken openen',
    closeLabel: 'Zoeken sluiten',
    dialogTitle: 'Zoeken op de site',
    translations: pfNl,
  },
};

export const SEARCH_PAGE_PATHS: readonly string[] = Object.values(SITE_SEARCH).map((c) => c.path);

const SEARCH_PATH_SET = new Set<string>(SEARCH_PAGE_PATHS);

function normPath(pathname: string): string {
  const clean = pathname.split(/[?#]/)[0] || '/';
  let p = clean.startsWith('/') ? clean : `/${clean}`;
  if (p !== '/' && !p.endsWith('/')) p += '/';
  return p;
}

export function searchLocaleFromPath(pathname: string): SearchLocale {
  const p = normPath(pathname);
  for (const loc of ['uk', 'ca', 'nl', 'de', 'it', 'es', 'en'] as const) {
    if (p === `/${loc}/` || p.startsWith(`/${loc}/`)) return loc;
  }
  return 'fr';
}

export function isSearchPagePath(pathname: string): boolean {
  return SEARCH_PATH_SET.has(normPath(pathname));
}

export function siteSearchConfig(localeOrPath: string): SiteSearchConfig {
  const key = localeOrPath as SearchLocale;
  if (key in SITE_SEARCH) return SITE_SEARCH[key];
  return SITE_SEARCH[searchLocaleFromPath(localeOrPath)];
}