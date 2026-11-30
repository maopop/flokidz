# Déployer le prototype (démonstration)

Le prototype (`docs/prototype/flokiz-app-poc.html`) est une page web autonome. On peut la publier sur Internet pour l'ouvrir sur un téléphone, la montrer au gérant, et l'ajouter sur l'écran d'accueil comme une vraie app. **Ce n'est pas l'application finale** : voir « Limites » plus bas.

## Comment ça marche

- Le fichier reste à un seul endroit dans git (`docs/prototype/`).
- `node scripts/build-prototype.mjs` fabrique le dossier `dist-prototype/` : le prototype + un manifeste + une icône Flokiz (`scripts/prototype-static/`). C'est ce dossier qui est publié.
- À chaque fusion dans la branche choisie, l'hébergeur reconstruit et republie tout seul.

## Mise en ligne (une seule fois, ~5 minutes, dans le navigateur)

Hébergeurs gratuits qui conviennent (compte gratuit, connexion avec GitHub) : **Netlify** (le plus simple, déjà préconfiguré par `netlify.toml`) ou **Cloudflare Pages**. Vercel convient techniquement, mais son offre gratuite est réservée à un usage non commercial.

1. Fusionne d'abord la branche `feat/deploy-prototype` dans `develop` (Pull Request sur GitHub → **Squash and merge**).
2. Sur l'hébergeur : « Add new site » → « Import an existing project » → GitHub → autorise le dépôt `flokidz`.
3. Réglages (Netlify les lit tout seul dans `netlify.toml`, sinon à saisir) :

   | Réglage                | Valeur                             |
   | ---------------------- | ---------------------------------- |
   | Branche de production  | `develop`                          |
   | Commande de build      | `node scripts/build-prototype.mjs` |
   | Dossier à publier      | `dist-prototype`                   |
   | Variable (si demandée) | `HUSKY` = `0`                      |

4. Déploie. L'hébergeur donne une adresse du type `https://xxxx.netlify.app`.

## Sur l'iPhone

Ouvre l'adresse dans **Safari** → bouton Partager → **Sur l'écran d'accueil**. L'icône Flokiz apparaît et le prototype s'ouvre en plein écran, sans barre de Safari.

## À savoir avant de partager l'adresse

- **L'adresse est publique** : toute personne qui la connaît peut l'ouvrir. Elle contient les vraies photos du centre. La page demande aux moteurs de recherche de ne pas l'indexer, mais ce n'est pas une protection. Ne la diffuse qu'aux personnes concernées. Pour une vraie protection (mot de passe), il faut l'offre payante de l'hébergeur ou Cloudflare Access.
- Le nom de domaine n'a pas d'importance pour une démo ; on le choisira pour la vraie app.

## Limites (à dire clairement au gérant)

- Tout est **simulé** : pas de vrais comptes, pas de vrai paiement, pas de vraie base de données. Les données sont en mémoire et reviennent à zéro (bouton « Reset »).
- Les prix et règles sont des **valeurs de démonstration**.
- Aucune sécurité : à ne jamais utiliser avec de vraies données de clients ou d'enfants.
- Pour l'App Store, ce prototype ne peut pas servir tel quel : l'app réelle (`apps/mobile`) reprend son apparence écran par écran (voir `docs/specs/`).
