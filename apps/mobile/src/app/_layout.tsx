import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { useAppFonts } from '@/theme/useAppFonts';

/**
 * Racine de la navigation. Chaque fichier de `src/app/` est un écran :
 *   index.tsx → l'écran d'entrée (affiche), home.tsx → /home (accueil), etc.
 */
export default function RootLayout() {
  const fontsReady = useAppFonts();

  // On n'affiche rien tant que les polices ne sont pas prêtes (sinon le texte « saute »).
  if (!fontsReady) return null;

  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false, animation: 'fade' }} />
    </>
  );
}
