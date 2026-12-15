'use strict';
// Import transactionnel d'un export normalise issu du flux Excel/Desmos.
// Aucune connexion reseau, aucun acces a la session du navigateur.
const crypto=require('node:crypto');
const validDate=x=>/^\d{4}-\d{2}-\d{2}$/.test(x)&&!Number.isNaN(Date.parse(x))&&new Date(x+'T12:00:00Z').toISOString().slice(0,10)===x;
function importRows(db,rows){
 if(!Array.isArray(rows)||rows.length>10000)throw Error('Lot invalide');
 const clean=rows.map(r=>{
  if(!r||typeof r!=='object')throw Error('Ligne invalide');
  const get=(k,n=150)=>String(r[k]??'').trim().slice(0,n);
  const x={external_id:get('external_id',100),patient_external_id:get('patient_external_id',100),name:get('name'),center:get('center',60),phone:get('phone',40),date:get('date',10),time:get('time',5),kind:get('kind',120),status:get('status',40)||'Prévu'};
  if(!x.external_id||!x.patient_external_id||!x.name||!['Villeurbanne','Lyon Lumières','Lyon Gambetta'].includes(x.center)||!validDate(x.date)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(x.time)||!x.kind)throw Error('Champs Desmos manquants ou invalides');
  return x;
 });
 db.exec('CREATE TABLE IF NOT EXISTS desmos_links (source TEXT NOT NULL, external_id TEXT NOT NULL, local_id TEXT NOT NULL, PRIMARY KEY(source,external_id))');
 const find=db.prepare('SELECT local_id FROM desmos_links WHERE source=? AND external_id=?');
 const link=db.prepare('INSERT INTO desmos_links(source,external_id,local_id) VALUES(?,?,?)');
 const patient=db.prepare('INSERT INTO patients(id,name,center,phone,stage) VALUES(?,?,?,?,?)');
 const appt=db.prepare('INSERT INTO appointments(id,patient_id,date,time,kind,status) VALUES(?,?,?,?,?,?)');
 const update=db.prepare('UPDATE appointments SET date=?,time=?,kind=?,status=? WHERE id=?');
 let created=0,updated=0;
 db.exec('BEGIN IMMEDIATE');
 try{
  for(const r of clean){
   let p=find.get('patient',r.patient_external_id)?.local_id;
   if(!p){p=crypto.randomUUID();patient.run(p,r.name,r.center,r.phone,'Consultation');link.run('patient',r.patient_external_id,p)}
   const a=find.get('appointment',r.external_id)?.local_id;
   if(a){update.run(r.date,r.time,r.kind,r.status,a);updated++}
   else{const id=crypto.randomUUID();appt.run(id,p,r.date,r.time,r.kind,r.status);link.run('appointment',r.external_id,id);created++}
  }
  db.exec('COMMIT');return {created,updated,total:clean.length};
 }catch(e){db.exec('ROLLBACK');throw e}
}
module.exports={importRows};
