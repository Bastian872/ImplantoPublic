'use strict';
// Pont IPC pour COPIE ISOLEE. A appeler uniquement depuis le processus principal Electron.
const {ouvrirQualifications}=require('./IMPLANTOPILOT_PERSISTANCE_QUALIFICATIONS');
const CHANNELS=Object.freeze({READ:'ip-demo:qualification-lire',SAVE:'ip-demo:qualification-enregistrer'});
function installerPont({ipcMain,dbPath,allowedWebContentsId}){
 if(!ipcMain||typeof ipcMain.handle!=='function'||typeof ipcMain.removeHandler!=='function')throw Error('ipcMain invalide');
 if(!Number.isSafeInteger(allowedWebContentsId)||allowedWebContentsId<1)throw Error('Fenetre autorisee manquante');
 const store=ouvrirQualifications(dbPath);
 const guard=event=>{if(!event||!event.sender||event.sender.id!==allowedWebContentsId)throw Error('Fenetre non autorisee')};
 const read=(event,id)=>{guard(event);if(typeof id!=='string'||!id.trim()||id.length>120)throw Error('Identifiant invalide');return store.obtenir(id)};
 const save=(event,data)=>{guard(event);if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Donnees invalides');return store.enregistrer({appointment_id:data.appointment_id,patient_id:data.patient_id,category:data.category,note:data.note??''})};
 try{ipcMain.handle(CHANNELS.READ,read);ipcMain.handle(CHANNELS.SAVE,save)}catch(e){ipcMain.removeHandler(CHANNELS.READ);ipcMain.removeHandler(CHANNELS.SAVE);store.fermer();throw e}
 return {fermer(){ipcMain.removeHandler(CHANNELS.READ);ipcMain.removeHandler(CHANNELS.SAVE);store.fermer()}};
}
module.exports={installerPont,CHANNELS};
