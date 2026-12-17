'use strict';
// IP_JUXTA_DEMO_UI_V2 : script local autorisable par script-src self.
(function(){
 function init(){
  const box=document.getElementById('ip-juxta-demo');
  const button=document.getElementById('ip-juxta-demo-button');
  const result=document.getElementById('ip-juxta-demo-result');
  if(!box||!button||!result)return;
  const dashboard=document.querySelector('#dashboard, #view-dashboard, [data-view="dashboard"], main, .main-content, #content');
  if(dashboard && !dashboard.contains(box))dashboard.appendChild(box);
  box.style.cssText='margin:18px 0;padding:16px;border:1px solid #94a3b8;border-radius:10px;background:#fff;color:#0f172a;font:14px Arial,sans-serif;max-width:900px';
  button.addEventListener('click',async()=>{
   button.disabled=true;result.textContent='Import fictif en cours...';
   try{
    if(!window.ipJuxtaDemo||typeof window.ipJuxtaDemo.run!=='function')throw Error('Passerelle Electron indisponible');
    const r=await window.ipJuxtaDemo.run();
    result.textContent='Import fictif : '+r.created+' ajoutes, '+r.updated+' actualises.';
   }catch(e){result.textContent='Erreur : '+String(e&&e.message||e)}
   finally{button.disabled=false}
  });
  // IP_JUXTA_SUIVI_V1: lecture uniquement, aucun import declenche.
  const suivi=document.createElement('div');
  suivi.style.cssText='margin-top:12px;padding:12px;background:#eef6ff;border-radius:8px;white-space:pre-line';
  suivi.setAttribute('aria-live','polite');
  const refresh=document.createElement('button');refresh.type='button';refresh.textContent='Voir le suivi quotidien fictif';
  refresh.style.cssText='margin-top:10px;padding:8px 12px;cursor:pointer';
  box.appendChild(refresh);box.appendChild(suivi);
  refresh.addEventListener('click',async()=>{
    try{const h=await window.ipJuxtaDaily.history();const items=Array.isArray(h.items)?h.items:[];
      suivi.textContent='Automatisation fictive : '+(h.enabled?'autorisee pour ce profil':'desactivee')+'\nDernier succes : '+(h.lastSuccess||'aucun')+'\nHistorique : '+items.length+' entree(s)'+items.slice(-5).reverse().map(x=>'\n'+x.at+' : '+x.status).join('');
    }catch(e){suivi.textContent='Suivi indisponible : '+String(e.message||e)}
  });
  result.textContent='Module de demonstration pret. Aucun acces Juxta reel.';
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
