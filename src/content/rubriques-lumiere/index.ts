/**
 * Registre des rubriques « Peinture et lumière » (/peinture/lumiere/) et « Éclairage connecté »
 * (/eclairage-connecte/), lot 1 du 05/12/2026. Plan complet : plan-rubriques-20261205.md (racine du dépôt).
 */
import type { RubriquePage } from './common';
import { HUB_PEINTURE_LUMIERE } from './hub-peinture-lumiere';
import { COULEUR_TEMPERATURE } from './couleur-peinture-temperature';
import { IRC_METAMERISME } from './irc-metamerisme';
import { ECLAIRAGE_CHANTIER } from './eclairage-chantier';
import { HUB_ECLAIRAGE_CONNECTE } from './hub-eclairage-connecte';
import { SCENARIOS_HOMEY } from './scenarios-homey';
import { VARIATEUR_CONNECTE } from './variateur-connecte';

export type { RubriquePage } from './common';

export const RUBRIQUES_LUMIERE: RubriquePage[] = [
  HUB_PEINTURE_LUMIERE,
  COULEUR_TEMPERATURE,
  IRC_METAMERISME,
  ECLAIRAGE_CHANTIER,
  HUB_ECLAIRAGE_CONNECTE,
  SCENARIOS_HOMEY,
  VARIATEUR_CONNECTE,
];

export const hubOf = (r: RubriquePage['rubrique']) => RUBRIQUES_LUMIERE.find((p) => p.rubrique === r && p.slug === '')!;
export const pagesOf = (r: RubriquePage['rubrique']) => RUBRIQUES_LUMIERE.filter((p) => p.rubrique === r && p.slug !== '');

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
