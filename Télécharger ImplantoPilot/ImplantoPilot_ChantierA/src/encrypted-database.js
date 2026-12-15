'use strict';
// Moteur candidat indépendant : non activé dans main.js.
const fs=require('node:fs');
const {encrypt,decrypt}=require('./secure-vault');
function openEncryptedDatabase(Database,filename,password){
 if(typeof Database!=='function')throw Error('Pilote SQLite manquant');
 if(typeof password!=='string'||password.length<12)throw Error('Mot de passe insuffisant');
 const db=fs.existsSync(filename)?new Database(decrypt(fs.readFileSync(filename),password)):new Database(':memory:');
 function persist(){
  const snapshot=db.serialize();
  const encrypted=encrypt(snapshot,password);
  const tmp=filename+'.tmp';
  // Ne pas écraser un journal de reprise d'une exécution précédente.
  if(fs.existsSync(tmp))throw Error('Fichier temporaire existant : récupération manuelle nécessaire');
  let fd;
  try{
   fd=fs.openSync(tmp,'wx',0o600);
   fs.writeFileSync(fd,encrypted);
   fs.fsyncSync(fd);
   fs.closeSync(fd);fd=undefined;
   // Conserver l'ancien coffre jusqu'à la validation de la nouvelle copie.
   const check=decrypt(fs.readFileSync(tmp),password);
   if(!check.equals(snapshot))throw Error('Vérification de persistance échouée');
   if(fs.existsSync(filename)){
    const previous=filename+'.previous';
    if(fs.existsSync(previous)){
      const archive=previous+'.'+Date.now()+'.bak';
      fs.renameSync(previous,archive);
    }
    fs.renameSync(filename,previous);
    try{fs.renameSync(tmp,filename)}catch(error){fs.renameSync(previous,filename);throw error}
   }else fs.renameSync(tmp,filename);
  }finally{if(fd!==undefined)fs.closeSync(fd)}
 }
 return {db,persist,close(){db.close()}};
}
module.exports={openEncryptedDatabase};
