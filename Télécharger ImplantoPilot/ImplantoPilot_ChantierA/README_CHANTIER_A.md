# ImplantoPilot - Chantier A, version de développement

## Livré dans cette version
- Base du prototype Windows transmise par Bastian, conservée dans `src`.
- Nouvelle section **Suivi implantaire** : saisie et modification d'étapes liées à un identifiant patient.
- Types : devis, prise en charge, chirurgie, implant, empreinte, contrôle, prothèse, correspondant et autre.
- Statuts explicites : à prévoir, programmé, réalisé, reporté, refus patient, annulé, à vérifier.
- Montant, date, échéance, correspondant et note pour chaque étape.
- Alertes pour étapes à prévoir, à vérifier et échéances dépassées.
- Nouvelle table SQLite créée sans suppression des tables patients et rendez-vous existantes.
- Sauvegarde chiffrée existante conservée ; la nouvelle table fait partie du coffre chiffré.

## État et limites
**Version expérimentale, données fictives uniquement.**
- Test automatisé du nouveau module réussi avec `node:sqlite` ; syntaxe de tous les fichiers JavaScript vérifiée.
- L'intégration complète Electron + better-sqlite3 n'a PAS été exécutée ici.
- Ne pas remplacer le projet Windows validé sans conserver une copie intégrale du dossier ET du coffre chiffré.
- Le devis est un enregistrement de suivi, pas un devis réglementaire imprimable ni une facturation réelle.
- Les correspondants sont des champs texte, pas encore un répertoire structuré.
- Le suivi des implants multiples et des actes détaillés reste à développer.
- Les alertes de délais cliniques avancés et de rendez-vous manqués restent à compléter.
- Aucune connexion Desmos/Juxta.

## Démarrage sur un PC de démonstration isolé
1. Conserver l'installation originale et le fichier .ipv à part.
2. Décompresser le projet dans un NOUVEAU dossier, sans écraser le projet original.
3. Dans le nouveau dossier : `npm install`, puis si nécessaire `npx electron-rebuild`.
4. `npm start` avec des données fictives exclusivement.
5. Vérifier la nouvelle rubrique Suivi implantaire et la persistance après redémarrage.

Le Dashboard Excel V27 n'est pas modifié.

## Extension métier de cette livraison
- Répertoire de correspondants (nom, téléphone, courriel, notes), sans synchronisation externe.
- Implants multiples par patient avec site, marque, référence, date et statut.
- Lignes de devis avec quantité, prix unitaire et statut. Pas de document réglementaire imprimable.
- Qualification des rendez-vous manqués : erreur, refus explicite, report, autre. Aucun refus inféré.
- Interfaces de saisie de démonstration et contrôles des données dans le processus principal.
- Les tests automatisés utilisent une base SQLite en mémoire, avec données fictives.

## V3 : alertes de suivi consolidées
- Consultation vers administratif : alerte à 21 jours sans rendez-vous futur prévu.
- Administratif vers chirurgie : alerte à 30 jours sans rendez-vous futur prévu.
- Implant vers premier rendez-vous prothétique : alerte à 120 jours sans rendez-vous futur prévu.
- Empreinte ou contrôle vers pose prothétique : alerte à 21 jours sans rendez-vous futur prévu.
- Un rendez-vous annulé ne suffit pas à lever une alerte ; les dates manquantes ne sont pas interprétées comme un refus.
- Seuils de suivi issus des préférences du projet et non de recommandations médicales universelles.
- Cinq tests automatisés réussis. Aucun test d'interface Electron/Windows ni validation avec de vraies données.

## V4 : contrôle d'intégrité des fiches
- Une modification d'implant ou de ligne de devis vérifie désormais que l'identifiant appartient au patient concerné.
- Les dates impossibles et quantités nulles sont refusées.
- Sept tests automatisés passent. La sécurité de l'application complète et l'exécution Windows restent non validées.

## V5 : résistance du coffre (tests isolés)
- Test de déchiffrement, mot de passe incorrect, fichier modifié et protection contre l'écrasement.
- Ces tests portent sur les modules de coffre, pas sur l'interface Windows ni sur le moteur candidat de base chiffrée non activé.
- Les essais Windows et transfert entre ordinateurs restent à réaliser avant tout usage réel.

## V7 : diagnostic de reprise apres interruption
- Simulation d'un coffre principal valide, d'une copie precedente valide et d'un fichier temporaire interrompu.
- Diagnostic sans ecrasement ni restauration automatique.
- Le transfert sur deux vrais PC Windows et le lancement Electron ne sont pas valides.

## V8 : transfert simule entre deux postes
- Copie du coffre entre deux dossiers independants avec verification SHA-256.
- Verification du mot de passe, restauration et lecture du patient fictif sur le poste simule B.
- Aucun essai sur deux PC Windows reels ni validation de l'interface Electron.
