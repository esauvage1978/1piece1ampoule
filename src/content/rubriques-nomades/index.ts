/**
 * Registre des rubriques « Lampes torches et frontales » (/lampes-torches/) et « Éclairage des vans
 * aménagés » (/eclairage-van-amenage/), lot 1 du 05/12/2026. Plan complet : plan-rubriques-20261205.md (racine du dépôt).
 */
import type { RubriquePage } from './common';
import { HUB_LAMPES_TORCHES } from './hub-lampes-torches';
import { MEILLEURE_LAMPE_TORCHE } from './meilleure-lampe-torche';
import { FRONTALE_RANDONNEE_CHANTIER } from './lampe-frontale-randonnee-chantier';
import { HUB_ECLAIRAGE_VAN } from './hub-eclairage-van';
import { LED_12V_VAN } from './led-12v-van';
import { CABLAGE_12V_VAN } from './cablage-consommation-eclairage-12v';

export type { RubriquePage } from './common';

export const RUBRIQUES_NOMADES: RubriquePage[] = [
  HUB_LAMPES_TORCHES,
  MEILLEURE_LAMPE_TORCHE,
  FRONTALE_RANDONNEE_CHANTIER,
  HUB_ECLAIRAGE_VAN,
  LED_12V_VAN,
  CABLAGE_12V_VAN,
];

export const hubOf = (r: RubriquePage['rubrique']) => RUBRIQUES_NOMADES.find((p) => p.rubrique === r && p.slug === '')!;
export const pagesOf = (r: RubriquePage['rubrique']) => RUBRIQUES_NOMADES.filter((p) => p.rubrique === r && p.slug !== '');

/** Temps de lecture estimé à partir du texte du guide (220 mots par minute). */
export function minutesOf(p: RubriquePage): number {
  const words = JSON.stringify(p.guide).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.round((words * 0.8) / 220));
}

const stripHtml = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

/** Données structurées : FAQPage de la page. */
export function faqSchemaOf(p: RubriquePage) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: p.guide.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: stripHtml(f.aHtml) },
    })),
  };
}
