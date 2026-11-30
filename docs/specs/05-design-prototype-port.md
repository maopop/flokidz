# 05 — Reprise du design du prototype dans l'app

- **Branche** : `feat/design-prototype-port` (puis une branche par étape) · **Dépend de** : — (peut avancer en parallèle de 01–04) · **Estimation** : 40–60 h au total

## Objectif

L'app mobile iOS/Android (`apps/mobile`) a **le même aspect et les mêmes écrans que le prototype validé** (`docs/prototype/flokiz-app-poc.html`) : mêmes couleurs, mêmes polices, mêmes textes, même navigation. Le prototype reste la référence visuelle ; l'app en est la version **native, de production**. On avance écran par écran, chaque écran étant testable sur le téléphone dès sa branche.

## Découpage

| Étape  | Contenu                                                                                        | Statut |
| ------ | ---------------------------------------------------------------------------------------------- | ------ |
| **5a** | Fondations : polices Fredoka + Nunito, couleurs, bouton principal                              | ✅     |
| **5b** | **Écran d'entrée** : affiche de l'événement mis en avant + bouton « Réserver ma place »        | ✅     |
| 5c     | Navigation à onglets (Accueil, Réserver, Ma carte, Compte) + écran d'accueil du client         | ⬜     |
| 5d     | Thèmes saisonniers (Halloween, fête…), animations, option « Ancien style »                     | ⬜     |
| 5e     | Vraies photos optimisées (poids, formats) + logo ; droits d'image et consentements à confirmer | ⬜     |
| 5f     | Espace gérant / staff (tableau de bord, scan, réglages) — surtout dans le back-office tablette | ⬜     |

Les écrans qui ont besoin de **données réelles** (réservation, carte, compte) n'attendent pas cette fiche : ils sont livrés par les fiches 02, 03 et 04. Ici, on ne fait que **l'habillage et la navigation**, avec des données de démo clairement isolées dans `src/data/`.

## Règles de reprise (valables pour toutes les étapes)

- **Couleurs** : uniquement via `src/theme/` (jamais d'hexadécimal dans un écran). **Polices** : uniquement `fonts.heading` / `fonts.body` / `fonts.bodyHeavy` (`src/theme/typography.ts`).
- **Textes en français**, repris du prototype mot pour mot tant que le gérant n'a rien demandé d'autre.
- **Photos** : vraies photos du centre (règle du projet). Une photo de personne = **consentement à confirmer** avant la mise en production (loi 09-08 ; enfants = données sensibles).
- **Aucune règle métier dans l'écran** : prix, places, validité viennent du serveur (ADR 0004). Les écrans de démo affichent des données de `src/data/`, à remplacer par les vraies.
- Un écran = un fichier dans `src/app/` ; ses morceaux réutilisables dans `src/components/`.

## Étape 5b — Écran d'entrée (livrée)

### Ce que voit l'utilisateur

À l'ouverture de l'app : un fond clair, l'**affiche** de l'événement (photo plein cadre en 3:4, dégradé sombre en bas, pastille de date, titre, accroche, prix), un bouton rond **✕** en haut à droite et le gros bouton corail **« Réserver ma place »** en bas.

### Critères d'acceptation

- [x] Polices Fredoka (titres, prix, bouton) et Nunito (textes) chargées ; l'app n'affiche rien tant qu'elles ne sont pas prêtes (pas de « saut » de texte)
- [x] Affiche : photo en `cover`, dégradé `rgba(10,10,14,0)` → `rgba(10,10,14,0.86)`, coins 26, ombre ; pastille de date blanche ; titre 36 px ; prix 30 px
- [x] La date affichée est le **prochain mercredi** à 15:00, au format « mer. 2 déc., 15:00 »
- [x] Le prix passe par `formatDirhams` (150 dh) : aucun nombre décimal
- [x] ✕ ouvre l'accueil (`/home`) sans possibilité de revenir à l'affiche avec « retour »
- [x] « Réserver ma place » affiche « Bientôt disponible » (la vraie réservation = fiche 03)
- [x] Mode sombre : le fond et le bouton ✕ suivent la palette ; l'affiche reste identique (elle repose sur une photo)
- [x] `npm run check` vert ; bundles iOS, Android et web générés sans erreur

### Tests

- [x] `src/domain/dates.test.ts` : libellés de date, prochain jour de semaine (dont passage d'une année à l'autre)
- [x] `__tests__/entry-screen.test.tsx` : contenu de l'affiche, bouton « Réserver », fermeture vers `/home`
- [ ] **Non testé ici** : rendu sur un vrai iPhone (à faire avec Expo Go) et sur Android

### Hors périmètre

- Choix de l'événement par le gérant (table `events` du club, back-office) — l'événement est pour l'instant **fixe** (`src/data/demoEvent.ts`)
- Affiche téléversée par le gérant à la place de la composition photo + texte
- Réservation réelle depuis l'affiche, inscription à un événement, places restantes
- Afficher l'écran d'entrée une seule fois par jour, ou seulement pour les visiteurs connectés

## Questions ouvertes

- ⚠️ **Photo** de l'atelier : qui a pris la photo, et la personne photographiée a-t-elle donné son accord pour l'app publique ?
- ⚠️ L'écran d'entrée s'affiche-t-il à **chaque** ouverture, ou une fois par jour ? (le prototype : à chaque ouverture, fermable)
- ⚠️ Écran de connexion : avant ou après l'affiche ? (à trancher avec la fiche 02)
