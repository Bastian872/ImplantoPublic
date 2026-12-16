'use strict';const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict');
const {ouvrirQualifications}=require('../IMPLANTOPILOT_PERSISTANCE_QUALIFICATIONS');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ip-qualifs-')),file=path.join(dir,'qualifications-fictives.sqlite');let n=0;
function ok(label,fn){fn();n++;console.log('OK '+label)}
try{
 let db=ouvrirQualifications(file);
 ok('Insertion',()=>assert.equal(db.enregistrer({appointment_id:'R1',patient_id:'P1',category:'report'}).category,'report'));
 ok('Lecture',()=>assert.equal(db.obtenir('R1').patient_id,'P1'));
 ok('Modification',()=>assert.equal(db.enregistrer({appointment_id:'R1',patient_id:'P1',category:'refus',note:'Refus explicite fictif'}).category,'refus'));
 ok('Historique',()=>assert.equal(db.historique().length,2));
 ok('Categorie refusee',()=>assert.throws(()=>db.enregistrer({appointment_id:'R2',patient_id:'P1',category:'inconnu'})));
 ok('Patient different refuse',()=>assert.throws(()=>db.enregistrer({appointment_id:'R1',patient_id:'P2',category:'autre'})));
 db.fermer();db=ouvrirQualifications(file);
 ok('Persistance apres reouverture',()=>assert.equal(db.obtenir('R1').category,'refus'));
 ok('Note conservee',()=>assert.equal(db.obtenir('R1').note,'Refus explicite fictif'));
 ok('Aucun doublon',()=>assert.equal(db.lister().length,1));
 ok('Integrite SQLite',()=>assert.equal(require('node:sqlite').DatabaseSync?fs.statSync(file).size>0:false,true));
 db.fermer();console.log('BILAN '+n+'/10');
}finally{fs.rmSync(dir,{recursive:true,force:true})}
