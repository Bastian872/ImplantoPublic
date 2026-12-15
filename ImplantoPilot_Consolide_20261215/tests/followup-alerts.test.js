'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {followupAlerts}=require('../src/followup-alerts');
const today='2026-12-14';
const patient=(stage,dates={})=>({id:'p1',name:'Patient fictif',stage,...dates});
test('consultation, administratif, implant : seuils et rendez-vous programmés',()=>{
 const scenarios=[
  [patient('Consultation',{consultation:'2026-11-23'}),'Administratif','prise en charge'],
  [patient('Administratif',{admin_date:'2026-11-14'}),'Chirurgie','chirurgie implantaire'],
  [patient('Implant posé',{implant_date:'2026-08-16'}),'Prothèse','empreinte prothétique']
 ];
 for(const [p,category,kind] of scenarios){
  assert.equal(followupAlerts([p],[],[],today)[0].category,category);
  assert.equal(followupAlerts([p],[{patient_id:'p1',date:'2026-12-20',kind,status:'Prévu'}],[],today).length,0);
 }
});
test('empreinte vers pose et rendez-vous annulé ne supprime pas alerte',()=>{
 const p=patient('Prothèse');const e=[{patient_id:'p1',kind:'Empreinte',status:'Réalisé',event_date:'2026-11-23'}];
 assert.equal(followupAlerts([p],[],e,today)[0].category,'Pose prothétique');
 assert.equal(followupAlerts([p],[{patient_id:'p1',date:'2026-12-20',kind:'Pose prothèse',status:'Annulé'}],e,today).length,1);
 assert.equal(followupAlerts([p],[{patient_id:'p1',date:'2026-12-20',kind:'Pose prothèse',status:'Prévu'}],e,today).length,0);
});
test('données manquantes : aucune conclusion ni refus automatique',()=>{
 assert.deepEqual(followupAlerts([patient('Consultation')],[],[],today),[]);
});
