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
  result.textContent='Module de demonstration pret. Aucun acces Juxta reel.';
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
