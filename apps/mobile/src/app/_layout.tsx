import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

/**
 * Racine de la navigation. Chaque fichier de `src/app/` est un écran :
 *   index.tsx → l'écran d'accueil, (futur) login.tsx → /login, etc.
 */
export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
