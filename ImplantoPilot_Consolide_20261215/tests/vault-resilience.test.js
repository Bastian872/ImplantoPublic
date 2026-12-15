'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {encrypt,decrypt,saveEncrypted}=require('../src/secure-vault');
const pass='MotDePasseFictif2026!';
test('coffre chiffré : restitution identique et mots de passe incorrects rejetés',()=>{const original=Buffer.from('Données entièrement fictives');const payload=encrypt(original,pass);assert.deepEqual(decrypt(payload,pass),original);assert.throws(()=>decrypt(payload,'MauvaisMotDePasse2026!'));assert.equal(payload.includes(original),false)});
test('coffre altéré : refus de déchiffrement',()=>{const payload=encrypt(Buffer.from('Fictif'),pass);payload[payload.length-1]^=1;assert.throws(()=>decrypt(payload,pass))});
test('sauvegarde : pas d écrasement silencieux',()=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ip-test-'));try{const source=path.join(dir,'source.db'),dest=path.join(dir,'backup.ipv');fs.writeFileSync(source,'fictif');saveEncrypted(source,dest,pass);assert.equal(decrypt(fs.readFileSync(dest),pass).toString(),'fictif');assert.throws(()=>saveEncrypted(source,dest,pass));assert.equal(decrypt(fs.readFileSync(dest),pass).toString(),'fictif')}finally{fs.rmSync(dir,{recursive:true,force:true})}});
