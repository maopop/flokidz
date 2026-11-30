import Constants from 'expo-constants';

import type { AppEnv } from '../../app.config';

/** Variante de l'app en cours (définie dans app.config.ts via APP_ENV). */
export function getAppEnv(): AppEnv {
  const value: unknown = Constants.expoConfig?.extra?.appEnv;
  return value === 'preview' || value === 'production' ? value : 'development';
}

/**
 * Configuration publique lue depuis les variables EXPO_PUBLIC_* (.env.local en local,
 * variables EAS pour les builds). Expo les remplace au moment du build : l'accès doit rester
 * « statique » (process.env.EXPO_PUBLIC_XXX), sans boucle ni destructuration.
 */
export const publicConfig = {
  supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL ?? '',
  supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '',
  defaultClubSlug: process.env.EXPO_PUBLIC_DEFAULT_CLUB_SLUG ?? 'flokiz',
};
