'use strict';const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict');
const {installerPont,CHANNELS}=require('../IMPLANTOPILOT_PONT_QUALIFICATIONS');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ip-ipc-'));const handlers=new Map();const ipcMain={handle:(c,f)=>{if(handlers.has(c))throw Error('Doublon');handlers.set(c,f)},removeHandler:c=>handlers.delete(c)};let count=0;const ok=(label,fn)=>{fn();count++;console.log('OK '+label)};
try{const bridge=installerPont({ipcMain,dbPath:path.join(dir,'demo.sqlite'),allowedWebContentsId:42});const authorized={sender:{id:42}},unauthorized={sender:{id:99}};
 const save=data=>handlers.get(CHANNELS.SAVE)(authorized,data);const read=id=>handlers.get(CHANNELS.READ)(authorized,id);
 ok('Canaux installes',()=>assert.equal(handlers.size,2));
 ok('Enregistrement depuis interface',()=>assert.equal(save({appointment_id:'R1',patient_id:'P1',category:'report'}).category,'report'));
 ok('Lecture depuis interface',()=>assert.equal(read('R1').category,'report'));
 ok('Modification depuis interface',()=>assert.equal(save({appointment_id:'R1',patient_id:'P1',category:'refus'}).category,'refus'));
 ok('Fenetre etrangere refusee',()=>assert.throws(()=>handlers.get(CHANNELS.READ)(unauthorized,'R1')));
 ok('Mauvais patient refuse',()=>assert.throws(()=>save({appointment_id:'R1',patient_id:'P2',category:'autre'})));
 ok('Motif inconnu refuse',()=>assert.throws(()=>save({appointment_id:'R1',patient_id:'P1',category:'inconnu'})));
 bridge.fermer();ok('Canaux retires',()=>assert.equal(handlers.size,0));
 const again=installerPont({ipcMain,dbPath:path.join(dir,'demo.sqlite'),allowedWebContentsId:42});
 ok('Persistance apres redemarrage du pont',()=>assert.equal(handlers.get(CHANNELS.READ)(authorized,'R1').category,'refus'));
 again.fermer();ok('Nettoyage final',()=>assert.equal(handlers.size,0));console.log('BILAN '+count+'/10');
}finally{fs.rmSync(dir,{recursive:true,force:true})}
