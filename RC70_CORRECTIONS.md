# RC70 — Fluidité et nettoyage prudent

Cette révision conserve l’intégralité des fonctions, écrans, règles métier, rapports, cartographie et déplacements de la RC69.

## Optimisations internes
- Écriture du stockage local différée et exécutée hors du chemin critique de saisie, avec vidage sécurisé à la fermeture.
- Cache de sérialisation SQLite : les affaires inchangées ne sont plus reconverties intégralement à chaque frappe.
- Sauvegarde automatique décennale stabilisée : son minuteur n’est plus détruit et recréé à chaque modification.
- Miroir IndexedDB déplacé vers une période d’inactivité du navigateur.
- Retour visuel des boutons sans lecture forcée de mise en page, donc sans reflow global.

## Nettoyage
- Aucun fichier métier, schéma, image de référence, test, workflow GitHub ou composant fonctionnel supprimé.
- Les mécanismes historiques nécessaires à la compilation et à la restauration du package restent conservés.
