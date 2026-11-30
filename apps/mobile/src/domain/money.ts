/**
 * Règle d'or : les montants sont TOUJOURS stockés et calculés en centimes (nombres entiers).
 * 100 dh = 10000 centimes. On ne manipule jamais de dirhams décimaux (0.1 + 0.2 ≠ 0.3 en JS).
 * La conversion en texte n'a lieu qu'à l'affichage, avec cette fonction.
 */
export function formatDirhams(centimes: number): string {
  if (!Number.isInteger(centimes)) {
    throw new Error(`Montant invalide (centimes attendus, entier) : ${centimes}`);
  }

  const sign = centimes < 0 ? '-' : '';
  const abs = Math.abs(centimes);
  const dirhams = Math.floor(abs / 100);
  const rest = abs % 100;

  // Espace insécable fine entre les milliers (1 000 dh), virgule décimale (12,50 dh).
  const whole = String(dirhams).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const decimals = rest === 0 ? '' : `,${String(rest).padStart(2, '0')}`;

  return `${sign}${whole}${decimals} dh`;
}
