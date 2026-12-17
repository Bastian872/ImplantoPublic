# ImplantoPilot - Lot 1 audit statique du code

Sources examinees dans le depot public : secure-vault.js, encrypted-database.js, restore-vault.js. Aucun coffre ni donnee patient reel utilise. La copie Windows V6 contient des changements non encore synchronises dans ce depot.

## Protections existantes a conserver
- AES-256-GCM, sel aleatoire 16 octets, vecteur 12 octets, derive de cle scrypt, mot de passe minimum 12 caracteres.
- encrypted-database.js : ouverture exclusive du .tmp (wx), fsync, controle du contenu dechiffre, archivage .previous et retour arriere sur echec de renommage.
- restore-vault.js : entete SQLite, PRAGMA integrity_check en memoire, refus si .restore-tmp ou .before-restore existent, protection avant remplacement et retour arriere sur erreur de renommage.
- Windows V6 : restauration, comparaison de contenu, integrity_check, deux refus de demarrage non autorise et demarrage autorise deja testes avec donnees fictives.

## Risques identifies et limites
1. P1 : secure-vault.js/saveEncrypted verifie existsSync(destination), puis renameSync(tmp,destination) ; creation concurrente entre ces deux operations non reservee exclusivement. Le bouton backup:create de la copie V6 utilise deja openSync(...,'wx') : ne pas le remplacer. Verifier si saveEncrypted reste appele.
2. P1 : encrypted-database.js conserve un .tmp en cas d'echec pour recuperation. Traiter ce fichier comme un coffre sensible, examiner les permissions et ne pas le supprimer sans controle.
3. P2 : archivage .previous avec Date.now(), collision theorique de nom ; tests de panne et d'espace disque non effectues.
4. P2 : restore-vault.js nettoie .restore-tmp en finally et conserve .before-restore ; interruptions a tester uniquement sur copies fictives.
5. P1 : 21 occurrences access.requireAccess() relevees sous Windows, mais exhaustivite des canaux IPC non prouvee. Juxta reel et dependances non audites completement.

## Suite du lot 1
Comparer sources publiques et code Windows V6, corriger seulement les chemins prouves dangereux, tester sur copies fictives, auditer les canaux IPC et dependances, scanner les secrets avant toute publication de code. Ne pas retester les sauvegardes/restaurations deja validees. Ne pas modifier l'installation principale 0.1.1, Dashboard Excel V27, ni les coffres historiques.

## Etat
Audit statique des trois modules : effectue. Audit exhaustif, tests de panne et conformite pour donnees de sante reelles : NON valides.
