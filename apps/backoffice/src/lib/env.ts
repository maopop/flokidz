/**
 * Variables d'environnement du back-office (préfixe VITE_ obligatoire pour être lues par Vite).
 * Fichier local : `.env.local` (ignoré par git). Modèle : `.env.example`.
 * ⚠️ Tout ce qui est ici finit dans le navigateur : jamais de clé secrète.
 */
export const env = {
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL ?? '',
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY ?? '',
  /** 'development' | 'preview' | 'production' — sert à afficher le bandeau « version de test ». */
  appEnv: import.meta.env.VITE_APP_ENV ?? 'development',
} as const;

export const isProduction = env.appEnv === 'production';
