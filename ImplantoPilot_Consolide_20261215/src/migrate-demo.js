'use strict';
// Migration explicite, sans suppression de la source. Réservée aux données fictives.
const fs=require('node:fs');
const {encrypt,decrypt}=require('./secure-vault');
function migrateDemo(source,target,password){
 if(!fs.existsSync(source))throw Error('Source absente');
 if(fs.existsSync(target))throw Error('Destination existante');
 const original=fs.readFileSync(source);
 if(!original.subarray(0,16).equals(Buffer.from('SQLite format 3\0')))throw Error('Source SQLite invalide');
 const encrypted=encrypt(original,password);
 try{
  fs.writeFileSync(target,encrypted,{flag:'wx',mode:0o600});
  if(!decrypt(fs.readFileSync(target),password).equals(original))throw Error('Contrôle de migration échoué');
  return {bytes:original.length,sourcePreserved:true};
 }catch(error){if(fs.existsSync(target))fs.unlinkSync(target);throw error}
}
module.exports={migrateDemo};
