'use strict';
const crypto=require('node:crypto');
const fs=require('node:fs');
const MAGIC=Buffer.from('IPV1');
function key(password,salt){if(typeof password!=='string'||password.length<12)throw Error('Mot de passe trop court');return crypto.scryptSync(password,salt,32)}
function encrypt(data,password){const salt=crypto.randomBytes(16),iv=crypto.randomBytes(12);const cipher=crypto.createCipheriv('aes-256-gcm',key(password,salt),iv);const body=Buffer.concat([cipher.update(data),cipher.final()]);return Buffer.concat([MAGIC,salt,iv,cipher.getAuthTag(),body])}
function decrypt(payload,password){if(!Buffer.isBuffer(payload)||payload.length<48||!payload.subarray(0,4).equals(MAGIC))throw Error('Format de coffre invalide');const salt=payload.subarray(4,20),iv=payload.subarray(20,32),tag=payload.subarray(32,48);const decipher=crypto.createDecipheriv('aes-256-gcm',key(password,salt),iv);decipher.setAuthTag(tag);return Buffer.concat([decipher.update(payload.subarray(48)),decipher.final()])}
// Le lien dur est cree sans ecrasement; ne pas utiliser sur un dossier reseau sans validation.
function saveEncrypted(source,destination,password){
 const data=fs.readFileSync(source),payload=encrypt(data,password);
 const path=require('node:path');
 const tmp=path.join(path.dirname(destination),'.ip-backup-'+crypto.randomUUID()+'.tmp');
 let fd;
 try{
  fd=fs.openSync(tmp,'wx',0o600);fs.writeFileSync(fd,payload);fs.fsyncSync(fd);fs.closeSync(fd);fd=undefined;
  if(!decrypt(fs.readFileSync(tmp),password).equals(data))throw Error('Verification de sauvegarde echouee');
  fs.linkSync(tmp,destination);return true;
 }finally{if(fd!==undefined)fs.closeSync(fd);if(fs.existsSync(tmp))fs.unlinkSync(tmp)}
}
module.exports={encrypt,decrypt,saveEncrypted};
