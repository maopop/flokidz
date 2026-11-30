import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * Configuration Expo dynamique.
 *
 * Une seule base de code, trois « variantes » installables côte à côte sur le même téléphone :
 *   - development : développement quotidien (client de dev)
 *   - preview     : version de test interne (TestFlight / Play interne) → branche `develop`
 *   - production  : version publiée sur les stores → branche `main`
 *
 * La variante est choisie par la variable APP_ENV (définie dans eas.json pour les builds,
 * ou en ligne de commande : `APP_ENV=preview npx expo start`).
 */
export type AppEnv = 'development' | 'preview' | 'production';

const VARIANTS: Record<AppEnv, { name: string; id: string; scheme: string }> = {
  development: { name: 'Flokiz (Dev)', id: 'ma.flokiz.app.dev', scheme: 'flokiz-dev' },
  preview: { name: 'Flokiz (Test)', id: 'ma.flokiz.app.preview', scheme: 'flokiz-preview' },
  production: { name: 'Flokiz', id: 'ma.flokiz.app', scheme: 'flokiz' },
};

function resolveAppEnv(value: string | undefined): AppEnv {
  return value === 'preview' || value === 'production' ? value : 'development';
}

export default ({ config }: ConfigContext): ExpoConfig => {
  const appEnv = resolveAppEnv(process.env.APP_ENV);
  const variant = VARIANTS[appEnv];

  return {
    ...config,
    name: variant.name,
    slug: 'flokiz',
    version: '0.1.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    scheme: variant.scheme,
    userInterfaceStyle: 'automatic',
    ios: {
      supportsTablet: true,
      // ⚠️ Identifiant définitif à valider avant la 1re publication : il ne peut plus changer ensuite.
      bundleIdentifier: variant.id,
    },
    android: {
      package: variant.id,
      adaptiveIcon: {
        backgroundColor: '#F6F1E7',
        foregroundImage: './assets/android-icon-foreground.png',
        backgroundImage: './assets/android-icon-background.png',
        monochromeImage: './assets/android-icon-monochrome.png',
      },
    },
    web: {
      bundler: 'metro',
      favicon: './assets/favicon.png',
    },
    plugins: ['expo-router'],
    extra: { appEnv },
  };
};
