'use strict';
const CENTERS=Object.freeze(['Villeurbanne','Lyon Lumières','Lyon Gambetta']);
function validateRows(rows,center){
 if(!CENTERS.includes(center)||!Array.isArray(rows)||rows.length>10000)throw Error('Lot invalide');
 const ids=new Set();
 for(const r of rows){if(!r||r.center!==center||typeof r.external_id!=='string'||!r.external_id||typeof r.patient_external_id!=='string'||!r.patient_external_id)throw Error('Identifiants invalides');if(ids.has(r.external_id))throw Error('Doublon');ids.add(r.external_id)}
 return rows;
}
function createSync({authorized=false,reader,storage}){
 if(!authorized||typeof reader!=='function'||typeof storage?.saveBatch!=='function')throw Error('Integration desactivee');
 return async (center,day)=>{const rows=validateRows(await reader(center,day),center);return storage.saveBatch(rows,{center,day})};
}
module.exports={CENTERS,validateRows,createSync};
