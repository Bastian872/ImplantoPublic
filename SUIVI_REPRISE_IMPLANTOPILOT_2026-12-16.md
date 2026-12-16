# ImplantoPilot : point de reprise au 16 décembre 2026

## Dernier état confirmé par l'utilisateur
- **ImplantoPilot 0.1.1 installé sur Windows et ouvert avec succès** depuis `C:\Users\basti\AppData\Local\implantopilot_bloc_a\app-0.1.1\ImplantoPilot Demo.exe` (commande conditionnelle de lancement exécutée, puis « ouverture 0.1.1 OK » confirmé).
- Version 0.1.1 compilée par Electron Forge, avec Setup.exe et ZIP. Le paquet contrôlé contient `restore-vault.js` et `better_sqlite3.node`, la vérification d'intégrité SQLite et **zéro fichier `.bak`**.
- Trois tests fictifs réussis avec Electron : base corrompue refusée, base valide acceptée et lisible, coffre fictif initial intact. Le test sous Node.js ordinaire avait échoué à cause d'une incompatibilité de version du module natif, résolue pour le test en utilisant Electron.
- Filtre permanent d'exclusion `.bak` ajouté à `forge.config.js`, sauvegardé sur GitHub, commit `e4e97465cd841bb504ddfbae183f331b78a75b71`.
- Protection SQLite ajoutée à `src/restore-vault.js`, sauvegardée sur GitHub dans l'historique antérieur au commit `e4e9746`.
- Avant installation, **14 fichiers fictifs** ont été copiés et vérifiés par empreinte dans `C:\Users\basti\AppData\Local\ImplantoPilot_Preinstallation_Backups\20261216_085147`. Cette sauvegarde locale n'est pas publiée sur GitHub.
- La compilation 0.1.1 a modifié localement `package.json` et `package-lock.json`. **Leur publication sur GitHub n'a pas été confirmée** : ne pas prétendre que le dépôt contient déjà les manifestes 0.1.1.
- Le code GitHub reste exclusivement sur le dépôt public `Bastian872/ImplantoPublic`, branche `sauvegarde-code-implantopilot-20261215`. Ne pas accéder au dépôt privé sans demande explicite.

## Travaux déjà acquis : ne pas refaire
- 23 tests initiaux et 2 tests de reprise historiques, tests de sauvegarde/restauration fictive, 7 simulations d'interruption, diagnostic technique V3, démarrage du paquet Windows, vérification de la persistance d'un fichier de démonstration avant/après redémarrage.
- Récupération automatique Desmos/Juxta déclarée développée par l'utilisateur ; validation réelle distincte et non confirmée.

## À faire après la pause
1. Vérifier la **conservation des données fictives dans l'interface** après passage à 0.1.1, sans refaire les anciens tests.
2. Valider le parcours complet de restauration depuis l'interface sur données fictives isolées, sans toucher au coffre utilisateur.
3. Vérifier les derniers points de sécurité, sans changer les autorisations Windows : plusieurs essais de retour arrière ACL ont échoué ; correction suspendue.
4. Publier, après vérification et exclusion de tout secret ou donnée sensible, les manifestes `package.json` et `package-lock.json` de la version 0.1.1 si absents du dépôt.
5. Tester sur un deuxième ordinateur seulement quand l'utilisateur en disposera ; il n'en a pas actuellement.

## Limites importantes
- Application de démonstration uniquement, **aucune donnée patient réelle**.
- L'installation et l'ouverture 0.1.1 sont confirmées, mais la conservation de toutes les données et la sécurité globale ne sont pas encore certifiées.
- Ne jamais publier de coffre chiffré, base SQLite, sauvegarde, mot de passe ou données patient sur le dépôt public.
- L'utilisateur fait une pause. Reprendre exactement à cet état, sans demander de ZIP ni répéter les validations acquises.
