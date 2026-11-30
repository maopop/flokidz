/**
 * Couleurs de marque Flokiz, reprises du prototype (docs/prototype/flokiz-app-poc.html).
 * Une seule source de vérité : les écrans importent d'ici, jamais de couleur « en dur ».
 */
export const lightColors = {
  background: '#F6F1E7',
  surface: '#FFFFFF',
  ink: '#2B2A33',
  muted: '#6A6670',
  line: '#E7DFD0',
  coral: '#F0694B',
  coralDark: '#D9482C',
  teal: '#258E8A',
  tealDark: '#1B6F6B',
  tint: '#E3F1ED',
  forest: '#2F5D4B',
  yellow: '#EBC043',
  danger: '#DC1C47',
  /** Texte posé sur un fond de marque (corail, vert) : blanc dans les deux modes. */
  onAccent: '#FFFFFF',
} as const;

export const darkColors = {
  background: '#161C1B',
  surface: '#212B2A',
  ink: '#F2EDE3',
  muted: '#A8B2AE',
  line: '#34413F',
  coral: '#F0694B',
  coralDark: '#D9482C',
  teal: '#258E8A',
  tealDark: '#7FD1CB',
  tint: '#20403D',
  forest: '#8DB880',
  yellow: '#EBC043',
  danger: '#DC1C47',
  onAccent: '#FFFFFF',
} as const;

export type ColorName = keyof typeof lightColors;
export type Palette = Record<ColorName, string>;
