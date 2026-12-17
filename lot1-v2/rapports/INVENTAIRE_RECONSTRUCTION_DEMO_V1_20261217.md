# Inventaire de reconstruction - ImplantoPilot DEMO V1

Date : 17 decembre 2026. Source : inventaire des repertoires `lot1-v2/sources` et `lot1-v2/modules-complementaires` de la branche publique `lot1-v2-qualifications-20261217`, et lecture de `main.js` publie. Aucune execution Windows dans cette etape.

## Sources publiees

- `lot1-v2/sources` : 6 fichiers JavaScript (`access-control.js`, `ip-parcours-alerts.js`, `ip-qualifications-fictives.js`, `main.js`, `restore-vault.js`, `secure-vault.js`).
- `lot1-v2/modules-complementaires` : 26 fichiers JavaScript, notamment `preload.js`, `backup-service.js`, `encrypted-database.js`, `followup-alerts.js`, `clinical.js`, `business.js`, `juxta-demo-import.js` et `recovery-check.js`.
- Total dans ces deux dossiers : 32 fichiers JavaScript, non une arborescence applicative complete.

## Blocages verifies pour une reconstruction identique

1. `main.js` publie contient une garde de profil LOT1 V2 differente de DEMO V1 Windows : remplacement direct interdit.
2. `main.js` reference `require('./juxta-live')`, absent des deux dossiers inventoriés, exclu de publication par precaution.
3. `main.js` charge `index.html` via `win.loadFile(path.join(__dirname,'index.html'))`; ce fichier n'est pas dans les deux dossiers JavaScript inventoriés. Sa presence ailleurs dans le depot ou dans le paquet Windows n'est pas tranchee par cet inventaire.
4. Aucun `package.json` ni manifeste de versions de dependances n'est present dans ces deux dossiers ; versions exactes de Electron et better-sqlite3 non etablies depuis ces sources.
5. `renderer.js` est exclu du depot public pour examen de securite ; interface non reconstructible a l'identique avec ces seules sources.
6. Les deux chemins d'alertes (`parcoursAlerts` et `alerts`) restent distincts et ne doivent pas etre fusionnes sans comparaison des regles.

## Decision

Conserver DEMO V1 transportable comme seule reference Windows observee. Ne pas modifier son executable, ses fichiers ni ses profils. Ne pas publier les trois fichiers exclus sans audit de secrets. Ne pas annoncer une reconstruction reproductible, une installation sur second PC ni une securite patient certifiee. Prochaine operation : comparaison locale non destructive des fichiers Windows avec l'inventaire GitHub, avec sortie de metadonnees et d'empreintes seulement, sans divulgation de code ou de secrets.
