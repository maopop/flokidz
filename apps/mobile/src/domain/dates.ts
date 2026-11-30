/**
 * Dates « métier » : on manipule des clés `YYYY-MM-DD` (le jour, sans fuseau ni heure) et on ne
 * les transforme en texte français qu'à l'affichage. Même format que le prototype : « mer. 2 déc. ».
 */

const WEEKDAYS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'] as const;
const MONTHS = [
  'janv.',
  'févr.',
  'mars',
  'avr.',
  'mai',
  'juin',
  'juil.',
  'août',
  'sept.',
  'oct.',
  'nov.',
  'déc.',
] as const;

const DATE_KEY = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Numéro de jour de la semaine : 0 = dimanche … 6 = samedi (comme `Date.getDay()`). */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

/** `Date` → clé `YYYY-MM-DD` (jour du calendrier local de l'appareil). */
export function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/**
 * Libellé court d'un événement : « mer. 2 déc., 15:00 » (l'heure est facultative).
 * Une clé illisible est renvoyée telle quelle plutôt que de planter l'écran.
 */
export function formatEventDateLabel(dateKey: string, time?: string): string {
  const match = DATE_KEY.exec(dateKey);
  if (!match) return dateKey;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  // Midi local : évite tout décalage de jour lié à l'heure d'été ou au fuseau.
  const date = new Date(year, month - 1, day, 12);

  const weekday = WEEKDAYS[date.getDay()] ?? '';
  const monthName = MONTHS[date.getMonth()] ?? '';
  const label = `${weekday} ${date.getDate()} ${monthName}`;

  return time ? `${label}, ${time}` : label;
}

/** Prochaine date (aujourd'hui compris) tombant un jour de semaine donné, en clé `YYYY-MM-DD`. */
export function nextDateForWeekday(from: Date, weekday: Weekday): string {
  const daysAhead = (weekday - from.getDay() + 7) % 7;
  const target = new Date(from.getFullYear(), from.getMonth(), from.getDate() + daysAhead, 12);
  return toDateKey(target);
}
