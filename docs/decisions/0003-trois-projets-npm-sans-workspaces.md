# ADR 0003 — Dépôt unique, trois projets npm indépendants

- **Statut** : acceptée
- **Contexte** : le dépôt contient une app Expo, un back-office Vite et un dossier Supabase. Les « workspaces » npm hissent les dépendances à la racine, ce qui perturbe Metro (le bundler d'Expo) et rend les erreurs d'installation difficiles à comprendre pour un débutant.

## Décision

- Un **seul dépôt git** (monorepo), mais **trois `package.json` indépendants** : racine (outils), `apps/mobile`, `apps/backoffice`. Pas de workspaces.
- Le `package.json` racine ne fait que **déléguer** (`npm --prefix apps/mobile …`) pour offrir des commandes uniques : `npm run setup`, `npm run check`.
- Pas de paquet partagé au départ. Si du code doit être partagé (types de la base, règles de prix), on le **génère** (types Supabase) ou on l'extrait plus tard dans `packages/` — décision à reprendre quand le besoin existe réellement.

## Conséquences

- ✅ Chaque app s'installe, se teste et se construit seule ; la CI et EAS restent simples.
- ⚠️ Trois `npm install` (automatisés par `npm run setup`) ; trois fichiers `package-lock.json`.
- ⚠️ Pas de partage de code direct entre mobile et back-office pour l'instant.
