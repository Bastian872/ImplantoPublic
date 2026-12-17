'use strict';
const {check}=require('./demo-check');
const fs=require('node:fs');const path=require('node:path');
const {normalize}=require('./juxta-normalize');
function preview(){check();const rows=normalize(JSON.parse(fs.readFileSync(path.join(__dirname,'..','TEST_RDV_FICTIFS.json'),'utf8')));const twice=rows.concat(rows);const appointments=new Map(),patients=new Set();let added=0,updated=0;for(const r of twice){patients.add(r.patient_external_id);if(appointments.has(r.external_id))updated++;else added++;appointments.set(r.external_id,r)}if(added!==3||updated!==3||patients.size!==3||appointments.size!==3)throw Error('Controle doublons echoue');return {added,updated,patients:patients.size,message:'Simulation OK : 3 rendez-vous uniques, 3 doublons reconnus, 3 patients fictifs. Aucun enregistrement.'}}
module.exports={preview};
