/**
 * Compléments des pages traduites du lot 1 top trafic.
 * Source unique : aucun test sur le slug dans les gabarits .astro.
 * Seul ajout conservé : sur les pages crépusculaires de, es et it, la Lucide ST64 à capteur
 * jour/nuit (B07TSKP9JC), confirmée disponible sur amazon.de, amazon.es et amazon.it
 * (scripts/asin-dispo-par-pays.json). Pas de recommandation sur en, uk, ca et nl :
 * disponibilité non confirmée pour ces marchés.
 */
import { amazonProductUrl, type AmazonLocale } from '../lib/amazon';

export interface Lot1EnrichBlock {
  picksTitle: string;
  cta: string;
  amzPicks: { asin: string; label: string; detail: string }[];
}

const DUSK_PATHS = new Set([
  'artikel/daemmerungslampe',
  'articulos/bombilla-crepusculo',
  'articoli/lampadina-creatore',
]);

const DUSK_PICK: Record<string, Lot1EnrichBlock> = {
  de: {
    picksTitle: 'Eine echte Lampe mit Dämmerungssensor',
    cta: 'Preis auf Amazon.de',
    amzPicks: [
      { asin: 'B07TSKP9JC', label: 'Lucide ST64 Filament-LED E27 mit Dämmerungssensor', detail: '2200 K · Tag-/Nachtsensor · für Wandleuchte oder Laterne am Eingang' },
    ],
  },
  es: {
    picksTitle: 'Una bombilla con sensor crepuscular real',
    cta: 'Ver precio en Amazon.es',
    amzPicks: [
      { asin: 'B07TSKP9JC', label: 'Lucide ST64 LED de filamento E27 con sensor crepuscular', detail: '2200 K · sensor día/noche · aplique exterior o farol de porche' },
    ],
  },
  it: {
    picksTitle: 'Una vera lampadina con sensore crepuscolare',
    cta: 'Vedi prezzo su Amazon.it',
    amzPicks: [
      { asin: 'B07TSKP9JC', label: 'Lucide ST64 LED a filamento E27 con sensore crepuscolare', detail: '2200 K · sensore giorno/notte · applique esterna o lanterna d’ingresso' },
    ],
  },
};

export function lot1EnrichFor(lang: string, pagePath: string): Lot1EnrichBlock | null {
  const clean = pagePath.split('/').filter(Boolean).join('/');
  if (!DUSK_PATHS.has(clean)) return null;
  return DUSK_PICK[lang] ?? null;
}

export function lot1AmazonHref(lang: string, asin: string): string {
  return amazonProductUrl(asin, lang as AmazonLocale);
}

