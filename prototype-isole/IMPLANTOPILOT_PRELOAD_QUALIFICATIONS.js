'use strict';
// Exemple de preload Electron isole; ne pas charger en remplacement du preload existant.
const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('implantopilotQualifications',Object.freeze({
 lire:appointmentId=>ipcRenderer.invoke('ip-demo:qualification-lire',appointmentId),
 enregistrer:data=>ipcRenderer.invoke('ip-demo:qualification-enregistrer',data)
}));
