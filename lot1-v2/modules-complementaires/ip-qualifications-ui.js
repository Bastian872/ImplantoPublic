'use strict';
// IP_QUALIFICATIONS_PERSISTANTES_V1 - formulaire distinct, sans modifier le formulaire d'apercu.
(function(){
 function el(tag,text){const x=document.createElement(tag);if(text!==undefined)x.textContent=text;return x;}
 function init(){
  const box=document.getElementById('ip-juxta-demo');if(!box)return;
  const section=el('section');section.style.cssText='margin-top:18px;padding:16px;border:1px solid #a9c5dd;border-radius:10px;background:#eef6ff;color:#17324d';
  section.appendChild(el('h3','Qualifications fictives enregistrees et alertes'));
  section.appendChild(el('p','Uniquement les rendez-vous des patients Demo ou fictifs. Aucune connexion Desmos.'));
  const choose=el('select'),situation=el('select'),motif=el('select'),rep=el('input');rep.type='checkbox';
  for(const [v,t] of [['manque','Manque'],['annule','Annule'],['reporte','Reporte']]){const o=el('option',t);o.value=v;situation.appendChild(o)}
  for(const [v,t] of [['inconnu','Motif a qualifier'],['erreur','Erreur'],['refus_patient','Refus explicite'],['report','Report'],['autre','Autre']]){const o=el('option',t);o.value=v;motif.appendChild(o)}
  const note=el('input');note.placeholder='Commentaire facultatif (300 caracteres)';note.maxLength=300;
  const save=el('button','Enregistrer la qualification fictive'),reload=el('button','Actualiser les alertes');
  const result=el('p','Aucune qualification enregistree depuis ce formulaire.');result.setAttribute('aria-live','polite');
  const alerts=el('div');alerts.style.whiteSpace='pre-line';
  for(const [label,input] of [['Rendez-vous fictif : ',choose],['Situation : ',situation],['Motif : ',motif],['Reprogramme : ',rep],['Commentaire : ',note]]){const line=el('label',label);line.style.cssText='display:block;margin:8px 0';line.appendChild(input);section.appendChild(line)}
  section.append(save,reload,result,alerts);box.appendChild(section);
  async function refresh(){
   // IP_LISTE_RDV_FICTIFS_V2
   const data=await window.ipQualifications.list();
   const items=Array.isArray(data.appointments)?data.appointments:[];
   const selected=choose.value;choose.replaceChildren();
   for(const a of items){const o=el('option',a.date+' '+a.time+' - '+a.name+' ('+a.center+')');o.value=a.id;choose.appendChild(o)}
   if(items.some(a=>a.id===selected))choose.value=selected;
   if(!items.length){const o=el('option','Aucun rendez-vous fictif dans ce coffre');o.value='';choose.appendChild(o);save.disabled=true;result.textContent='Aucun rendez-vous fictif disponible : aucun enregistrement possible.'}else{save.disabled=false}
   alerts.textContent='Qualifications : '+data.items.length+' | Alertes de reprogrammation : '+data.alerts.length+'\n'+data.alerts.map(x=>x.date+' - '+x.name+' : '+x.message).join('\n');
  }
  save.onclick=async()=>{if(!choose.value){result.textContent='Selectionnez un rendez-vous fictif avant enregistrement.';return}save.disabled=true;try{await window.ipQualifications.save({appointmentId:choose.value,situation:situation.value,motif:motif.value,reprogramme:rep.checked,commentaire:note.value});result.textContent='Qualification fictive enregistree dans le coffre.';await refresh()}catch(e){result.textContent='Erreur : '+String(e.message||e)}finally{save.disabled=false}};
  reload.onclick=()=>refresh().catch(e=>{result.textContent='Erreur : '+String(e.message||e)});
  // IP_RELECTURE_APRES_DEVERROUILLAGE_V1 : pas de lecture avant ouverture du coffre.
  alerts.textContent='Qualifications et alertes : en attente de lecture du coffre.';
  save.disabled=true;
  let pending=false,completed=false,attempts=0;
  const retry=async()=>{
    if(pending||completed)return;
    pending=true;
    try{
      await refresh();
      completed=true;
      result.textContent='Coffre ouvert : qualifications et alertes relues.';
    }catch(e){
      const message=String(e&&e.message||e);
      if(/verrouill|locked/i.test(message)){
        result.textContent='Coffre verrouille : attente du deverrouillage. Aucune donnee perdue ni compteur remis a zero.';
        alerts.textContent='Qualifications et alertes : lecture en attente (aucun total disponible).';
      }else{
        result.textContent='Lecture impossible : '+message;
        alerts.textContent='Qualifications et alertes : lecture non validee.';
        completed=true;
      }
    }finally{pending=false}
  };
  retry();
  const timer=setInterval(()=>{if(completed||++attempts>180){clearInterval(timer);return}retry()},2000);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
