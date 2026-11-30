# 01 — Base de données multi-clubs

- **Branche** : `feat/db-schema-multiclub` · **Dépend de** : — · **Estimation** : 15–20 h

## Objectif

Une base PostgreSQL (Supabase) où **plusieurs clubs coexistent sans jamais voir les données les uns des autres**, avec le club Flokiz chargé en données de démonstration. C'est le socle de toutes les autres fiches.

## Modèle de départ (à affiner dans la PR)

| Table            | Contenu                                                            | Notes                                                           |
| ---------------- | ------------------------------------------------------------------ | --------------------------------------------------------------- |
| `clubs`          | Un centre (nom, slug, ville, fuseau, devise)                       | `slug` unique : `flokiz`                                        |
| `profiles`       | Un utilisateur (lié à `auth.users`) : prénom, nom, téléphone       | Pas de `club_id` : une personne peut fréquenter plusieurs clubs |
| `club_members`   | Rôle d'un utilisateur dans un club : `owner` · `manager` · `staff` | Détermine l'accès au back-office                                |
| `club_settings`  | Capacité, durée d'un créneau, horaires par jour de semaine         | **Configuration**, pas du code (ADR 0002)                       |
| `pricing_rules`  | Tarifs et remises (entrée/heure, matinée, fratrie…) en centimes    | Valeurs de démo : voir `CLAUDE.md`                              |
| `children`       | Enfants d'un parent : prénom, date de naissance                    | Donnée sensible : minimum collecté                              |
| `club_customers` | Lien parent ↔ club (« ce parent est client de ce club »)           | Clé de l'isolation côté parents                                 |

Toute table métier : `club_id uuid not null references clubs(id)`, `created_at`, `updated_at`, RLS activée.

## Règles métier

- Un **parent** ne voit que ses propres enfants et ses propres données, dans les clubs dont il est client.
- Un **membre du club** (`owner`/`manager`/`staff`) voit les données de **son** club selon son rôle ; `staff` ne modifie ni tarifs ni réglages.
- Aucun accès anonyme aux données (sauf lecture du nom/slug du club pour l'écran d'accueil).
- Montants en **centimes** (entiers) — ADR 0004.

## Critères d'acceptation

- [ ] `supabase db reset` rejoue toutes les migrations + `seed.sql` depuis zéro, sans erreur
- [ ] Le seed crée le club **Flokiz** avec les valeurs de démo (capacité 60, 10 h–20 h, tarifs du prototype) et 2 clubs fictifs « Club B » pour les tests d'isolation
- [ ] RLS **activée** sur toutes les tables (vérifié par un test qui échoue si une table n'a pas RLS)
- [ ] Fonctions d'aide `is_club_member(club_id)` et `has_club_role(club_id, roles)` utilisées par les policies
- [ ] Types TypeScript générés (`supabase gen types`) commités dans `apps/mobile/src/lib/database.types.ts`
- [ ] `docs/` mis à jour : schéma (diagramme Mermaid) dans `docs/DATABASE.md`

## Tests attendus (pgTAP, `supabase test db`)

- [ ] Un utilisateur du club A **ne lit aucune ligne** du club B (une assertion par table)
- [ ] Un utilisateur du club A **ne peut ni insérer, ni modifier, ni supprimer** de ligne du club B
- [ ] Un `staff` ne peut pas modifier `pricing_rules` ; un `manager` oui
- [ ] Un parent ne voit pas les enfants d'un autre parent
- [ ] Un visiteur anonyme ne lit rien (hors club public)

## Hors périmètre

Réservations, cartes, paiements (fiches suivantes) · écrans de l'app · authentification (fiche 02 — ici on simule des utilisateurs dans les tests).

## Questions ouvertes

- ⚠️ Un parent peut-il avoir des **co-parents** (deux téléphones pour un même enfant) ? Impacte `children`.
- ⚠️ Âge minimum/maximum accepté par le club (données de la matinée 6 mois–3 ans) ?
