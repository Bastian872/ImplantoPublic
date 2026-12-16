# ImplantoPilot : checklist priorisée et protocole

## Acquis à préserver
- [x] Prototype Windows 0.1.1 : ouverture, authentification, fiche fictive, enregistrement et persistance testés.
- [x] Tests historiques sur coffres et restauration fictive réussis dans leurs scénarios.
- [x] Import automatique Desmos/Juxta déclaré réalisé ; ne pas le reconstruire.
- [~] Correctif du bouton Sauvegarder intégré ; seconde sauvegarde par interface non validée.
- [~] Modules de suivi et interface préparés et testés virtuellement ; intégration Windows non validée.

## P0 : risques bloquants
- [ ] Comparer le code installé, le projet de construction et le dépôt public autorisé.
- [ ] Constituer une copie isolée sans secrets, coffres ou données patients, avec empreintes et retour arrière.
- [ ] Vérifier deux sauvegardes successives par bouton, sans écrasement, sur profil fictif.
- [ ] Valider la restauration complète par interface : confirmation, annulation, mauvais mot de passe, corruption, interruption, intégrité et profil habituel intact.

## P1 : intégration fonctionnelle
- [ ] Contrôler la structure des données et les points d'insertion du code réel.
- [ ] Intégrer agenda, alertes, suivi et interface dans la copie uniquement.
- [ ] Démarrer Electron et valider navigation, filtres, dates, verrouillage et chargements tardifs.
- [ ] Vérifier parcours calendrier > rendez-vous > fiche > historique > alertes, identifiants, doublons et reprogrammations.
- [ ] Vérifier les délais : consultation/administratif 2 à 3 semaines ; administratif/chirurgie environ 1 mois ; implant/premier rendez-vous prothétique 2 à 4 mois maximum ; empreinte ou contrôle/pose 15 à 21 jours.
- [ ] Qualifier les rendez-vous manqués sans supposer automatiquement un refus ; vérifier les trois centres.

## P2 : sécurité et livraison
- [ ] Valider le flux Desmos/Juxta déjà réalisé, sans le redévelopper.
- [ ] Examiner sécurité, chiffrement, droits Windows, traces, dépendances et obligations applicables avant tout dossier réel.
- [ ] Tester interruption, restauration, non-régression, installation et désinstallation d'un paquet de test distinct de 0.1.1.
- [ ] Différer le test sur second PC jusqu'à sa disponibilité.
- [ ] Livrer une seule version de référence avec manifeste, guide, rapport de tests et retour arrière ; contrôler secrets et données avant publication.

## Protocole obligatoire de conduite
1. **Reprise exacte :** partir du dernier état confirmé, pas du dernier script créé.
2. **Statuts honnêtes :** distinguer préparé, syntaxe vérifiée, simulé, testé Windows et validé dans l'application.
3. **Ordre :** P0 avant P1 avant P2 ; tout blocage empêche l'exploitation réelle.
4. **Autonomie :** effectuer immédiatement les analyses et tests virtuels possibles, regrouper les interventions Windows indispensables.
5. **Consolidation :** une seule base de travail et une livraison unique ; éviter les ZIP successifs.
6. **Préservation :** ne pas modifier inutilement Windows 0.1.1, profils, coffres, sauvegardes ou Dashboard Excel V27.
7. **Données fictives :** aucun dossier patient réel dans les tests, dépôts publics ou archives partagées.
8. **Source autorisée :** utiliser exclusivement `Bastian872/ImplantoPublic`, jamais le dépôt privé sans demande explicite.
9. **Vérification :** contrôler syntaxe, chemins, intégrité, doublons, effets de bord et retour arrière avant livraison.
10. **Pas de faux progrès :** ZIP ou simulation ne signifie pas fonctionnalité intégrée et validée.
11. **Livrables :** fichiers complets et commandes intégrales, noms exacts, sans préfixe « Télécharger ».
12. **Compte rendu :** modification, tests réellement exécutés, limites et prochain blocage, sans validations intermédiaires inutiles.
13. **Traçabilité :** tenir à jour preuves, fichiers, versions, environnement, statut et risques ; ne cocher qu'après preuve.
14. **Critère final :** valider sous Windows parcours métier, sauvegardes/restaurations, installation, sécurité adaptée et documentation ; signaler explicitement le test second PC différé.

**Prochaine action : P0-01**, puis P0-02. Aucun dossier patient réel tant que les conditions de sécurité ne sont pas validées.
