# ADR 0002 — Multi-clubs dès le premier jour

- **Statut** : acceptée
- **Contexte** : l'app sert d'abord Flokiz, puis d'autres centres. Ajouter la notion de « club » après coup oblige à toucher toutes les tables, tous les écrans et toutes les règles de sécurité.

## Décision

1. **Chaque table métier porte une colonne `club_id`** (réservations, cartes, tarifs, créneaux, achats, événements…).
2. L'**isolation est garantie par la base** (RLS Supabase), pas par l'application : un gérant ou un parent ne peut lire/écrire que les lignes de ses clubs, même si l'app est boguée ou modifiée.
3. Les **tarifs, horaires, capacité et règles de remise sont des données de configuration du club** (table `club_settings` / `pricing_rules`), pas des constantes dans le code. Les valeurs du prototype (capacité 60, 10 h–20 h, 100 dh/heure…) ne sont que le **jeu de données de Flokiz**.
4. Chaque PR qui ajoute une table ajoute aussi **son test d'isolation** (un utilisateur du club A ne voit rien du club B).
5. L'app mobile démarre sur `EXPO_PUBLIC_DEFAULT_CLUB_SLUG=flokiz` ; la sélection du club (ou une app « marque blanche » par club) viendra plus tard sans changer le modèle.

## Conséquences

- ✅ Un deuxième club = des lignes de données, pas un projet.
- ⚠️ Un peu plus de rigueur dès la première migration (jointures, policies, tests).
- ⚠️ Les tests d'isolation sont **non négociables** : c'est le risque n°1 d'une app multi-clubs (fuite de données d'enfants entre centres).
