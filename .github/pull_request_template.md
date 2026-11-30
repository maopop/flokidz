## Quoi et pourquoi

<!-- 2-3 phrases. Lien vers la fiche : docs/specs/xx-nom.md -->

## Ce qui change pour l'utilisateur

<!-- Captures d'écran si l'interface change (téléphone et/ou tablette). -->

## Checklist

- [ ] `npm run check` passe en local (format, lint, types, tests, build)
- [ ] Des tests couvrent le nouveau comportement (surtout les règles métier : prix, places, droits)
- [ ] Toute nouvelle table a une colonne `club_id` + une règle RLS **et** un test d'isolation entre clubs
- [ ] Les prix et les places restantes sont calculés **côté serveur**, jamais dans l'app
- [ ] Les montants sont en **centimes** (entiers)
- [ ] Aucun secret dans le code (clés, mots de passe) ; `.env.example` à jour si besoin
- [ ] Les textes visibles sont en français et accessibles (contrastes, tailles)
- [ ] Documentation mise à jour (`docs/`) si une décision ou une procédure change

## Comment tester

<!-- Étapes pour relire/tester la PR, ex. « se connecter avec le numéro de test +212 600 000 001 ». -->
