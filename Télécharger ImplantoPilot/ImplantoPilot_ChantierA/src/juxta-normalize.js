'use strict';
// Accepte uniquement un format explicite. Refuse les reponses Juxta inconnues.
function normalize(payload,center){
 if(center!==undefined && !['Villeurbanne','Lyon Lumières','Lyon Gambetta'].includes(center))throw Error('Centre inconnu');
 const items=Array.isArray(payload)?payload:Array.isArray(payload?.result)?payload.result:null;
 if(!items)throw Error('Format Juxta non reconnu : import annule');
 if(items.length>10000)throw Error('Lot Juxta trop volumineux');
 return items.map(x=>{
  if(!x||typeof x!=='object')throw Error('Ligne invalide');
  const required=['external_id','patient_external_id','name','date','time','kind'];
  if(required.some(k=>typeof x[k]!=='string'||!x[k].trim()))throw Error('Correspondance des champs non validee');
  const selected=x.center||center; if(!['Villeurbanne','Lyon Lumières','Lyon Gambetta'].includes(selected))throw Error('Centre manquant ou inconnu');
  return {external_id:x.external_id,patient_external_id:x.patient_external_id,name:x.name,center:selected,phone:String(x.phone||''),date:x.date,time:x.time,kind:x.kind,status:String(x.status||'Prévu')};
 });
}
module.exports={normalize};
