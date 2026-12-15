'use strict';
const fs=require('node:fs');
const {decrypt}=require('./secure-vault');
// Only call while the application database is CLOSED. Never writes plaintext.
function restoreEncryptedBackup(backup,destination,password){
 if(!fs.existsSync(backup))throw Error('Sauvegarde introuvable');
 const payload=fs.readFileSync(backup);
 const plain=decrypt(payload,password);
 if(!plain.subarray(0,16).equals(Buffer.from('SQLite format 3\0')))throw Error('Base SQLite invalide');
 const tmp=destination+'.restore-tmp',previous=destination+'.before-restore';
 if(fs.existsSync(tmp)||fs.existsSync(previous))throw Error('Restauration précédente à examiner');
 let fd;
 try{
  fd=fs.openSync(tmp,'wx',0o600);fs.writeFileSync(fd,payload);fs.fsyncSync(fd);fs.closeSync(fd);fd=undefined;
  if(!decrypt(fs.readFileSync(tmp),password).equals(plain))throw Error('Copie de restauration non conforme');
  if(fs.existsSync(destination))fs.renameSync(destination,previous);
  try{fs.renameSync(tmp,destination)}catch(error){if(fs.existsSync(previous)&&!fs.existsSync(destination))fs.renameSync(previous,destination);throw error}
  return {restored:true,previousPreserved:fs.existsSync(previous)};
 }finally{if(fd!==undefined)fs.closeSync(fd);if(fs.existsSync(tmp))fs.unlinkSync(tmp)}
}
module.exports={restoreEncryptedBackup};
