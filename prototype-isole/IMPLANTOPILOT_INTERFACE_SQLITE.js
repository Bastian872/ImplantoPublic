'use strict';
// A charger dans une interface qui contient un select[data-appointment-id][data-patient-id].
(function(){
 const api=window.implantopilotQualifications;
 if(!api||typeof api.lire!=='function'||typeof api.enregistrer!=='function')return;
 for(const select of document.querySelectorAll('select[data-appointment-id][data-patient-id]')){
  const id=select.dataset.appointmentId,patient=select.dataset.patientId;
  if(!id||!patient)continue;
  const message=document.createElement('span');message.setAttribute('role','status');message.style.marginLeft='8px';select.after(message);
  select.disabled=true;message.textContent='Chargement...';
  api.lire(id).then(row=>{if(row){select.value=row.category;select.dataset.saved=row.category}message.textContent=row?'Qualification retrouvee':'A qualifier';select.disabled=false}).catch(()=>{message.textContent='Lecture impossible';select.disabled=true});
  select.addEventListener('change',async()=>{
   if(!select.value){message.textContent='Choisir un motif';return}
   const previous=select.dataset.saved||'';select.disabled=true;message.textContent='Enregistrement...';
   try{const row=await api.enregistrer({appointment_id:id,patient_id:patient,category:select.value});select.value=row.category;select.dataset.saved=row.category;message.textContent='Enregistre dans SQLite'}
   catch(e){select.value=previous;message.textContent='Echec : aucune confirmation d\'enregistrement'}
   finally{select.disabled=false}
  });
 }
})();
