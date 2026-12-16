'use strict';
// Donnees 100 % fictives. Aucune requete Juxta, aucune donnee reelle.
const {importRows}=require('./desmos-import');
function run(db,vault){
 if(!db||!vault||typeof vault.persist!=='function')throw Error('Coffre indisponible');
 const rows=[
 {external_id:'IP-FICTIF-V-20261216',patient_external_id:'IP-FICTIF-P-V',name:'Patient fictif Villeurbanne',center:'Villeurbanne',phone:'',date:'2026-12-16',time:'09:00',kind:'Consultation implantaire',status:'Prévu'},
 {external_id:'IP-FICTIF-L-20261216',patient_external_id:'IP-FICTIF-P-L',name:'Patient fictif Lumieres',center:'Lyon Lumières',phone:'',date:'2026-12-16',time:'10:00',kind:'Consultation implantaire',status:'Prévu'},
 {external_id:'IP-FICTIF-G-20261216',patient_external_id:'IP-FICTIF-P-G',name:'Patient fictif Gambetta',center:'Lyon Gambetta',phone:'',date:'2026-12-16',time:'11:00',kind:'Consultation implantaire',status:'Prévu'}
 ];
 const result=importRows(db,rows);vault.persist();return {demo:true,...result};
}
module.exports={run};
