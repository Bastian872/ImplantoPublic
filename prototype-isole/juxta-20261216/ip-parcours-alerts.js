'use strict';
// IP_ALERTES_PARCOURS_V1 : moteur de lecture, sans ecriture en base.
const DAY=86400000;
const diff=(a,b)=>Math.floor((Date.parse(b+'T12:00:00Z')-Date.parse(a+'T12:00:00Z'))/DAY);
const add=(d,n)=>{const x=new Date(d+'T12:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)};
const months=(d,n)=>{const [y,m,day]=d.split('-').map(Number);const x=new Date(Date.UTC(y,m-1+n,1,12));const max=new Date(Date.UTC(x.getUTCFullYear(),x.getUTCMonth()+1,0,12)).getUTCDate();x.setUTCDate(Math.min(day,max));return x.toISOString().slice(0,10)};
const valid=d=>/^\d{4}-\d{2}-\d{2}$/.test(d||'')&&!Number.isNaN(Date.parse(d+'T12:00:00Z'));
function run(db,today){if(!valid(today))throw Error('Date invalide');
 const patients=db.prepare('SELECT id,name,center,consultation,admin_date,implant_date,prosthesis_date FROM patients').all();
 const appointments=db.prepare('SELECT patient_id,date,kind,status FROM appointments').all();
 const result=[];
 function alert(p,stage,level,deadline,detail){result.push({patientId:p.id,name:p.name,center:p.center,stage,level,deadline,detail})}
 function scheduled(p,terms,from){return appointments.some(a=>a.patient_id===p.id&&valid(a.date)&&a.date>=from&&terms.some(t=>t.test(String(a.kind||'')))&&!/annul|manqu|non honor|refus/i.test(String(a.status||'')))}
 const admin=[/admin/i,/pec/i,/prise en charge/i];const surgery=[/chirurg/i,/implant/i,/pose.*implant/i];const prosthetic=[/proth/i,/empreinte/i,/contrôle.*implant/i,/controle.*implant/i];const pose=[/pose.*proth/i,/livraison.*proth/i];
 for(const p of patients){
  if(!/(fictif|d[eé]mo)/i.test(p.name||''))continue;
  if(valid(p.consultation)&&!valid(p.admin_date)&&!scheduled(p,admin,p.consultation)){
   const due=add(p.consultation,21);if(today>=due)alert(p,'Administratif',today>due?'retard':'a_prevoir',due,'Aucun rendez-vous administratif trouve apres consultation');
  }
  if(valid(p.admin_date)&&!valid(p.implant_date)&&!scheduled(p,surgery,p.admin_date)){
   const due=add(p.admin_date,30);if(today>=due)alert(p,'Chirurgie',today>due?'retard':'a_prevoir',due,'Aucune chirurgie programmee trouvee');
  }
  if(valid(p.implant_date)&&!valid(p.prosthesis_date)&&!scheduled(p,prosthetic,p.implant_date)){
   const due=months(p.implant_date,4);if(today>=due)alert(p,'Prothese',today>due?'retard':'a_prevoir',due,'Aucun rendez-vous prothetique trouve apres implant');
  }
 }
 // Empreinte : rechercher un rendez-vous de pose dans les 21 jours, par patient.
 for(const p of patients){if(!/(fictif|d[eé]mo)/i.test(p.name||''))continue;
  const impressions=appointments.filter(a=>a.patient_id===p.id&&valid(a.date)&&/empreinte/i.test(a.kind||'')&&!/annul|manqu/i.test(a.status||''));
  for(const a of impressions){const due=add(a.date,21);if(today>=due&&!scheduled(p,pose,a.date))alert(p,'Pose de prothese',today>due?'retard':'a_prevoir',due,'Empreinte sans pose programmee trouvee')}
 }
 // Qualifications existantes, si la table est presente.
 const table=db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='ip_qualifications_fictives'").get();
 if(table){const rows=db.prepare('SELECT q.*,p.id patient_id,p.name,p.center,a.date FROM ip_qualifications_fictives q JOIN appointments a ON a.id=q.appointment_id JOIN patients p ON p.id=a.patient_id WHERE q.reprogramme=0').all();
  for(const r of rows){if(/(fictif|d[eé]mo)/i.test(r.name)&&['manque','annule','reporte'].includes(r.situation)&&r.motif!=='refus_patient')alert({id:r.patient_id,name:r.name,center:r.center},'Reprogrammation','a_qualifier',r.date,'Rendez-vous '+r.situation+' non reprogramme')}
 }
 return result.sort((a,b)=>a.deadline.localeCompare(b.deadline));
}
module.exports={run,add,months,diff};
