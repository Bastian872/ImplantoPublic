'use strict';
const fs=require('node:fs');
const {decrypt}=require('./secure-vault');
// Diagnostic read-only. Never silently restores an older snapshot.
function inspectRecovery(file,password){
 const candidates=[file,file+'.previous',file+'.tmp'];
 return candidates.map(filename=>{
  if(!fs.existsSync(filename))return {filename,present:false,valid:false};
  try{const bytes=decrypt(fs.readFileSync(filename),password);return {filename,present:true,valid:bytes.subarray(0,16).equals(Buffer.from('SQLite format 3\0')),size:bytes.length}}
  catch{return {filename,present:true,valid:false}}
 });
}
module.exports={inspectRecovery};
