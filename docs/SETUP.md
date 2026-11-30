# Installer son poste de développement (Mac)

Durée : 30–45 minutes, une seule fois. Le Mac perso est le poste de développement ; le PC Windows du bureau peut servir à relire du code et gérer GitHub, mais pas à lancer le simulateur iOS.

## 1. Outils de base

```bash
# Homebrew (gestionnaire de paquets) — si pas déjà installé : https://brew.sh
brew install git gh nvm

# Node 22 (la version est dans le fichier .nvmrc du dépôt)
mkdir -p ~/.nvm   # puis ajouter les 2 lignes que « brew info nvm » indique dans ~/.zshrc
nvm install 22 && nvm use 22
node -v           # → v22.x
```

Éditeur conseillé : **VS Code** — à l'ouverture du dossier, accepter les extensions recommandées (Prettier, ESLint, Expo Tools).

## 2. GitHub

```bash
gh auth login                      # choisir GitHub.com → HTTPS → navigateur
git config --global user.name  "Ton Nom"
git config --global user.email "ton@email"
git config --global init.defaultBranch main
```

Créer le dépôt distant et y pousser le code : voir `scripts/github-bootstrap.sh` (lire l'en-tête du script avant de le lancer).

## 3. Récupérer le projet et vérifier

```bash
git clone https://github.com/<ton-compte>/flokiz.git
cd flokiz
bash scripts/setup-check.sh        # vérifie Node, git, etc.
npm run setup                      # installe les dépendances (3 dossiers)
npm run check                      # doit finir sans erreur
```

## 4. Voir l'app mobile

**Le plus simple (iPhone/Android réel)** : installer **Expo Go** depuis le store, puis

```bash
npm run mobile
```

et scanner le QR code (appareil photo sur iPhone, Expo Go sur Android). Le téléphone et le Mac doivent être sur le même Wi-Fi.

**Simulateur iPhone** : installer **Xcode** depuis l'App Store (≈ 10 Go), ouvrir Xcode une fois pour accepter la licence, puis dans le terminal d'Expo appuyer sur `i`.

> Quand l'app utilisera des modules natifs absents d'Expo Go (paiement, caméra QR avancée…), on passera à un **client de développement** : `eas build --profile development`. Les builds se font dans le cloud d'Expo : **pas besoin de Xcode pour construire**, seulement pour le simulateur.

## 5. Voir le back-office

```bash
npm run backoffice      # ouvre http://localhost:5173
```

## 6. Variables d'environnement

```bash
cp apps/mobile/.env.example     apps/mobile/.env.local
cp apps/backoffice/.env.example apps/backoffice/.env.local
```

Remplir avec les valeurs du projet Supabase **dev** (voir `docs/ENVIRONMENTS.md`). Ces fichiers ne sont jamais versionnés.

## 7. Mettre à jour Expo (quelques fois par an)

Expo publie une nouvelle version majeure (« SDK ») environ tous les 4 mois ; elle fixe les versions compatibles de React Native et des modules. On met à jour **en une fois, dans une branche dédiée** :

```bash
git switch develop && git pull && git switch -c chore/expo-sdk-upgrade
cd apps/mobile
npx expo install expo@latest --fix
npx expo-doctor
cd ../.. && npm run check
```

Dependabot **ignore volontairement** `expo*`, `react` et `react-native*` pour ne pas casser cet alignement.

## Dépannage rapide

| Symptôme                                       | Piste                                                                                    |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `command not found: node`                      | `nvm use 22` (ou rouvrir le terminal)                                                    |
| QR code scanné mais l'app ne charge pas        | Même Wi-Fi ? Sinon `npx expo start --tunnel`                                             |
| Erreur bizarre après changement de dépendances | `rm -rf node_modules && npm install` dans le dossier concerné ; `npx expo start --clear` |
| Commit refusé « subject may not be empty… »    | Message mal formé : voir `docs/BRANCHING.md` (Conventional Commits)                      |
| Commit refusé par le formatage                 | Normal : Prettier a reformaté ; refaire `git add -A && git commit`                       |
