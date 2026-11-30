# Fiches de fonctionnalités

Une fiche = une tranche de travail = une branche = une (ou quelques) Pull Request(s). On **écrit ou ajuste la fiche avant de coder** ; les critères d'acceptation servent de liste de contrôle à la relecture.

| N°  | Fiche                                                         | Branche                      | Dépend de  |
| --- | ------------------------------------------------------------- | ---------------------------- | ---------- |
| 01  | [Base de données multi-clubs](01-db-schema-multiclub.md)      | `feat/db-schema-multiclub`   | —          |
| 02  | [Connexion par SMS et rôles](02-auth-sms-login.md)            | `feat/auth-sms-login`        | 01         |
| 03  | [Créneaux et réservation](03-booking-slots.md)                | `feat/booking-slots`         | 01, 02     |
| 04  | [Carte digitale, QR et check-in](04-card-qr-checkin.md)       | `feat/card-qr-checkin`       | 01, 02, 03 |
| 05  | [Reprise du design du prototype](05-design-prototype-port.md) | `feat/design-prototype-port` | —          |

## Modèle d'une fiche

```
# NN — Titre
- Branche · Dépend de · Estimation (heures)
## Objectif            (1–2 phrases : ce que l'utilisateur peut faire à la fin)
## Règles métier       (chiffrées ; ce qui est à confirmer est marqué ⚠️)
## Critères d'acceptation  (cases à cocher, vérifiables)
## Tests attendus
## Hors périmètre      (ce qu'on ne fait PAS ici — évite de dériver)
## Questions ouvertes
```
