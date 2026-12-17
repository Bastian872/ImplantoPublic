# ImplantoPilot DEMO V1 - Registre unique des preuves

## Reference choisie
- Application Windows transportable `ImplantoPilot_Demo_Transportable_V1` sur le PC de l'utilisateur.
- Code de travail public : `Bastian872/ImplantoPublic`, branche `lot1-v2-qualifications-20261217`.
- La correspondance binaire/source n'est PAS prouvee.

## Preuves acquises
- [Windows utilisateur, confirme] Le paquet transportable ouvre le tableau de bord.
- [Windows utilisateur, confirme] Creation du paquet transportable, lanceurs inclus, aucun coffre copie selon le rapport du script.
- [Virtuel, analyse statique] Sept controles sur le script de preparation du paquet ; aucun test Electron Linux/Windows sur le binaire transportable.
- [Historique Windows, autre profil V6] Restauration via interface et integrite SQLite sur donnees fictives ; non transposable automatiquement a DEMO V1.
- [GitHub] Six sources principales et 26 modules complementaires publies ; pas de preuve d'identite avec le binaire DEMO V1.

## Blocage P0 : contradiction de profils
Dans `lot1-v2/sources/main.js`, le garde `IP_LOT1_GARDE_PROFIL_V1` exige `USERPROFILE/Documents/IP_RESTAURATION_ISOLEE_LOT1_NEUF_V2`.
Le lanceur transportable genere par `IMPLANTOPILOT_CREER_PAQUET_TRANSPORTABLE.ps1` cible `USERPROFILE/Documents/IP_RESTAURATION_ISOLEE_LIVRAISON_DEMO_V1`.
Ces deux profils ne peuvent pas satisfaire le meme controle strict si ce main.js est celui du paquet. Cela ne prouve pas que le paquet Windows utilise cette source. Il faut donc etablir une correspondance fiable avant toute integration ou compilation.

## Autres observations statiques a verifier
- `main.js` calcule `alerts` et `parcoursAlerts` par des voies distinctes ; les compteurs peuvent diverger.
- La protection du profil utilise notamment des comparaisons de chemins et des marqueurs ; une revue de securite complete reste necessaire.
- Les modules sensibles `renderer.js`, `juxta-live.js` et `LOT1_COMPATIBILITE_MODULES.js` restent exclus de publication.
- Le code contient des fonctions de connexion Juxta mais l'import reel doit rester bloque tant que les champs et les controles ne sont pas valides.

## Decision de consolidation
1. Garder DEMO V1 comme seule reference fonctionnelle, sans la modifier.
2. Ne pas fusionner ni remplacer `main.js` avant comparaison avec le paquet reel.
3. Corriger les divergences dans une seule version consolidee, sur donnees fictives, puis executer les tests manquants seulement.
4. Aucun certificat de securite patient et aucune validation sur deuxieme Windows.
5. Ne jamais modifier 0.1.1, V6, les coffres, Dashboard Excel V27, ni utiliser le depot prive.

## Etat
Consolidation non terminee. Audit statique de la source GitHub partiel. Aucune nouvelle compilation Windows ni correction applicative appliquee.
