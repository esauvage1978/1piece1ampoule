/**
 * Filtres communs page Baisses de prix (build Astro + navigateur).
 * Pays, seuil 10 %, thème : voir regles.mjs / baisses.js.
 */

export const BAISSES_SEUIL_RATIO = 0.1;

const LANG_PAR_PAYS = { FR: 'fr', DE: 'de', IT: 'it', ES: 'es', NL: 'nl', UK: 'en', CA: 'en', US: 'en' };
const PAGES_FALLBACK_EU = new Set(['FR', 'DE', 'IT', 'ES', 'NL']);
const PAYS_INTERDITS = new Set(['BE', 'AT', 'CH']);

/** geo URL (meta.mjs) → code pays affiché (data-pays). */
export function paysDeGeo(geo) {
  const map = { fr: 'FR', de: 'DE', it: 'IT', es: 'ES', nl: 'NL', uk: 'UK', ca: 'CA', en: 'US' };
  return map[geo] || 'FR';
}

export function destinationDeHref(href) {
  const s = String(href || '').trim();
  if (!s) return '';
  try {
    const u = new URL(s);
    if (/\.awin1\.com$/i.test(u.hostname) || /\.awin\.com$/i.test(u.hostname)) {
      return u.searchParams.get('ued') || '';
    }
    return s;
  } catch {
    return '';
  }
}

export function paysDepuisProgramme(nom) {
  const s = String(nom || '').trim();
  if (!s) return '';
  if (/\bcanada\b/i.test(s)) return 'CA';
  if (/\(US\)/i.test(s) || /\bUSA\b/.test(s)) return 'US';
  const codes = s.match(/\b(FR|DE|IT|ES|NL|BE|AT|CH|UK|US)\b/gi);
  if (codes?.length) return codes[codes.length - 1].toUpperCase();
  return '';
}

export function paysDepuisDomaine(url) {
  let host = '';
  try {
    host = new URL(String(url)).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return '';
  }
  if (!host) return '';
  if (host.endsWith('.co.uk') || host === 'co.uk') return 'UK';
  const sub = host.split('.')[0];
  if (sub === 'us') return 'US';
  if (sub === 'uk') return 'UK';
  if (sub === 'fr') return 'FR';
  if (sub === 'de') return 'DE';
  if (sub === 'it') return 'IT';
  if (sub === 'es') return 'ES';
  if (sub === 'nl') return 'NL';
  const tld = host.split('.').pop();
  const parTld = { fr: 'FR', de: 'DE', it: 'IT', es: 'ES', nl: 'NL', be: 'BE', at: 'AT', ch: 'CH', ca: 'CA', uk: 'UK' };
  return parTld[tld] || '';
}

export function boutiqueEuropeenneGenerique(nomProgramme, href) {
  const n = String(nomProgramme || '');
  if (/\bEU\b/.test(n)) return true;
  const dest = destinationDeHref(href) || href;
  try {
    const host = new URL(String(dest)).hostname.toLowerCase().replace(/^www\./, '');
    if (host.startsWith('eu.') || host.split('.')[0] === 'eu') return true;
  } catch {
    /* ignore */
  }
  return false;
}

/** Pays marchand déduit : programme puis domaine de destination. */
export function paysOffre(produit, nomProgramme = '') {
  const dest = destinationDeHref(produit?.href) || produit?.url || '';
  return (
    paysDepuisProgramme(nomProgramme)
    || paysDepuisProgramme(produit?.marque)
    || paysDepuisDomaine(dest)
    || ''
  );
}

export function offrePourPagePays(produit, paysPage, nomProgramme = '') {
  const pays = paysOffre(produit, nomProgramme);
  if (PAYS_INTERDITS.has(pays)) return false;
  if (pays) return pays === paysPage;

  if (!PAGES_FALLBACK_EU.has(paysPage)) return false;
  const langPage = LANG_PAR_PAYS[paysPage];
  if (produit?.devise !== 'EUR') return false;
  if ((produit?.langue || '') !== langPage) return false;
  return boutiqueEuropeenneGenerique(nomProgramme, produit?.href);
}

export function passeSeuilBaisses(produit) {
  return typeof produit?.ratio === 'number' && produit.ratio >= BAISSES_SEUIL_RATIO;
}

export function produitRetenuBaisses(produit, paysPage, nomProgramme = '') {
  return passeSeuilBaisses(produit) && offrePourPagePays(produit, paysPage, nomProgramme);
}