# Anomalie potentielle : calcul de date Juxta aux changements d'heure

Date de revue : 17 decembre 2026.

Dans l'archive historique `Télécharger ImplantoPilot/ImplantoPilot_ChantierA/src/juxta-live.js`, `parisOffset(day)` evalue le fuseau Europe/Paris a **12:00 UTC** puis applique cet offset a `day + 'T00:00:00'` dans `payload(day)`. Aux dates de changement d'heure, l'offset a midi peut differer de celui a minuit : une date locale de minuit risque alors d'etre envoyee avec un offset incorrect.

Le test existant `tests/juxta-live.test.js` ne couvre que des dates ordinaires en hiver et en ete (14 decembre et 14 juillet 2026). Il ne teste pas les transitions du 29 mars 2026 et du 25 octobre 2026. Ce constat est une revue du code et des tests, **pas** une execution ni la preuve d'un rendez-vous effectivement perdu.

## Correctif recommande pour la future copie consolidee

- Construire les bornes de jour a partir du fuseau Europe/Paris pour **l'instant local vise** et non a partir de l'offset de midi.
- Ajouter des tests de non-regression pour les transitions de mars et octobre 2026 et des jours ordinaires.
- Verifier le format et la semantique attendus par l'API Juxta avant activation reelle.
- Ne pas changer DEMO V1 Windows, ses coffres ni les installations existantes pendant cet audit.

Statut : anomalie potentielle identifiee, correctif et tests non executes. Donnees fictives uniquement.
