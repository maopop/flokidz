# Backlog

Plan complet et calendrier : document « Feuille de route » (47 semaines à 15 h/semaine). Ce fichier est la **version de travail** : on coche au fil de l'eau. Une case = une PR ou une action identifiable.

## Phase 0 — Fondations (semaines 1–4)

- [x] Dépôt, structure, outillage qualité (format, lint, types, tests, CI) — _cette branche_
- [x] Prototype archivé comme spécification (`docs/prototype/`)
- [ ] Créer le dépôt GitHub et pousser `main`, `develop` et les 4 branches (`scripts/github-bootstrap.sh`)
- [ ] Activer les protections de branche (voir `docs/BRANCHING.md` pour la limite du plan gratuit)
- [ ] Créer les 3 projets Supabase (dev / test / prod), région UE
- [ ] Créer les comptes : Expo (EAS), Apple Developer, Google Play Console, fournisseur SMS, Sentry
- [ ] Valider l'identifiant d'app définitif (`ma.flokiz.app` ?) et le statut du compte développeur (personne / société)
- [ ] Premier build de test sur ton téléphone (`eas build --profile development`)
- [ ] Choisir l'hébergeur du back-office (previews par branche)
- [ ] **Lancer la discussion avec la banque / le prestataire de prélèvement récurrent** (délais longs)
- [ ] Confirmer avec le gérant les vraies valeurs : tarifs, remises, horaires, capacité, politique d'annulation

## Phase 1 — MVP (semaines 5–24)

Première tranche verticale (un parent peut venir jouer avec son téléphone) :

| Ordre | Branche                    | Fiche                                                       | Statut |
| ----- | -------------------------- | ----------------------------------------------------------- | ------ |
| 1     | `feat/db-schema-multiclub` | [`01-db-schema-multiclub`](specs/01-db-schema-multiclub.md) | ⬜     |
| 2     | `feat/auth-sms-login`      | [`02-auth-sms-login`](specs/02-auth-sms-login.md)           | ⬜     |
| 3     | `feat/booking-slots`       | [`03-booking-slots`](specs/03-booking-slots.md)             | ⬜     |
| 4     | `feat/card-qr-checkin`     | [`04-card-qr-checkin`](specs/04-card-qr-checkin.md)         | ⬜     |

En parallèle, l'**habillage** : [`05-design-prototype-port`](specs/05-design-prototype-port.md) reprend le design du prototype écran par écran (5a fondations ✅ · 5b écran d'entrée ✅ · 5c navigation + accueil · 5d thèmes saisonniers · 5e vraies photos · 5f espace gérant).

Ensuite (fiches à écrire quand on y arrive) : profils enfants · offres et cartes (10 entrées, abonnement, pass famille) · paiement par carte · prélèvement mensuel + contrat signé · back-office : tableau de bord, créneaux, clients · notifications · suivi Sentry · goûters et heures supplémentaires · événements et affiche d'accueil · achats (module gérant).

## Phase 2 — Pilote (semaines 25–35)

Test fermé avec de vrais parents de Flokiz (TestFlight + Play test interne ; Google exige 12 testeurs pendant 14 jours avant la production), corrections, formation du staff, conformité CNDP.

## Phase 3 — Lancement (semaines 36–47) · Phase 4 — Après (48+)

Publication sur les stores, montée en charge jusqu'à 1 000 clients, support, second club.
