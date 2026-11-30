import { nextDateForWeekday } from '@/domain/dates';
import type { EntryPosterContent } from '@/domain/events';

/**
 * DONNÉES DE DÉMO — temporaires.
 * Tant que la base de données (fiche 01) et le back-office n'existent pas, l'écran d'entrée
 * affiche cet événement fixe, repris du prototype. Il sera remplacé par l'événement que le
 * gérant choisit (table `events` du club). Les montants et textes sont à confirmer avec le gérant.
 */

/** Photo de l'événement (vraie photo du centre : droits et consentements à confirmer avant prod). */
export const demoEventImage = require('../../assets/images/events/atelier.jpg') as number;

/** L'atelier créatif a lieu le prochain mercredi à 15 h. */
export function getDemoEntryPoster(today: Date): EntryPosterContent {
  return {
    event: {
      id: 'demo-atelier-creatif',
      title: 'Atelier créatif',
      description: 'Art, cuisine ou sciences, selon la semaine',
      date: nextDateForWeekday(today, 3),
      time: '15:00',
      priceCentimes: 15000,
    },
    ctaLabel: 'Réserver ma place',
  };
}
