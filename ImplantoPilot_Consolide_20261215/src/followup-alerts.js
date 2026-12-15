'use strict';
const {daysBetween}=require('./alerts');
const LIMITS=Object.freeze({consultationAdmin:21,adminSurgery:30,implantProsthetic:120,impressionPlacement:21});
function followupAlerts(patients,appointments,events,today){
 const output=[];
 const active=a=>a.status==='Prévu'&&a.date>=today;
 const future=(id,re)=>appointments.some(a=>a.patient_id===id&&active(a)&&re.test(a.kind));
 const add=(p,category,message,days)=>output.push({patient_id:p.id,name:p.name,category,message,days});
 for(const p of patients){
  const related=events.filter(e=>e.patient_id===p.id&&e.status==='Réalisé'&&e.event_date);
  const last=kind=>related.filter(e=>kind.test(e.kind)).map(e=>e.event_date).sort().at(-1)||'';
  const consultation=p.consultation||last(/^Consultation$/i);
  const admin=p.admin_date||last(/Prise en charge/i);
  const implant=p.implant_date||last(/^Implant$|^Chirurgie$/i);
  const impression=last(/^Empreinte$|^Contrôle$/i);
  const d1=daysBetween(consultation,today),d2=daysBetween(admin,today),d3=daysBetween(implant,today),d4=daysBetween(impression,today);
  if(p.stage==='Consultation'&&d1!==null&&d1>=LIMITS.consultationAdmin&&!future(p.id,/admin|prise en charge/i))add(p,'Administratif','Consultation sans rendez-vous administratif programmé',d1);
  if(p.stage==='Administratif'&&d2!==null&&d2>=LIMITS.adminSurgery&&!future(p.id,/implant|chirurg/i))add(p,'Chirurgie','Administratif sans chirurgie programmée',d2);
  if(p.stage==='Implant posé'&&d3!==null&&d3>=LIMITS.implantProsthetic&&!future(p.id,/proth|empreinte/i))add(p,'Prothèse','Implant sans rendez-vous prothétique programmé',d3);
  if(impression&&d4!==null&&d4>=LIMITS.impressionPlacement&&!future(p.id,/pose.*proth|proth.*pose/i))add(p,'Pose prothétique','Empreinte ou contrôle sans pose programmée',d4);
 }
 return output;
}
module.exports={LIMITS,followupAlerts};
