import { formatEventDateLabel, nextDateForWeekday, toDateKey } from './dates';

describe('toDateKey', () => {
  it('formate une date en YYYY-MM-DD avec des zéros', () => {
    expect(toDateKey(new Date(2026, 0, 5))).toBe('2026-01-05');
    expect(toDateKey(new Date(2026, 11, 31))).toBe('2026-12-31');
  });
});

describe('formatEventDateLabel', () => {
  it('donne le jour, le quantième et le mois abrégés', () => {
    expect(formatEventDateLabel('2026-12-02')).toBe('mer. 2 déc.');
    expect(formatEventDateLabel('2026-08-15')).toBe('sam. 15 août');
    expect(formatEventDateLabel('2026-03-01')).toBe('dim. 1 mars');
  });

  it("ajoute l'heure quand elle est fournie", () => {
    expect(formatEventDateLabel('2026-12-02', '15:00')).toBe('mer. 2 déc., 15:00');
  });

  it('renvoie la valeur telle quelle si la date est illisible', () => {
    expect(formatEventDateLabel('bientôt')).toBe('bientôt');
  });
});

describe('nextDateForWeekday', () => {
  it('trouve le prochain mercredi depuis un lundi', () => {
    expect(nextDateForWeekday(new Date(2026, 10, 30), 3)).toBe('2026-12-02');
  });

  it("garde aujourd'hui quand c'est déjà le bon jour", () => {
    expect(nextDateForWeekday(new Date(2026, 11, 2), 3)).toBe('2026-12-02');
  });

  it('passe à la semaine suivante quand le jour est déjà passé', () => {
    expect(nextDateForWeekday(new Date(2026, 11, 3), 3)).toBe('2026-12-09');
  });

  it("traverse un changement d'année", () => {
    expect(nextDateForWeekday(new Date(2026, 11, 30), 5)).toBe('2027-01-01');
  });
});
