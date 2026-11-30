# Supabase

Base de données PostgreSQL, authentification par SMS, stockage des photos, fonctions serveur.

```
supabase/
├── migrations/   ← une migration SQL par changement, numérotée par date (jamais modifiée après fusion)
├── functions/    ← Edge Functions (paiement, signature de contrat, QR…) — à venir
└── seed.sql      ← données de démonstration du club Flokiz (dev/test seulement) — à venir
```

## Règles

1. **On ne modifie jamais la base à la main** (ni en test, ni en prod) : tout passe par un fichier dans `migrations/`.
2. Une migration déjà fusionnée dans `develop` **ne se modifie plus** : on en ajoute une nouvelle.
3. Toute table métier : colonne `club_id`, RLS activée, policies explicites, **test d'isolation** (voir `docs/decisions/0002-multi-club-des-le-depart.md`).
4. Montants en centimes (entiers). Prix et places calculés par des fonctions SQL (voir ADR 0004).
5. Jamais de vraies données d'enfants hors production.

## Première migration

Préparée dans la branche `feat/db-schema-multiclub` (fiche : `docs/specs/01-db-schema-multiclub.md`).

## Outils (à installer à ce moment-là)

```bash
brew install supabase/tap/supabase
supabase init            # à faire dans feat/db-schema-multiclub (crée config.toml)
supabase start           # base locale dans Docker
supabase db reset        # rejoue migrations + seed
supabase db push         # applique sur le projet distant lié (test, puis prod)
```
