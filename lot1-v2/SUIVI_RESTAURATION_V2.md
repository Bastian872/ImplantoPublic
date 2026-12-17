# LOT1 V2 - suivi de validation (donnees fictives)

## Confirme sous Windows par l'utilisateur
- Nouvelle copie Electron LOT1 V2 ouverte et authentification reussie.
- Apres correctif du handler `ip:qualifications:list`, redemarrage et ouverture du tableau de bord confirmes.
- Aucune erreur `Application verrouillee` observee lors du redemarrage.
- Deux sauvegardes distinctes `.ipv` de 94256 octets creees dans Telechargements ; leur dechiffrement n'a pas ete verifie.
- Coffres LOT1 V1 et V6 inchanges pendant le controle precedent (empreintes SHA256 identiques avant/apres).
- Empreinte du coffre V2 changee au redemarrage ; ceci ne demontre ni corruption ni identite du contenu en clair.

## Non valide
- Provenance interne et dechiffrement des deux sauvegardes V2.
- Restauration dans un nouveau profil isole et controle d'integrite SQLite.
- Persistance du contenu apres restauration et redemarrage.
- Synchronisation du code Windows complet : le depot contient seulement documentation et correctifs partiels.
- Securite pour donnees patients reelles.

## Precautions
Ne pas restaurer dans LOT1 V2, LOT1 V1, V6 ou installation principale 0.1.1. Ne pas modifier Dashboard Excel V27. Ne publier aucun coffre, mot de passe, fichier access.json, donnees patient ou sauvegarde sensible. Utiliser seulement des donnees fictives. Une etape d'audit en lecture seule du code et des empreintes precede toute restauration isolee.
