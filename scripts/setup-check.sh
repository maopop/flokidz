#!/usr/bin/env bash
# Vérifie que le poste est prêt à développer Flokiz.
# Usage : bash scripts/setup-check.sh
set -u

ok=0
ko=0

check() {
  # $1 = nom, $2 = commande de version, $3 = message d'aide si absent
  if command -v "$2" >/dev/null 2>&1; then
    printf '  ✅ %-10s %s\n' "$1" "$("$2" --version 2>&1 | head -n 1)"
    ok=$((ok + 1))
  else
    printf '  ❌ %-10s absent → %s\n' "$1" "$3"
    ko=$((ko + 1))
  fi
}

echo "Vérification du poste…"
check "git" git "brew install git"
check "node" node "nvm install 22  (voir docs/SETUP.md)"
check "npm" npm "installé avec Node"
check "gh" gh "brew install gh  (nécessaire pour scripts/github-bootstrap.sh)"

if command -v node >/dev/null 2>&1; then
  major="$(node -p 'process.versions.node.split(".")[0]')"
  if [ "$major" -ge 22 ]; then
    echo "  ✅ Node $major (>= 22 requis)"
  else
    echo "  ❌ Node $major trop ancien : faire « nvm install 22 && nvm use 22 »"
    ko=$((ko + 1))
  fi
fi

if [ -d node_modules ] && [ -d apps/mobile/node_modules ] && [ -d apps/backoffice/node_modules ]; then
  echo "  ✅ dépendances installées"
else
  echo "  ⚠️  dépendances manquantes → npm run setup"
fi

echo
if [ "$ko" -eq 0 ]; then
  echo "Tout est prêt. Étape suivante : npm run check"
else
  echo "$ko élément(s) à corriger (voir ci-dessus et docs/SETUP.md)."
  exit 1
fi
