'use strict';
const crypto=require('node:crypto');
const fs=require('node:fs');
const MAGIC=Buffer.from('IPV1');
function key(password,salt){if(typeof password!=='string'||password.length<12)throw Error('Mot de passe trop court');return crypto.scryptSync(password,salt,32)}
function encrypt(data,password){const salt=crypto.randomBytes(16),iv=crypto.randomBytes(12);const cipher=crypto.createCipheriv('aes-256-gcm',key(password,salt),iv);const body=Buffer.concat([cipher.update(data),cipher.final()]);return Buffer.concat([MAGIC,salt,iv,cipher.getAuthTag(),body])}
function decrypt(payload,password){if(!Buffer.isBuffer(payload)||payload.length<48||!payload.subarray(0,4).equals(MAGIC))throw Error('Format de coffre invalide');const salt=payload.subarray(4,20),iv=payload.subarray(20,32),tag=payload.subarray(32,48);const decipher=crypto.createDecipheriv('aes-256-gcm',key(password,salt),iv);decipher.setAuthTag(tag);return Buffer.concat([decipher.update(payload.subarray(48)),decipher.final()])}
function saveEncrypted(source,destination,password){if(fs.existsSync(destination))throw Error('Sauvegarde existante : choisissez un autre nom');const data=fs.readFileSync(source);const payload=encrypt(data,password);const tmp=destination+'.tmp';try{fs.writeFileSync(tmp,payload,{flag:'wx',mode:0o600});fs.renameSync(tmp,destination)}finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp)}}
module.exports={encrypt,decrypt,saveEncrypted};
