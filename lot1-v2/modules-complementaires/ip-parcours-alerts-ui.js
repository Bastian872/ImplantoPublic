'use strict';
// IP_ALERTES_PARCOURS_V1 : affichage des alertes fictives uniquement.
(function(){function init(){const box=document.getElementById('ip-juxta-demo');if(!box)return;
 const area=document.createElement('section');area.style.cssText='padding:16px;margin-top:16px;border:1px solid #a4bcd0;border-radius:10px;background:#fff';
 const title=document.createElement('h3');title.textContent='Alertes du parcours implantaire (demo)';
 const button=document.createElement('button');button.textContent='Actualiser les 5 alertes';
 const text=document.createElement('div');text.style.whiteSpace='pre-line';text.textContent='Lecture disponible apres deverrouillage.';
 // IP_SYNTHESE_ALERTES_V1 : compteurs par categorie, sans modification des donnees.
 const summary=document.createElement('div');summary.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:12px 0';
 const details=document.createElement('div');details.style.cssText='margin-top:12px';
 // IP_ALERTES_FICHE_ET_DASHBOARD_V1 : panneau de lecture par identifiant fiable, sans ecriture patient.
 const patientPanel=document.createElement('section');patientPanel.style.cssText='margin-top:12px;padding:12px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc';
 patientPanel.hidden=true;
 const patientTitle=document.createElement('h4');patientTitle.textContent='Fiche patient fictive (lecture seule)';
 const patientBody=document.createElement('div');patientBody.style.whiteSpace='pre-line';
 const closePatient=document.createElement('button');closePatient.type='button';closePatient.textContent='Fermer la fiche';closePatient.onclick=()=>{patientPanel.hidden=true};
 patientPanel.append(patientTitle,patientBody,closePatient);
 async function showPatient(id){
  if(!id){patientBody.textContent='Identifiant patient absent : ouverture refusee';patientPanel.hidden=false;return}
  try{const state=await window.implanto.state();const p=(state.patients||[]).find(x=>x.id===id);
   if(!p||!/(fictif|d[eé]mo)/i.test(p.name||'')){patientBody.textContent='Patient fictif introuvable : aucune fiche ouverte';patientPanel.hidden=false;return}
   patientBody.textContent='Nom : '+p.name+'\nCentre : '+p.center+'\nEtape : '+(p.stage||'non renseignee')+'\nConsultation : '+(p.consultation||'non renseignee')+'\nImplant : '+(p.implant_date||'non renseigne');patientPanel.hidden=false;
  }catch(e){patientBody.textContent='Lecture fiche impossible : '+String(e.message||e);patientPanel.hidden=false}
 }
 const dashboardCounters=document.createElement('div');dashboardCounters.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin:12px 0';
 const dashboardHeading=document.createElement('strong');dashboardHeading.textContent='Parcours implantaire : 5 categories (patients fictifs uniquement)';
 const dashboardWidget=document.createElement('section');dashboardWidget.style.cssText='padding:12px;border:1px solid #cbd5e1;border-radius:10px;background:#eef6ff;margin:16px 0';
 dashboardWidget.append(dashboardHeading,dashboardCounters);
 const dash=document.querySelector('#dashboard, #view-dashboard, [data-view="dashboard"], main, .main-content, #content');
 if(dash)dash.appendChild(dashboardWidget);else box.appendChild(dashboardWidget);
 function updateDashboard(rows){dashboardCounters.replaceChildren();for(const cat of categories){const count=rows.filter(x=>x.stage===cat).length;const b=document.createElement('button');b.type='button';b.textContent=cat+' : '+count;b.onclick=()=>{area.scrollIntoView({behavior:'smooth',block:'start'});const found=Array.from(summary.querySelectorAll('button')).find(x=>x.textContent.startsWith(cat+' :'));if(found)found.click()};dashboardCounters.appendChild(b)}}

 const categories=['Administratif','Chirurgie','Prothese','Pose de prothese','Reprogrammation'];
 function render(rows){
  summary.replaceChildren();details.replaceChildren();
  for(const name of categories){
   const card=document.createElement('button');card.type='button';card.style.cssText='padding:12px;text-align:left;border:1px solid #cbd5e1;border-radius:8px;background:#f1f5f9';
   const group=rows.filter(r=>r.stage===name);card.textContent=name+' : '+group.length;
   card.addEventListener('click',()=>{details.replaceChildren();const h=document.createElement('h4');h.textContent=name+' ('+group.length+')';details.appendChild(h);
    for(const a of group){const p=document.createElement('button');p.type='button';p.style.cssText='display:block;margin:8px 0;padding:8px;text-align:left';p.textContent='Ouvrir fiche : '+a.name+' | '+a.center+' | '+a.deadline+' | '+a.detail;p.onclick=()=>showPatient(a.patientId);details.appendChild(p)}
    if(!group.length){const p=document.createElement('p');p.textContent='Aucune alerte dans cette categorie';details.appendChild(p)}
   });summary.appendChild(card);
  }
 }

 area.append(title,button,summary,details,patientPanel,text);box.appendChild(area);
 async function refresh(){try{const rows=await window.ipParcoursAlerts.list();render(rows);updateDashboard(rows);text.textContent=rows.length?rows.map(r=>r.name+' | '+r.stage+' | '+r.level+' | '+r.deadline+' : '+r.detail).join('\n'):'Aucune alerte fictive actuellement';}catch(e){text.textContent='Lecture indisponible : '+String(e.message||e)}}
 button.onclick=refresh;
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();})();
