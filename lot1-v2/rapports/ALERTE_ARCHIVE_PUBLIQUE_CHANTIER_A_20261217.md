# Alerte archive publique ChantierA - 17 decembre 2026

Le depot public contient deja `Télécharger ImplantoPilot/ImplantoPilot_ChantierA/src/renderer.js` et `src/juxta-live.js`, malgre leur exclusion du dossier LOT1 V2. L'exclusion LOT1 V2 ne signifie donc PAS que ces noms sont absents de tout le depot public ni de son historique.

L'ancien dossier contient aussi `index.html`, `style.css`, `main.js`, `package.json`, `package-lock.json`, `forge.config.js`, et des tests. Son `package.json` indique `implantopilot-bloc-a`, version `0.1.0`, Electron `^39.8.10` et better-sqlite3 `^12.4.1` : il s'agit d'une base historique, pas de la preuve de correspondance avec DEMO V1.

Priorite : revue de secrets des fichiers publics concernes et des anciens commits, sans publier leur contenu dans un rapport. Si un vrai secret est identifie, le considerer compromis et le revoquer; effacer un fichier du dernier commit ne suffit pas a supprimer l'historique. Ne pas supprimer automatiquement les fichiers avant d'evaluer les dependances et la conservation de preuves.

Ne pas toucher aux installations 0.1.1, V6, DEMO V1 ni aux coffres. Donnees fictives uniquement. Aucun audit de secrets exhaustif ni reconstruction Windows n'est valide par cette note.
