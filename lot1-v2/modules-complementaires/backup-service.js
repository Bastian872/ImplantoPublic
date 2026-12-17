'use strict';
const fs=require('node:fs');const os=require('node:os');const path=require('node:path');const {saveEncrypted,decrypt}=require('./secure-vault');
async function backupDatabase(db,destination,password){if(!db||typeof db.backup!=='function')throw Error('Base SQLite indisponible');const dir=fs.mkdtempSync(path.join(os.tmpdir(),'implanto-backup-'));const snapshot=path.join(dir,'snapshot.sqlite');try{await db.backup(snapshot);saveEncrypted(snapshot,destination,password);return true}finally{fs.rmSync(dir,{recursive:true,force:true})}}
function verifyBackup(file,password){const data=decrypt(fs.readFileSync(file),password);if(!data.subarray(0,16).equals(Buffer.from('SQLite format 3\0')))throw Error('Sauvegarde SQLite invalide');return {valid:true,bytes:data.length}}
module.exports={backupDatabase,verifyBackup};
// Restauration prudente : extrait vers un NOUVEAU fichier, jamais sur la base active.
function extractBackup(source,destination,password){if(fs.existsSync(destination))throw Error('Le fichier de destination existe déjà');const content=decrypt(fs.readFileSync(source),password);if(!content.subarray(0,16).equals(Buffer.from('SQLite format 3\0')))throw Error('Fichier SQLite invalide');fs.writeFileSync(destination,content,{flag:'wx',mode:0o600});return {bytes:content.length}}
module.exports.extractBackup=extractBackup;
