# Règles du projet Flokiz (à lire avant toute modification)

Flokiz = app de cartes d'abonnement digitales, réservation à l'heure, offres et gestion de parc pour centres de jeux d'enfants. Premier client : Flokiz (Casablanca). **Multi-clubs dès le départ.** Le propriétaire du projet est consultant en salles de marché (SQL à l'aise) mais **ne code pas en orienté objet** : explique les notions nouvelles en une ou deux phrases, avec une analogie simple.

## Où est quoi

- `apps/mobile` — app Expo / React Native (voir aussi `apps/mobile/AGENTS.md` : règles Expo à suivre, **ne pas se fier à ta mémoire pour les API Expo**, lire la doc de la version installée)
- `apps/backoffice` — back-office Vite + React (tablette)
- `supabase/` — migrations SQL, policies RLS, seed
- `docs/prototype/flokiz-app-poc.html` — **prototype validé = spécification fonctionnelle** (écrans, textes, règles). Le consulter avant de redessiner un écran.
- `docs/specs/` — une fiche par fonctionnalité (objectif, critères d'acceptation, hors-périmètre). **Travailler à partir de la fiche**, la mettre à jour si le périmètre change.
- `docs/decisions/` — ADR : ne pas contredire sans écrire une nouvelle ADR.

## Commandes

```bash
npm run setup      # installer tout
npm run check      # format + lint + types + tests + build  → DOIT être vert avant de dire « terminé »
npm run mobile     # app mobile (Expo)
npm run backoffice # back-office (Vite)
```

Dans `apps/mobile`, ajouter une dépendance avec `npx expo install <paquet>` (versions compatibles avec le SDK), jamais `npm install` à l'aveugle.

## Branches et commits

- Jamais de commit direct sur `main` ni `develop`. Une branche par tâche : `feat/…`, `fix/…`, `chore/…`, `docs/…`. Voir `docs/BRANCHING.md`.
- Messages de commit : **Conventional Commits en anglais** (`feat(booking): …`). Un hook les vérifie.
- PR petites (< ~400 lignes), vers `develop`, avec la checklist du modèle de PR.

## Règles d'architecture non négociables

1. **Multi-club** : toute table métier a `club_id` ; toute nouvelle table a ses **policies RLS** et un **test d'isolation** (utilisateur du club A ≠ données du club B). Aucune constante de tarif/horaire/capacité « en dur » : c'est de la configuration du club (le prototype donne seulement les valeurs de démo de Flokiz).
2. **Argent = entiers en centimes** partout. Jamais de nombre décimal pour des dirhams.
3. **Le serveur décide** : prix final (remises incluses), places restantes, solde de carte, validité d'abonnement, validation de QR. L'app affiche et demande.
4. **Aucun secret dans le code.** Seules les variables `EXPO_PUBLIC_*` / `VITE_*` (publiques) sont lues côté client. Clé `service_role`, clés de paiement : Edge Functions uniquement.
5. **Données d'enfants = données sensibles** (loi 09-08 / CNDP) : collecter le minimum, jamais de vraies données hors production, pas de log de données personnelles.
6. Pas de photos/personnages dessinés : **vraies photos** du centre (retour explicite du propriétaire sur le prototype).

## Style de code

- TypeScript **strict** ; pas de `any` (utiliser `unknown` + vérification) ; pas de `// @ts-ignore`.
- **Préférer des fonctions simples et des types/objets de données aux classes.** N'introduire une classe que si c'est vraiment nécessaire, et l'expliquer.
- Identifiants et commentaires de code en **anglais**, textes affichés à l'utilisateur en **français**, documentation du dépôt en **français**.
- Règles métier = fonctions pures dans `src/domain/` (faciles à tester), séparées de l'interface.
- Test pour tout calcul de prix, de capacité ou de droit d'accès — avec des cas chiffrés.
- Écrans mobiles dans `apps/mobile/src/app/` (une route par fichier) ; **rien d'autre** dans ce dossier (pas de tests ni de composants). Composants dans `src/components/`, tests dans `__tests__/` ou à côté du code hors `src/app/`.
- Couleurs via `src/theme/` (palette de marque), jamais de valeur hexadécimale dans un écran. Polices via `fonts` (`src/theme/typography.ts`).
- `src/data/` = **données de démo temporaires** (en attendant la base de données) : à remplacer, jamais à enrichir pour de la vraie logique.

## Règles métier de départ (valeurs de DÉMO du prototype, à confirmer avec le gérant)

Capacité 60 enfants · ouverture 10 h–20 h · entrée 100 dh/enfant/heure · matinée 150 dh (lun–ven 10 h–13 h, 6 mois–3 ans) · remise fratrie 15 % (2 enfants) / 25 % (3 et plus) · carte 10 entrées 1 000 dh · abonnement mensuel 1 400 dh · pass famille 1 700 dh / 20 entrées.

## Avant de dire « terminé »

1. `npm run check` est vert.
2. Les critères d'acceptation de la fiche `docs/specs/…` sont tous vérifiés (et listés dans la PR).
3. Dire clairement ce qui n'a **pas** pu être testé (appareil réel, paiement réel, SMS réel).
