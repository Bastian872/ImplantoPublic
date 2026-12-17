# ImplantoPilot LOT1 V2 - état confirmé

Environnement fictif indépendant Windows : `ImplantoPilot_LOT1_V2_ELECTRON_ISOLE`, profil `IP_RESTAURATION_ISOLEE_LOT1_NEUF_V2`.

- Démarrage et authentification V2 confirmés par l'utilisateur.
- Deux sauvegardes `.ipv` distinctes de 94256 octets créées sous Windows.
- Empreintes des coffres LOT1 V1 et V6 identiques avant/après le test.
- Le coffre V2 a changé d'empreinte pendant le test.
- Erreurs `ip:qualifications:list : Application verrouillée` observées.
- Correctif installé dans `main.js` de la copie V2 : lecture des qualifications renvoie `[]` si verrouillée, sans modifier les autres contrôles d'accès. Syntaxe Node vérifiée ; comportement Electron après correctif non encore confirmé.
- Sauvegarde du code original sur Windows : `main.js.avant-correction-qualifications-20261217-214936.bak`.

## Restant

- Vérifier redémarrage Electron et disparition des erreurs de qualifications.
- Vérifier la persistance sur le profil V2 après redémarrage.
- Vérifier le déchiffrement des sauvegardes V2 sur copie fictive distincte.
- Synchroniser les sources complètes du paquet Windows après examen des secrets et données. Le code Windows actuel n'est pas publié par ce commit.
- Sécurité des données patients réelles non certifiée.

Ne pas publier de coffre, de mot de passe ou de données patients. Préserver V6, l'installation principale 0.1.1 et le Dashboard Excel V27.
