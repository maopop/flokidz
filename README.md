# Flokiz

Application de **cartes d'abonnement digitales, réservation à l'heure, offres et gestion du parc** pour les centres de jeux d'enfants — d'abord pour **Flokiz** (Val d'Anfa, Casablanca), conçue **multi-clubs** dès le départ pour d'autres centres ensuite.

> Statut : fondations posées (Phase 0). Le prototype validé est dans [`docs/prototype/`](docs/prototype/) ; il sert de **spécification vivante**.

## Ce qu'il y a dans le dépôt

| Dossier           | Rôle                                                                        |
| ----------------- | --------------------------------------------------------------------------- |
| `apps/mobile`     | App parents/enfants iOS + Android (React Native, Expo, TypeScript)          |
| `apps/backoffice` | Back-office web du gérant / staff, pensé tablette (Vite, React, TypeScript) |
| `supabase/`       | Base de données PostgreSQL : migrations, règles de sécurité (RLS), seeds    |
| `docs/`           | Guides, décisions d'architecture (ADR), fiches de fonctionnalités, backlog  |
| `scripts/`        | Petits scripts d'aide (vérifier son poste, créer le dépôt GitHub)           |

## Démarrer en 5 minutes

Prérequis détaillés : [`docs/SETUP.md`](docs/SETUP.md) (Mac). En bref : Node 22, git.

```bash
git clone <url-du-dépôt> flokiz && cd flokiz
npm run setup          # installe tout (racine + mobile + back-office)
npm run check          # format + lint + types + tests + build : doit être vert

npm run mobile         # lance l'app mobile (scanner le QR avec Expo Go)
npm run backoffice     # lance le back-office sur http://localhost:5173
```

## Commandes utiles

| Commande            | Ce qu'elle fait                                             |
| ------------------- | ----------------------------------------------------------- |
| `npm run check`     | **Tout vérifier** — à lancer avant chaque Pull Request      |
| `npm run format`    | Reformate le code (Prettier)                                |
| `npm run lint`      | Cherche les erreurs de style / de logique (ESLint, oxlint)  |
| `npm run typecheck` | Vérifie les types TypeScript (mode strict)                  |
| `npm run test`      | Lance les tests (Jest côté mobile, Vitest côté back-office) |

## Comment on travaille

- **Branches** : `main` (production) ← `develop` (tests) ← `feat/*`, `fix/*`… → [`docs/BRANCHING.md`](docs/BRANCHING.md)
- **Prototype en ligne (démo)** : [`docs/PROTOTYPE-DEPLOY.md`](docs/PROTOTYPE-DEPLOY.md)
- **Environnements** : développement / test / production → [`docs/ENVIRONMENTS.md`](docs/ENVIRONMENTS.md)
- **Décisions techniques** : [`docs/decisions/`](docs/decisions/)
- **Quoi faire ensuite** : [`docs/backlog.md`](docs/backlog.md) et les fiches [`docs/specs/`](docs/specs/)
- **Travailler avec l'IA** : les règles du projet sont dans [`CLAUDE.md`](CLAUDE.md)

© Flokiz — tous droits réservés (code privé).
