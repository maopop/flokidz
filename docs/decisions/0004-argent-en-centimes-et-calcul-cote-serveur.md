# ADR 0004 — Argent en centimes, prix et places calculés côté serveur

- **Statut** : acceptée
- **Contexte** : l'app gère des paiements, des abonnements, des remises fratrie/famille et une capacité limitée. Une erreur d'arrondi ou un prix calculé dans l'app (donc falsifiable) a un coût financier direct.

## Décision

1. **Tous les montants sont des entiers en centimes** (100 dh = `10000`), en base (`integer`/`bigint`) comme en TypeScript. Conversion en texte uniquement à l'affichage (`formatDirhams`, `apps/mobile/src/domain/money.ts`).
2. **Le serveur est la seule source de vérité** pour : le prix d'une réservation (remises incluses), les places restantes d'un créneau, le solde d'une carte, la validité d'un abonnement. L'app **affiche** et **demande** ; elle ne décide pas.
3. Les opérations sensibles (réserver, débiter une entrée, valider un QR) passent par des **fonctions SQL / Edge Functions transactionnelles** (verrou sur le créneau pour éviter la sur-réservation).
4. Les règles de prix sont couvertes par des **tests unitaires/SQL avec des cas chiffrés** (fratrie 15 % pour 2 enfants, 25 % pour 3 et plus, tarif matinée 6 mois–3 ans, etc. — valeurs à confirmer par le gérant).

## Conséquences

- ✅ Pas d'erreur d'arrondi flottant ; pas de triche possible depuis un téléphone modifié.
- ✅ Une règle de prix = un seul endroit à tester.
- ⚠️ L'app a besoin du réseau pour réserver/payer (acceptable). Mode hors-ligne limité au **QR de la carte** et à la consultation.
