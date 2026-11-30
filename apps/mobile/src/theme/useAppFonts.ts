import { Fredoka_600SemiBold } from '@expo-google-fonts/fredoka/600SemiBold';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';
import { Nunito_800ExtraBold } from '@expo-google-fonts/nunito/800ExtraBold';
import { useFonts } from 'expo-font';

import { fonts } from './typography';

/**
 * Charge les polices de marque. Renvoie `true` quand l'app peut s'afficher.
 * Si le chargement échoue, on renvoie aussi `true` : mieux vaut la police du téléphone
 * qu'un écran blanc (l'erreur reste visible en développement).
 *
 * On importe chaque graisse séparément (sous-chemins) pour n'embarquer que les 3 fichiers utiles.
 */
export function useAppFonts(): boolean {
  const [loaded, error] = useFonts({
    [fonts.heading]: Fredoka_600SemiBold,
    [fonts.body]: Nunito_700Bold,
    [fonts.bodyHeavy]: Nunito_800ExtraBold,
  });

  return loaded || error !== null;
}
