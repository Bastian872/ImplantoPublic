'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {DatabaseSync}=require('node:sqlite');
const {applyVerifiedResponse}=require('../src/juxta-pipeline');
test('Juxta vers agenda: import et rejeu sans doublons',()=>{
 const db=new DatabaseSync(':memory:');
 db.exec('CREATE TABLE patients(id TEXT PRIMARY KEY,name TEXT,center TEXT,phone TEXT,stage TEXT);CREATE TABLE appointments(id TEXT PRIMARY KEY,patient_id TEXT,date TEXT,time TEXT,kind TEXT,status TEXT)');
 const data=[{external_id:'rdv-demo',patient_external_id:'patient-demo',name:'Patient fictif',date:'2026-12-14',time:'09:00',kind:'Consultation'}];
 assert.equal(applyVerifiedResponse(db,data,'Villeurbanne').created,1);
 assert.equal(applyVerifiedResponse(db,data,'Villeurbanne').updated,1);
 assert.equal(db.prepare('SELECT count(*) n FROM appointments').get().n,1);
 assert.throws(()=>applyVerifiedResponse(db,{result:{unknown:data}},'Villeurbanne'));
 db.close();
});
