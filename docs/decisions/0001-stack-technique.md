# ADR 0001 — Pile technique

- **Statut** : acceptée
- **Contexte** : un seul développeur (consultant senior, pas de pratique du développement mobile) assisté par l'IA ; 15 h/semaine ; cible 1 000 clients ; iOS, Android et web ; mise en production avec paiement récurrent et données d'enfants.

## Décision

| Couche            | Choix                                                                   | Pourquoi                                                                                                     |
| ----------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| App mobile        | **React Native + Expo + TypeScript** (Expo Router)                      | Un seul code pour iOS + Android (+ web), builds dans le cloud, mises à jour OTA, très bien maîtrisé par l'IA |
| Back-office       | **Vite + React + TypeScript**, pensé tablette                           | Même langage que le mobile ; simple à héberger en site statique                                              |
| Base + auth + API | **Supabase** (PostgreSQL, SMS OTP, Storage, Edge Functions)             | SQL standard (compétence acquise), sécurité par ligne (RLS), région UE, pas de serveur à administrer         |
| Qualité           | TypeScript strict, ESLint/oxlint, Prettier, Jest/Vitest, GitHub Actions | Filet de sécurité indispensable quand l'IA écrit du code                                                     |
| Suivi des erreurs | Sentry (à brancher en Phase 1)                                          | Savoir qu'un client est bloqué avant qu'il n'appelle                                                         |

## Conséquences

- ✅ Un langage (TypeScript) pour tout ; l'expérience SQL de l'équipe sert directement.
- ✅ Pas de Mac ni de Xcode requis pour fabriquer les builds (EAS cloud).
- ⚠️ Verrouillage modéré sur Supabase : atténué par du SQL standard et des migrations versionnées (portables vers un PostgreSQL ordinaire).
- ⚠️ Expo impose un rythme de mises à jour (voir `docs/SETUP.md` §7).
- ❌ Écartés : Swift + Kotlin natifs (double travail), Flutter (écosystème paiement/outillage IA moins direct ici), Firebase (modèle NoSQL moins adapté aux règles métier relationnelles).
