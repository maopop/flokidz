# 02 — Connexion par SMS et rôles

- **Branche** : `feat/auth-sms-login` · **Dépend de** : 01 · **Estimation** : 15–20 h

## Objectif

Un parent se connecte avec **son numéro de téléphone** (code reçu par SMS), reste connecté, et arrive sur son espace. Un gérant ou un membre du staff, reconnu **par son rôle**, accède à l'espace gérant. Les deux parcours sont séparés.

## Règles métier

- **Identifiant = numéro de téléphone** au format international (E.164), `+212…` par défaut pour le Maroc.
- **Pas de mot de passe** : code à usage unique (OTP) de 6 chiffres, valable quelques minutes, nombre d'essais limité.
- Le **rôle** vient de la base (`club_members`), jamais d'un choix fait dans l'app : un numéro sans rôle = parent.
- Session conservée de façon sécurisée sur le téléphone (Keychain iOS / Keystore Android), pas dans un stockage lisible.
- **Déverrouillage biométrique local** (Face ID / empreinte) pour rouvrir l'app, activable par l'utilisateur. Aucune photo ni donnée biométrique n'est envoyée au serveur (loi 09-08 : on évite le « selfie » centralisé).
- ⚠️ À confirmer : durée de session, politique en cas de changement de numéro (support + e-mail de récupération ?).

## Critères d'acceptation

- [ ] Écrans : saisie du numéro → saisie du code → (première fois) prénom/nom → accueil
- [ ] Un numéro invalide est refusé avec un message clair en français
- [ ] Code faux/expiré : message clair ; au-delà de N essais, blocage temporaire
- [ ] Renvoyer le code possible après un délai (compte à rebours affiché)
- [ ] La session survit à la fermeture de l'app ; déconnexion possible
- [ ] Un membre `manager`/`staff` d'un club voit l'entrée « Espace gérant » ; un parent ne la voit pas **et** ne peut pas appeler les routes du gérant (test côté base, pas seulement côté écran)
- [ ] Back-office web : même connexion par SMS ; accès refusé à un numéro sans rôle de club
- [ ] En dev/test : numéros de test avec code fixe (pas de SMS réel facturé) documentés dans `docs/ENVIRONMENTS.md`
- [ ] Déverrouillage biométrique optionnel fonctionnel (ou reporté explicitement dans la PR avec une issue)

## Tests attendus

- [ ] Fonctions pures : normalisation/validation des numéros (`0612345678` → `+212612345678`, cas invalides)
- [ ] Composants : écran de saisie du numéro et du code (états erreur, chargement)
- [ ] Base : un parent ne peut pas lire `club_members` d'un autre ; un manager d'un club n'a aucun droit sur un autre club
- [ ] Manuel (à lister dans la PR) : parcours complet sur appareil réel avec un vrai SMS

## Hors périmètre

Paiement · réservation · e-mail/mot de passe · connexion par réseaux sociaux · changement de numéro (support manuel au début).

## Questions ouvertes

- ⚠️ Fournisseur SMS (Twilio, MessageBird, opérateur marocain) : délivrabilité et prix au Maroc à tester **tôt**.
- ⚠️ Un compte parent peut-il être aussi gérant d'un club ? (oui par le modèle ; à valider côté UX)
