# 03 — Créneaux et réservation

- **Branche** : `feat/booking-slots` · **Dépend de** : 01, 02 · **Estimation** : 20–30 h

## Objectif

Un parent choisit un jour, une heure et un ou plusieurs enfants, voit le **prix exact** et les **places restantes**, puis réserve. Le parc ne peut jamais dépasser sa capacité, même si deux parents réservent la dernière place au même instant.

## Règles métier (valeurs de démo — ⚠️ à confirmer avec le gérant)

- Créneaux d'**1 heure** entre l'ouverture et la fermeture (démo : 10 h–20 h), selon les horaires du club.
- **Capacité** par créneau : 60 enfants (démo). Places restantes = capacité − enfants déjà réservés sur ce créneau.
- Tarif d'entrée : **100 dh / enfant / heure** (démo).
- **Matinée** : 150 dh, du lundi au vendredi, 10 h–13 h, pour les enfants de 6 mois à 3 ans (démo).
- **Remise fratrie** : −15 % pour 2 enfants, −25 % pour 3 enfants et plus, sur la même réservation (démo).
- Prix calculé **uniquement côté serveur** (ADR 0004) ; l'app demande un **devis**, puis confirme.
- Cette tranche ne gère **pas** le paiement : une réservation est « réservée — à payer sur place ». Les cartes/abonnements viendront ensuite.
- ⚠️ Politique d'annulation (délai, remboursement) : à décider ; par défaut annulation libre jusqu'à 2 h avant, sans paiement en jeu.

## Critères d'acceptation

- [ ] Écran « Réserver » : choix du jour (7 jours glissants), de l'heure (places restantes affichées), des enfants
- [ ] Fonction serveur `quote_booking(club, slot, children[])` → prix en centimes + détail des remises
- [ ] Fonction serveur `book_slot(club, slot, children[])` : transaction avec verrou ; refuse si la capacité serait dépassée ; renvoie la réservation
- [ ] Le total affiché dans l'app **est** celui du serveur (aucun calcul de prix dans l'app)
- [ ] « Mes réservations » : liste à venir / passées, annulation selon la politique
- [ ] Back-office : vue du jour = créneaux, remplissage, liste des enfants attendus
- [ ] Créneau complet → bouton désactivé + message ; aucune réservation possible dans le passé

## Tests attendus

- [ ] **Capacité** : 59 réservés + demande de 2 → refus ; 59 + 1 → accepté ; 60 + 1 → refus
- [ ] **Concurrence** : deux demandes simultanées pour la dernière place → une seule réussit
- [ ] **Prix** (tableau de cas chiffrés, en centimes) : 1 enfant 10 000 · 2 enfants 17 000 (−15 %) · 3 enfants 22 500 (−25 %) · matinée 1 enfant 15 000 · hors matinée pour un enfant de 2 ans → tarif normal
- [ ] **Isolation** : impossible de réserver / lire un créneau d'un autre club
- [ ] Composants : sélecteur d'heure (créneau complet, sélection, erreurs réseau)

## Hors périmètre

Paiement en ligne, cartes prépayées, abonnement, goûters, heures supplémentaires, notifications push, liste d'attente.

## Questions ouvertes

- ⚠️ La remise fratrie s'applique-t-elle au **total** de la réservation (hypothèse retenue ci-dessus) ou seulement aux enfants supplémentaires ? Aussi à la matinée et aux cartes ?
- ⚠️ Un accompagnateur adulte est-il compté dans la capacité ? Payant ?
- ⚠️ Fuseau horaire et heure d'été : le club est en `Africa/Casablanca` (le Maroc change d'heure pendant le Ramadan) → toujours stocker en UTC, afficher dans le fuseau du club.
