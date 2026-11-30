/**
 * Un événement du centre (atelier, anniversaire, soirée…) tel que l'app le présente.
 * Le prix est en centimes, comme partout (voir `money.ts`).
 */
export type FeaturedEvent = {
  id: string;
  title: string;
  /** Une phrase d'accroche, affichée sous le titre de l'affiche. */
  description: string;
  /** Jour de l'événement, au format `YYYY-MM-DD`. */
  date: string;
  /** Heure de début « HH:MM » (facultative). */
  time?: string;
  priceCentimes: number;
};

/** Ce que montre l'écran d'entrée : un événement mis en avant et le texte du bouton. */
export type EntryPosterContent = {
  event: FeaturedEvent;
  ctaLabel: string;
};
