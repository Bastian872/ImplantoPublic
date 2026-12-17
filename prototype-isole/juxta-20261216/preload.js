'use strict';const {contextBridge,ipcRenderer}=require('electron');contextBridge.exposeInMainWorld('implanto',{authStatus:()=>ipcRenderer.invoke('auth:status'),authSetup:p=>ipcRenderer.invoke('auth:setup',p),authUnlock:p=>ipcRenderer.invoke('auth:unlock',p),authLock:()=>ipcRenderer.invoke('auth:lock'),state:()=>ipcRenderer.invoke('state'),saveBusiness:(kind,item)=>ipcRenderer.invoke('business:save',kind,item),saveClinical:e=>ipcRenderer.invoke('clinical:save',e),savePatient:p=>ipcRenderer.invoke('patient:save',p),saveAppointment:a=>ipcRenderer.invoke('appointment:save',a),refresh:()=>ipcRenderer.invoke('juxta:refresh'),demoPreview:()=>ipcRenderer.invoke('demo:preview'),demoCheck:()=>ipcRenderer.invoke('demo:check'),openJuxta:()=>ipcRenderer.invoke('juxta:open'),importDesmosFile:()=>ipcRenderer.invoke('desmos:import-file'),createBackup:p=>ipcRenderer.invoke('backup:create',p),extractBackup:p=>ipcRenderer.invoke('backup:extract',p)});

// IP_JUXTA_SUIVI_V1
contextBridge.exposeInMainWorld('ipJuxtaDaily',{history:()=>ipcRenderer.invoke('juxta:daily-demo-history')});
// IP_JUXTA_QUALIFICATION_PREVIEW_V1
contextBridge.exposeInMainWorld('ipJuxtaQualification',{preview:data=>ipcRenderer.invoke('juxta:qualification-preview',data)});
// IP_JUXTA_DEMO_UI_V1: passerelle limitee au test fictif
const ipDemoElectron=require('electron');
ipDemoElectron.contextBridge.exposeInMainWorld('ipJuxtaDemo',{run:()=>ipDemoElectron.ipcRenderer.invoke('juxta:demo-import')});

// IP_QUALIFICATIONS_PERSISTANTES_V1
contextBridge.exposeInMainWorld('ipQualifications',{list:()=>ipcRenderer.invoke('ip:qualifications:list'),save:(item)=>ipcRenderer.invoke('ip:qualifications:save',item)});

// IP_ALERTES_PARCOURS_V1
contextBridge.exposeInMainWorld('ipParcoursAlerts',{list:()=>ipcRenderer.invoke('ip:parcours:alerts')});
