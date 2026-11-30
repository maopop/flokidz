#!/usr/bin/env bash
# Crée le dépôt GitHub « flokiz », y pousse toutes les branches et règle les protections.
#
# Prérequis : « gh auth login » déjà fait, et ce dépôt local à jour (git status propre).
# Usage     : bash scripts/github-bootstrap.sh [private|public]      (défaut : private)
#
# Ce que fait le script (dans l'ordre) :
#   1. crée le dépôt distant et l'ajoute comme « origin »
#   2. pousse toutes les branches (main, develop, feat/*) et les tags
#   3. met « develop » comme branche par défaut (les PR visent develop par défaut)
#   4. tente d'activer les protections de branche (main, develop) — voir docs/BRANCHING.md
#
# Il ne supprime ni ne réécrit rien. Tu peux le relancer sans risque.
set -euo pipefail

VISIBILITY="${1:-private}"
case "$VISIBILITY" in private | public) ;; *) echo "Argument invalide : private ou public" >&2; exit 1 ;; esac

command -v gh >/dev/null || { echo "gh est absent : brew install gh" >&2; exit 1; }
gh auth status >/dev/null 2>&1 || { echo "Non connecté : lance « gh auth login »" >&2; exit 1; }

OWNER="$(gh api user --jq .login)"
REPO="flokiz"
FULL="$OWNER/$REPO"

if gh repo view "$FULL" >/dev/null 2>&1; then
  echo "→ Le dépôt $FULL existe déjà, on le réutilise."
  git remote get-url origin >/dev/null 2>&1 || git remote add origin "https://github.com/$FULL.git"
else
  echo "→ Création de $FULL ($VISIBILITY)…"
  gh repo create "$FULL" "--$VISIBILITY" --source=. --remote=origin \
    --description "Flokiz — cartes d'abonnement, réservation et gestion de centres de jeux pour enfants"
fi

echo "→ Poussée de toutes les branches…"
git push --all -u origin
git push --tags origin || true

echo "→ Branche par défaut : develop"
gh repo edit "$FULL" --default-branch develop

echo "→ Réglages du dépôt (fusion par squash, suppression auto des branches fusionnées)…"
gh repo edit "$FULL" --enable-squash-merge --enable-merge-commit --delete-branch-on-merge

protect() {
  # $1 = branche ; $2 = « pr » pour exiger une Pull Request
  local branch="$1" need_pr="$2" body
  if [ "$need_pr" = "pr" ]; then
    body='{"required_status_checks":{"strict":true,"contexts":["check"]},"enforce_admins":false,"required_pull_request_reviews":{"required_approving_review_count":0},"restrictions":null,"allow_force_pushes":false,"allow_deletions":false}'
  else
    body='{"required_status_checks":{"strict":true,"contexts":["check"]},"enforce_admins":false,"required_pull_request_reviews":null,"restrictions":null,"allow_force_pushes":false,"allow_deletions":false}'
  fi
  if echo "$body" | gh api -X PUT "repos/$FULL/branches/$branch/protection" --input - >/dev/null 2>&1; then
    echo "  ✅ protection activée sur $branch"
  else
    echo "  ⚠️  protection impossible sur $branch (dépôt privé + plan gratuit ?) — voir docs/BRANCHING.md"
  fi
}

echo "→ Protections de branche…"
protect main pr
protect develop no-pr

echo
echo "Terminé : https://github.com/$FULL"
echo "Prochaine étape : ouvrir une première PR  →  gh pr create --base develop --head feat/db-schema-multiclub"
