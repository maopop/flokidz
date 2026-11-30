# Environnements

Trois environnements **totalement séparés** (base de données, comptes, clés). On ne teste jamais sur la production.

| Environnement  | Branche   | App mobile (profil EAS)               | Back-office web   | Base de données (Supabase) | Utilisateurs             |
| -------------- | --------- | ------------------------------------- | ----------------- | -------------------------- | ------------------------ |
| **Dev**        | `feat/*`  | `development` (client de dev, local)  | `localhost:5173`  | projet `flokiz-dev`        | toi, données bidon       |
| **Test**       | `develop` | `preview` (TestFlight / Play interne) | URL de test       | projet `flokiz-test`       | testeurs invités, pilote |
| **Production** | `main`    | `production` (App Store / Play Store) | `admin.<domaine>` | projet `flokiz-prod`       | vrais clients            |

Les trois apps s'installent **côte à côte** sur un même téléphone : noms _Flokiz (Dev)_, _Flokiz (Test)_, _Flokiz_, identifiants distincts (voir `apps/mobile/app.config.ts`).

## Où vivent les secrets

| Secret                               | Où le mettre                                                                    | Dans l'app ?                              |
| ------------------------------------ | ------------------------------------------------------------------------------- | ----------------------------------------- |
| URL Supabase + clé `anon` (publique) | `.env.local` (dev) · variables EAS (builds)                                     | ✅ oui, c'est prévu (protégée par la RLS) |
| Clé `service_role` Supabase          | **Jamais** dans l'app ni dans git. Edge Functions uniquement (secrets Supabase) | ❌ jamais                                 |
| Clés du prestataire de paiement      | Secrets des Edge Functions (côté serveur)                                       | ❌ jamais                                 |
| Certificats iOS / clés Android       | Gérés par EAS (`eas credentials`)                                               | ❌                                        |
| Jeton EAS pour la CI                 | Secret GitHub `EXPO_TOKEN`                                                      | ❌                                        |

> Règle : tout ce qui est préfixé `EXPO_PUBLIC_` ou `VITE_` est **lisible par n'importe qui** une fois l'app publiée.

## Comptes à créer (Phase 0)

| Compte                          | Pour quoi                                                   | Coût indicatif (à vérifier)                           |
| ------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------- |
| GitHub                          | Code, CI, PR                                                | gratuit (protections de branche privées : payant)     |
| Expo (EAS)                      | Builds iOS/Android dans le cloud, mises à jour OTA          | gratuit pour démarrer                                 |
| Supabase (3 projets, région UE) | Base, authentification SMS, stockage                        | gratuit pour dev/test ; plan payant conseillé en prod |
| Apple Developer Program         | TestFlight + App Store                                      | ≈ 99 USD / an                                         |
| Google Play Console             | Test interne + Play Store                                   | ≈ 25 USD, une fois                                    |
| Fournisseur SMS                 | Codes de connexion (Twilio / MessageBird / opérateur local) | à l'usage                                             |
| Sentry                          | Suivi des plantages                                         | gratuit pour démarrer                                 |
| Nom de domaine                  | `flokiz.ma` ou autre, e-mails, back-office                  | selon registrar                                       |

## Décisions à prendre avant la 1re publication

| Sujet                                               | Pourquoi c'est urgent                                                                      | Valeur provisoire           |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------ | --------------------------- |
| **Identifiant d'app** (bundle id)                   | Ne peut **plus changer** après publication                                                 | `ma.flokiz.app` (à valider) |
| Compte développeur : personne physique ou société ? | Le nom affiché sur les stores en dépend ; Apple demande un numéro D-U-N-S pour une société | à décider                   |
| Hébergement du back-office web                      | Vercel / Netlify / Cloudflare Pages — tous gèrent les « previews » par branche             | à décider (Phase 0)         |
| Prestataire de prélèvement récurrent                | Banque / CMI / établissement de paiement : délais de contrat longs                         | à lancer **dès maintenant** |

## Déploiement (à brancher en Phase 0)

- **Mobile** : `eas build --profile preview` depuis `develop` → soumission TestFlight / Play interne. Production : `eas build --profile production` depuis `main` puis `eas submit`. Un workflow GitHub Actions dédié viendra une fois les comptes Apple/Google créés (il a besoin de `EXPO_TOKEN`).
- **Back-office** : l'hébergeur choisi déploie `develop` → URL de test, `main` → production, et une URL de prévisualisation par PR.
- **Base de données** : les changements passent **uniquement** par des fichiers de migration (`supabase/migrations/`), appliqués d'abord sur `flokiz-test`, puis sur `flokiz-prod`. On ne modifie jamais la prod à la main.

## Données de test

Un jeu de données de démonstration (club « Flokiz », créneaux, quelques parents/enfants fictifs) sera fourni dans `supabase/seed.sql` avec la première migration. **Jamais de vraies données d'enfants** hors production (loi 09-08 / CNDP).
