# Branches, commits et Pull Requests

Objectif : que `main` soit **toujours** livrable, que `develop` soit **toujours** testable, et que chaque tâche soit isolée dans sa propre branche — surtout quand l'IA écrit une partie du code.

## Le schéma

```
main        ●───────────────────────●────────────●   ← production (stores). Protégée. Chaque point = une version (tag v0.1.0…)
             \                     / \          /
develop       ●──●──────●────●────●───●────●────●    ← intégration + version de TEST (TestFlight / Play interne / web test)
                  \    /      \  /
feat/booking-slots ●──●        ●──●  feat/card-qr-checkin   ← une branche courte par tâche (quelques jours max)
```

| Branche                          | Rôle                          | Qui y écrit ?                      | Déploie vers                           |
| -------------------------------- | ----------------------------- | ---------------------------------- | -------------------------------------- |
| `main`                           | Code en production            | Uniquement par PR depuis `develop` | Production (stores, web)               |
| `develop`                        | Code intégré, prêt à tester   | Uniquement par PR depuis `feat/*`… | Environnement de **test**              |
| `feat/<sujet>`                   | Une fonctionnalité            | Toi + l'IA                         | rien (preview éventuelle)              |
| `fix/<sujet>`                    | Correction d'un bug           | Toi + l'IA                         | rien                                   |
| `chore/<sujet>` / `docs/<sujet>` | Outillage, dépendances / docs | Toi + l'IA                         | rien                                   |
| `hotfix/<sujet>`                 | Bug urgent **en production**  | Part de `main`                     | Production, puis report dans `develop` |

Noms : minuscules, tirets, courts — `feat/auth-sms-login`, `fix/capacity-off-by-one`.

## Les 4 branches de départ

Créées à partir de `develop`, dans cet ordre (chacune dépend de la précédente) :

1. `feat/db-schema-multiclub` — tables, `club_id`, règles de sécurité, tests d'isolation
2. `feat/auth-sms-login` — connexion par SMS (parent) et rôle gérant
3. `feat/booking-slots` — créneaux, capacité (60), réservation, prix calculé côté serveur
4. `feat/card-qr-checkin` — carte d'abonnement digitale, QR code, check-in à l'entrée

Chacune a sa fiche dans [`docs/specs/`](specs/) (objectif, critères d'acceptation, hors-périmètre).

## Au quotidien (le cycle d'une tâche)

```bash
# 1. Partir de develop à jour
git switch develop && git pull

# 2. Créer sa branche
git switch -c feat/booking-slots

# 3. Travailler, puis committer souvent (petits commits)
git add -A
git commit -m "feat(booking): calculer les places restantes par créneau"

# 4. Avant de pousser : tout vérifier
npm run check

# 5. Pousser et ouvrir la Pull Request vers develop
git push -u origin feat/booking-slots
gh pr create --base develop --fill
```

Puis : la CI tourne → tu relis la PR (même seul : c'est là qu'on repère les erreurs de l'IA) → **Squash and merge** → la branche est supprimée.

### Règles d'or

- **Une branche = une tâche**, une PR = **moins de ~400 lignes** si possible. Une grosse PR n'est plus relisible.
- **Jamais de commit direct** sur `main` ou `develop`.
- **Jamais de secret** dans git (clés, mots de passe). Les fichiers `.env*` sont ignorés ; seul `.env.example` est versionné.
- Si la CI est rouge, on corrige **avant** de fusionner. Pas d'exception.

## Messages de commit (Conventional Commits)

Format : `type(portée): description à l'impératif, en anglais, sans point final`

| Type       | Quand                                               |
| ---------- | --------------------------------------------------- |
| `feat`     | Nouvelle fonctionnalité visible                     |
| `fix`      | Correction de bug                                   |
| `docs`     | Documentation seulement                             |
| `refactor` | Réorganisation du code sans changer le comportement |
| `test`     | Ajout/modification de tests                         |
| `chore`    | Outillage, dépendances, configuration               |
| `ci`       | Pipeline GitHub Actions                             |
| `perf`     | Amélioration de performance                         |
| `build`    | Build, EAS, dépendances de build                    |

Portées usuelles : `auth`, `booking`, `card`, `payments`, `backoffice`, `mobile`, `db`, `ci`, `docs`.

Exemples : `feat(card): show QR code on subscription card` · `fix(booking): prevent overbooking at capacity` · `chore(deps): bump prettier`

Un hook git (commitlint) **refuse** un message mal formé — c'est voulu : il alimente le journal des changements automatique.

## Fusionner

- `feat/*`, `fix/*`… → `develop` : **Squash and merge** (un seul commit propre par tâche).
- `develop` → `main` : **Create a merge commit** (on garde l'historique), puis on pose un tag :
  ```bash
  git switch main && git pull
  git tag v0.1.0 && git push --tags
  ```
- `hotfix/*` → `main` (PR), **puis** `main` → `develop` pour ne pas perdre la correction.

## Versions (SemVer)

`MAJEUR.MINEUR.CORRECTIF` — `v0.x.y` pendant le MVP et le pilote ; `v1.0.0` au lancement public. Les numéros de _build_ iOS/Android sont incrémentés automatiquement par EAS.

## Protections à activer sur GitHub

`Settings → Branches` (ou le script `scripts/github-bootstrap.sh`) :

- **`main`** : PR obligatoire · statut `check` obligatoire · pas de force-push · pas de suppression
- **`develop`** : statut `check` obligatoire · pas de force-push

> ⚠️ Sur un dépôt **privé**, GitHub ne propose les protections de branche qu'avec un plan payant (Pro/Team). Sur le plan gratuit : soit dépôt public (le code ne contient aucun secret mais le métier est visible), soit on s'astreint à la discipline ci-dessus — le hook local et la CI restent actifs.
