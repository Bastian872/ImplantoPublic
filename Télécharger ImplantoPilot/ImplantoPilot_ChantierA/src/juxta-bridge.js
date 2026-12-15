'use strict';
// Pont de preparation: jamais de cookies, identifiants ou donnees reelles.
const ENDPOINT='/api/Grv/Event/ReadAll';
function requestForDay(day,userId){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(day)||!Number.isSafeInteger(userId)||userId<=0)throw Error('Parametres invalides');
 return {endpoint:ENDPOINT,method:'POST',body:{from:day+'T00:00:00+01:00',to:day+'T23:59:59+01:00',users:[userId],multiCentre:'True',otfConnexion:'81',otfAscendante:'81, 2',blocageDblClicProspect:'True'}};
}
module.exports={requestForDay};
