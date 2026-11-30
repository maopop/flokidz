# Prototype Flokiz (spécification vivante)

`flokiz-app-poc.html` est le prototype validé : un seul fichier HTML qu'on ouvre dans un navigateur (ou sur un téléphone). Il contient les écrans, les textes, les thèmes, les parcours **client** et **gérant**, et les règles de démonstration.

## À quoi il sert maintenant

- **Référence fonctionnelle** : avant de coder un écran, l'ouvrir et reproduire le comportement.
- **Support de discussion** avec le gérant pour valider les règles (tarifs, remises, horaires).
- **Jamais du code à recopier** : c'est un prototype jetable (données en mémoire, calculs dans l'interface, aucune sécurité). Le vrai code suit les ADR de `docs/decisions/`.

## Ce qu'il montre (v8)

Espace client (carte digitale, réservation à l'heure, offres, goûters, heures en plus, paiements/contrats, événements) · espace gérant (tableau de bord, parc, clients, achats) · thèmes et animations (avec retour à « l'ancien style ») · page d'entrée avec une seule affiche d'événement et un appel à l'action · photos réelles (pas de personnages dessinés).

## Limites connues

Les prix, remises, horaires et la capacité sont des **valeurs de démonstration** à confirmer avec le gérant ; la connexion, le paiement et la signature de contrat sont simulés.
