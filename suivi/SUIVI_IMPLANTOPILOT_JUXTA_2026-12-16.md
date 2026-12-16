# ImplantoPilot : progression du 16 décembre 2026

## Périmètre

Projet personnel Implantologie, trois centres : Villeurbanne, Lyon Lumières, Lyon Gambetta. Utilisation exclusive de données fictives lors des essais. L'installation principale Windows 0.1.1 et le Dashboard Excel V27 n'ont pas été modifiés par les étapes rapportées.

## Copie isolée locale

`C:\Users\basti\Documents\ImplantoPilot_Juxta_ISOLE_20261216_182933_237`

Cette copie et ses sauvegardes restent sur Windows ; ce fichier de suivi ne constitue **pas** une sauvegarde complète du code local.

## Validations confirmées par les sorties Windows et captures de l'utilisateur

- Copie isolée créée : 28 fichiers sources annoncés.
- Contrôle : 12 modules présents ; syntaxe de 26 fichiers JavaScript vérifiée ; protections conservées ; synchronisation Juxta désactivée.
- Ouverture Electron de la copie isolée confirmée ; tableau de bord et fiche Patient Démo A accessibles.
- Persistance d'une note fictive confirmée après clic sur Enregistrer, fermeture et réouverture.
- Coffre `.ipv` fictif : 3 centres, importation, réimportation sans doublons, statut actualisé, intégrité SQLite, fermeture et réouverture confirmées sous Electron.
- Module fictif `juxta-demo-import.js` et canal `juxta:demo-import` ajoutés à la copie isolée, avec sauvegarde préalable de `main.js`.
- Passerelle `preload.js` et bouton fictif ajoutés à la copie isolée, avec sauvegardes préalables.
- Le bouton a d'abord été inactif ; correctif par script JavaScript local et repositionnement dans la zone principale. Captures : premier clic **3 ajoutés, 0 actualisé** ; deuxième clic **0 ajouté, 3 actualisés**.
- Le fichier de démonstration `TEST_RDV_FICTIFS.json` a été copié dans la copie isolée ; le test distinct « 3 rendez-vous, 3 centres, aucune donnée modifiée » a réussi.

## Non validé / restant à faire

- La synchronisation **réelle** Desmos/Juxta n'est pas activée ni validée dans cette application. La récupération automatique antérieure est déclarée réalisée par l'utilisateur dans son autre flux, sans validation ici.
- Le déclenchement automatique quotidien reste à préparer et vérifier.
- La persistance des trois rendez-vous créés **depuis le bouton d'interface** après un nouveau redémarrage n'a pas encore été confirmée séparément ; les essais du coffre fictif direct ont réussi.
- La restauration complète par interface et deux sauvegardes successives restent non validées.
- La sécurité globale pour des données patients réelles n'est pas certifiée.
- Le transfert et fonctionnement sur un second ordinateur restent non testés.

## Sauvegarde et confidentialité

Ne pas publier de fichiers `.ipv`, bases de données, dossiers patients, profils Windows, clés, mots de passe, jetons ou journaux sensibles. Les copies Windows de `main.js`, `preload.js`, `index.html` et `juxta-demo-import.js` modifiés **ne sont pas incluses dans ce commit** : leur récupération et un contrôle de secrets sont requis pour sauvegarder réellement l'intégralité de la version testée. Ne pas utiliser le dépôt privé `Bastian872/ImplantoPilot`.

## Prochaine étape

Récupérer les quatre fichiers sources modifiés depuis la copie isolée, vérifier qu'ils ne contiennent ni secrets ni données patients, puis les publier sur la branche publique appropriée. Préserver l'original Windows 0.1.1 et le Dashboard Excel V27.
