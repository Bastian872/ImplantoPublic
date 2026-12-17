# Revue statique ciblee - main.js GitHub et DEMO V1

Date : 17 decembre 2026. Lecture du fichier `lot1-v2/sources/main.js` de la branche `lot1-v2-qualifications-20261217` (blob `f17a0e40290d34e8a59f6cdac61b6086ee1b3468`). Cette revue concerne la source GitHub, **pas** le contenu integral du main.js Windows de DEMO V1 (empreinte Windows differente). Aucun test Electron execute dans cette revue.

## Constats precis

1. **Blocage du profil DEMO V1** : `init()` contient un controle strict `IP_RESTAURATION_ISOLEE_LOT1_NEUF_V2`, incompatible avec le profil DEMO V1 `IP_RESTAURATION_ISOLEE_LIVRAISON_DEMO_V1`. Ne pas remplacer le main.js fonctionnel Windows par ce fichier.
2. **Dependance non publiee** : les gestionnaires `juxta:open` et `juxta:refresh` chargent `./juxta-live`. Ce module est exclu de l'archivage public. Les fonctions concernees ne sont pas reconstructibles a l'identique depuis les seules sources publiees.
3. **Deux ensembles d'alertes** : `state()` expose `parcoursAlerts` via `ip-parcours-alerts` et `alerts` via `followupAlerts`, `clinical.clinicalAlerts` et `business.missedAlerts`. L'equivalence de leurs regles n'est pas demontree. Ne pas fusionner les compteurs sans regle explicite.
4. **Date et fuseau** : `state()` utilise `new Date().toLocaleDateString('en-CA')` sans fuseau explicite, alors que `ip:parcours:alerts` utilise `Europe/Paris`. Cela peut produire des dates divergentes selon le fuseau de l'ordinateur. Verification fonctionnelle requise.
5. **Controle du profil** : le code exige une variable d'environnement et un fichier marqueur, mais le nom de dossier et le marqueur ne constituent pas, a eux seuls, une preuve d'absence de donnees reelles ou de securite complete.
6. **Sauvegarde** : le code ouvre une destination en creation exclusive (`wx`) et verifie le dechiffrement du fichier ecrit. Ce sont des protections visibles dans la source, pas une validation sur la DEMO V1 Windows.
7. **Restauration** : le dialogue affiche SOURCE et DESTINATION avant confirmation. Le fonctionnement reel dans la version Windows de reference n'est pas etabli par cette lecture.

## Decisions

- Conserver DEMO V1 Windows comme reference de fonctionnement observe, avec empreintes documentees dans `IDENTITE_REFERENCE_DEMO_V1_20261217.md`.
- Ne pas remplacer son `main.js`, ne pas publier les modules exclus et ne pas manipuler les coffres existants.
- Avant correction : obtenir une comparaison **sans divulgation de secrets** des modules Windows de reference et des sources GitHub. Ne pas conclure qu'un patch est valide sans reconstruire et tester la copie de demonstration correspondante.
- Donnees fictives uniquement. Installations 0.1.1 et V6 et Dashboard Excel V27 preserves.
