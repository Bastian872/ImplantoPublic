# ImplantoPilot DEMO V1 - Audit des dependances et reconstruction

## Source examinee
`lot1-v2/sources/main.js` dans la branche `lot1-v2-qualifications-20261217`, SHA blob `f17a0e40290d34e8a59f6cdac61b6086ee1b3468`.

## Constats statiques
1. Le code exige le profil `IP_RESTAURATION_ISOLEE_LOT1_NEUF_V2`, alors que le lanceur transportable prepare le profil `IP_RESTAURATION_ISOLEE_LIVRAISON_DEMO_V1`. Une reconstruction a partir de cette source sans correction ne correspondrait pas a la demonstration validee.
2. `main.js` fait appel a `./juxta-live`, absent des 32 sources publiees sur la branche de travail, car exclu par precaution. Il faut conserver cette exclusion tant que l'audit n'est pas termine.
3. `main.js` charge `index.html` et `preload.js`; le depot de sources publiees n'est pas une preuve de la presence de toutes les ressources de packaging. Ne pas annoncer une compilation reproductible.
4. `state()` construit `parcoursAlerts` et `alerts` avec des moteurs differents. Il faut definir la relation entre les compteurs avant unification de l'interface.
5. Le traitement `juxta:refresh` retourne un apercu et indique que l'import reel est bloque. Ne pas assimiler cette lecture a une synchronisation reelle validee.
6. Les tests de restauration V6 et d'ouverture du tableau de bord DEMO V1 concernent des profils distincts; ne pas fusionner leurs preuves.

## Decisions
- DEMO V1 transportable reste la reference fonctionnelle et n'est pas modifiee.
- Branche actuelle utilisee pour l'audit uniquement, sans remplacement des sources de l'application.
- Ne pas creer de nouvelle version Windows tant que la correspondance exacte avec le binaire valide n'est pas etablie.
- Aucune donnee patient reelle, aucune modification de 0.1.1, V6, coffres ou Dashboard Excel V27.

## Statut
Audit statique partiel termine; reconstruction, tests Electron, validation de securite et correspondance binaire/source NON effectues.
