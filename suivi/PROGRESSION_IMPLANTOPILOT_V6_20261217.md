# ImplantoPilot - progression V6 au 17 decembre 2026

## Decisions
- Depot public exclusif : Bastian872/ImplantoPublic. Ne pas utiliser le depot prive.
- Preserver l'installation principale 0.1.1, Dashboard Excel V27, profils V3/V5/V6, coffres et sauvegardes.
- Donnees fictives seulement. Aucune utilisation de donnees patients reelles avant validation de securite et conformite.
- Ne pas refaire les tests deja valides. Regrouper les travaux et controles en une seule livraison.
- Test sur deuxieme ordinateur reporte : utilisateur ne dispose pas de ce materiel.

## Fonctionnalites deja realisees et preuves Windows
- Installation 0.1.1, coffre chiffre, fiche fictive et persistance : deja testes dans l'historique (23 tests initiaux et deux controles de recuperation).
- Import fictif Juxta des trois centres, anti-doublons, qualifications de rendez-vous manques/annules/reportes, simulation quotidienne 7 h et historique conserve apres redemarrage : deja testes. La recuperation automatique Desmos/Juxta est declaree realisee par l'utilisateur ; validation en conditions reelles non prouvee.
- Deux sauvegardes .ipv successives distinctes de 94 256 octets chacune, sans ecrasement constate.
- Restauration V6 par interface avec affichage SOURCE/DESTINATION et copie de protection .before-restore. Contenu SQLite dechiffre identique a la source : 94 208 octets, SHA256 e4a2445940daf492eb52988302cd36e283b939c7bd35fb25736894d23136598e. PRAGMA integrity_check = ok.
- Coffre V6 rouvert apres fermeture. Six cartes d'alertes visibles : cinq categories du parcours a zero et alertes generales a un. Navigation vers fiche fictive depuis l'alerte et lecture seule confirmees par captures.
- Isolation stricte ajoutee au main.js de la copie Windows (IP_FAIL_CLOSED_DEMO_V1). Deux essais de refus sous Electron : sans IP_TEST_USERDATA_DIR et avec profil invalide sans marqueur ; erreurs attendues, processus termines. Ouverture du profil V6 autorise confirmee.
- Audit statique Windows : contextIsolation:true, nodeIntegration:false, sandbox:true presents ; 21 occurrences de access.requireAccess() (exhaustivite non prouvee), restrictions de navigation, controle HTTPS/domaine Juxta presents.
- ACL dossier code et profil V6 : SYSTEME, Administrateurs, utilisateur Windows avec FullControl. Copies conservees : une .before-restore de 86064 octets, une .bak de 86064 octets et cinq .bak de 94256 octets.

## Code Windows modifie localement (non synchronise automatiquement sur GitHub)
- main.js : affichage source/destination de restauration, compteurs du parcours et isolation stricte.
- renderer.js : six cartes d'alertes et lecture seule des fiches ouvertes depuis Alertes.
- ip-parcours-alerts-ui.js : libelle du parcours clarifie.
- Les originaux .bak sont conserves sur Windows. Ne pas publier les coffres ni les sauvegardes chiffrees.

## Points ouverts
1. Audit exhaustif des canaux IPC, chemins de modification et dependances.
2. Gestion des fichiers temporaires et des pannes dans encrypted-database.js, secure-vault.js, restore-vault.js et backup-service.js ; tests uniquement sur copies fictives.
3. Validation de la connexion Juxta reelle, de l'import reel et des regles metier cliniques.
4. Securite/conformite pour donnees de sante reelles NON certifiees.
5. Deuxieme ordinateur indisponible : test reporte.
6. Comparer les sources publiques avec la copie Windows V6 avant toute publication de code de production.

## Reprise
Poursuivre en autonomie la revue des modules sensibles, corriger seulement les risques prouves, tester sur copies fictives, consolider une livraison unique. Ne pas retester sauvegardes, restauration, integrite SQLite, six compteurs, lecture seule ou les deux refus de demarrage deja valides.

## Commits historiques connus
- sauvegarde-juxta-windows-20261217 : 4126e0880631b31a2282b15c8db9f9c8e89507f4
- sauvegarde-alertes-parcours-20261217 : 22d416735007cdfc6ce59d654152395f82498ba4

Document de suivi uniquement : aucune donnee patient reelle, aucun mot de passe, aucune sauvegarde .ipv ou secret publie.
