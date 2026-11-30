import { formatDirhams } from './money';

describe('formatDirhams', () => {
  it('affiche un montant rond sans décimales', () => {
    expect(formatDirhams(10000)).toBe('100 dh');
  });

  it('sépare les milliers', () => {
    expect(formatDirhams(140000)).toBe('1 400 dh');
  });

  it('affiche les centimes avec une virgule', () => {
    expect(formatDirhams(1250)).toBe('12,50 dh');
    expect(formatDirhams(5)).toBe('0,05 dh');
  });

  it('gère zéro et les montants négatifs (remboursements)', () => {
    expect(formatDirhams(0)).toBe('0 dh');
    expect(formatDirhams(-15000)).toBe('-150 dh');
  });

  it('refuse un montant non entier (erreur de programmation à corriger)', () => {
    expect(() => formatDirhams(12.5)).toThrow('Montant invalide');
  });
});
