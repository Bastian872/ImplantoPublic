'use strict';
const crypto=require('node:crypto');
const demoPatients=[
 {name:'Patient Démo A',center:'Villeurbanne',phone:'0600000001',stage:'Consultation',consultation:'2026-12-01',quote:0,implant_date:'',admin_date:'',prosthesis_date:'',note:'Données fictives'},
 {name:'Patient Démo B',center:'Lyon Lumières',phone:'0600000002',stage:'Administratif',consultation:'2026-11-10',quote:1650,implant_date:'',admin_date:'2026-11-20',prosthesis_date:'',note:'Données fictives'},
 {name:'Patient Démo C',center:'Lyon Gambetta',phone:'0600000003',stage:'Implant posé',consultation:'2026-07-01',quote:2400,implant_date:'2026-08-01',admin_date:'2026-07-15',prosthesis_date:'',note:'Données fictives'}
];
const demoAppointments=[
 {patient:0,date:'2026-12-14',time:'08:30',kind:'Consultation implantaire'},
 {patient:0,date:'2026-12-14',time:'10:00',kind:'Contrôle'},
 {patient:1,date:'2026-12-15',time:'09:00',kind:'Administratif'},
 {patient:2,date:'2026-12-16',time:'11:00',kind:'Prothèse'}
];
function seed(db){const n=db.prepare('SELECT COUNT(*) AS n FROM patients').get().n;if(n)return;const add=db.prepare('INSERT INTO patients (id,name,center,phone,stage,consultation,quote,implant_date,admin_date,prosthesis_date,note) VALUES (@id,@name,@center,@phone,@stage,@consultation,@quote,@implant_date,@admin_date,@prosthesis_date,@note)');const ids=[];db.transaction(()=>{for(const p of demoPatients){const id=crypto.randomUUID();ids.push(id);add.run({...p,id})}const a=db.prepare('INSERT INTO appointments (id,patient_id,date,time,kind,status) VALUES (?,?,?,?,?,?)');for(const x of demoAppointments)a.run(crypto.randomUUID(),ids[x.patient],x.date,x.time,x.kind,'Prévu')})();}
module.exports={seed};
