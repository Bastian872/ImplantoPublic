# ImplantoPilot : état de reprise (16 décembre 2026)

## État confirmé
- Installation Windows de référence : **0.1.1**, à préserver.
- Tests Windows historiques confirmés : ouverture, mot de passe, fiche fictive, enregistrement et persistance, isolation du profil dans les scénarios testés.
- Tests de coffres chiffrés et de restauration fictive déjà réussis dans les scénarios consignés.
- Récupération automatique Desmos/Juxta **déclarée réalisée par l'utilisateur**. Vérification en conditions réelles restante ; ne pas redévelopper cette fonction.
- Modules de suivi, agenda, alertes, qualification des rendez-vous manqués et interface : préparés et partiellement simulés dans l'environnement virtuel, **non validés dans l'application Windows complète**.
- Kit virtuel de référence préparé : `ImplantoPilot_Kit_Suivi_Date_Fiable.zip` ; **ce n'est pas un installateur Windows**.
- Dashboard Excel V27 : projet distinct, en pause, à préserver.

## Points non validés et bloquants
- Deuxième sauvegarde successive via le bouton.
- Restauration complète depuis l'interface Electron.
- Assemblage des modules sur une copie du code réellement installé, lancement Electron et parcours métier complet.
- Sécurité globale et aptitude à traiter des données de santé réelles.
- Transfert sur un deuxième ordinateur, indisponible pour le moment.

## Prochaine étape
**P0-01 :** rapprocher la version Windows 0.1.1, le projet de construction et la source publique autorisée ; établir une copie isolée avec manifeste d'intégrité et retour arrière.
**P0-02 :** vérifier deux sauvegardes successives et la restauration complète par interface sur profil fictif, sans toucher au profil habituel.
Puis **P1 :** intégration du suivi et tests métier ; **P2 :** sécurité, installation et livraison.

## Limites de la sauvegarde GitHub
Ce document conserve l'état de progression, **pas** l'installation Windows, les coffres, les mots de passe ni les données de patients. Les archives virtuelles antérieures ne sont pas réputées publiées ici. Aucune validation Windows supplémentaire n'est implicite.
