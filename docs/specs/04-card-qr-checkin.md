# 04 — Carte digitale, QR et check-in

- **Branche** : `feat/card-qr-checkin` · **Dépend de** : 01, 02, 03 · **Estimation** : 20–25 h

## Objectif

La carte en carton disparaît : le parent présente sa **carte digitale** (QR code) à l'entrée, le staff la scanne, le système vérifie la réservation / les droits et enregistre l'arrivée. C'est la première boucle complète « je réserve → je viens → on me fait entrer ».

## Règles métier

- Une **carte** appartient à un parent (et couvre ses enfants) dans un club donné ; elle porte soit un **solde d'entrées**, soit une **période d'abonnement** (ces types sont créés par le gérant dans cette tranche ; l'achat en ligne viendra plus tard).
- Le **QR code est un jeton signé à courte durée de vie** (ex. 60 secondes, renouvelé automatiquement) : une capture d'écran ne sert pas. Il ne contient **aucune donnée personnelle lisible**.
- Le **check-in** est validé **par le serveur** : jeton valide et non expiré, bon club, réservation du jour correspondante (ou entrée libre si le club l'autorise), droits suffisants. Il **débite** une entrée ou vérifie la validité de l'abonnement, **une seule fois** par jeton (idempotent).
- Hors connexion : l'app affiche toujours la carte et son dernier QR connu (qui sera refusé s'il a expiré — message clair pour le parent).
- ⚠️ Règle d'arrivée en avance/en retard par rapport au créneau (tolérance en minutes) : à confirmer.

## Critères d'acceptation

- [ ] Écran « Ma carte » : nom, enfants couverts, solde ou validité, QR qui se renouvelle
- [ ] Back-office (tablette) : écran « Scanner » avec la caméra → résultat plein écran **vert / rouge** + motif (« Valide — 2 enfants », « Expiré », « Aucune réservation », « Solde insuffisant », « Autre club »)
- [ ] Fonction serveur `check_in(token)` transactionnelle et idempotente (rescanner le même jeton ne débite pas deux fois)
- [ ] Le gérant peut créer une carte / créditer des entrées pour un parent (écran simple dans le back-office)
- [ ] Journal des entrées visible par le gérant (qui, quand, par quel membre du staff)
- [ ] Un membre `staff` peut scanner mais pas créditer ; un parent ne peut pas appeler `check_in`

## Tests attendus

- [ ] Jeton : valide / expiré / falsifié / rejoué (même jeton deux fois) / d'un autre club
- [ ] Débit : solde 1 → check-in OK → solde 0 → 2ᵉ check-in refusé ; abonnement expiré refusé
- [ ] **Isolation** : un staff du club A ne peut pas valider la carte d'un client du club B
- [ ] Composants : écran du QR (rafraîchissement, hors ligne), résultat de scan vert/rouge
- [ ] Manuel (à lister dans la PR) : scan réel téléphone → tablette (lumière, distance)

## Hors périmètre

Achat de carte en ligne et paiement · prélèvement mensuel et contrat · carte Apple Wallet / Google Wallet (idée pour plus tard) · reconnaissance faciale.

## Questions ouvertes

- ⚠️ Une carte familiale partagée par deux parents (deux téléphones) ?
- ⚠️ Faut-il imprimer un secours (QR papier) pour les parents sans téléphone chargé ?
