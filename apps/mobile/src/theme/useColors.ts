import { useColorScheme } from 'react-native';

import { darkColors, lightColors, type Palette } from './colors';

/** Renvoie la palette adaptée au mode clair/sombre du téléphone. */
export function useColors(): Palette {
  return useColorScheme() === 'dark' ? darkColors : lightColors;
}
