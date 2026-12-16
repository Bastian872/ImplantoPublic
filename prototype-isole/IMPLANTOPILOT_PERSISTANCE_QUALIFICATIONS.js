'use strict';
// Prototype SQLite isole. Ne pas brancher sur une base patient sans audit.
const {DatabaseSync}=require('node:sqlite');
const fs=require('node:fs');const path=require('node:path');
const categories=new Set(['erreur','refus','report','autre']);
function ouvrirQualifications(dbPath){
 if(typeof dbPath!=='string'||!path.isAbsolute(dbPath))throw Error('Chemin absolu obligatoire');
 const parent=path.dirname(dbPath);if(!fs.existsSync(parent)||!fs.statSync(parent).isDirectory())throw Error('Dossier absent');
 const db=new DatabaseSync(dbPath);
 try{
 db.exec(`PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS qualifications_rdv (
 appointment_id TEXT PRIMARY KEY NOT NULL, patient_id TEXT NOT NULL,
 category TEXT NOT NULL CHECK(category IN ('erreur','refus','report','autre')),
 note TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL
 ); CREATE TABLE IF NOT EXISTS qualifications_audit (
 id INTEGER PRIMARY KEY AUTOINCREMENT, appointment_id TEXT NOT NULL,
 patient_id TEXT NOT NULL, category TEXT NOT NULL, note TEXT NOT NULL,
 changed_at TEXT NOT NULL
 );`);
 const get=db.prepare('SELECT appointment_id,patient_id,category,note,updated_at FROM qualifications_rdv WHERE appointment_id=?');
 const list=db.prepare('SELECT appointment_id,patient_id,category,note,updated_at FROM qualifications_rdv ORDER BY updated_at DESC,appointment_id');
 const upsert=db.prepare(`INSERT INTO qualifications_rdv(appointment_id,patient_id,category,note,updated_at) VALUES(?,?,?,?,?) ON CONFLICT(appointment_id) DO UPDATE SET category=excluded.category,note=excluded.note,updated_at=excluded.updated_at WHERE qualifications_rdv.patient_id=excluded.patient_id`);
 const audit=db.prepare('INSERT INTO qualifications_audit(appointment_id,patient_id,category,note,changed_at) VALUES(?,?,?,?,?)');
 function enregistrer({appointment_id,patient_id,category,note=''}){
  if(typeof appointment_id!=='string'||!appointment_id.trim()||appointment_id.length>120||typeof patient_id!=='string'||!patient_id.trim()||patient_id.length>120||!categories.has(category)||typeof note!=='string'||note.length>2000)throw Error('Qualification invalide');
  const current=get.get(appointment_id);if(current&&current.patient_id!==patient_id)throw Error('Conflit identifiant rendez-vous / patient');
  const stamp=new Date().toISOString();
  db.exec('BEGIN IMMEDIATE');try{upsert.run(appointment_id,patient_id,category,note,stamp);audit.run(appointment_id,patient_id,category,note,stamp);db.exec('COMMIT')}catch(e){db.exec('ROLLBACK');throw e}
  return get.get(appointment_id);
 }
 return {enregistrer,obtenir:id=>get.get(id)||null,lister:()=>list.all(),historique:()=>db.prepare('SELECT * FROM qualifications_audit ORDER BY id').all(),fermer:()=>db.close()};
 }catch(e){db.close();throw e}
}
module.exports={ouvrirQualifications};
