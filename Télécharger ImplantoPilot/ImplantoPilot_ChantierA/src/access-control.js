'use strict';
// Module autonome pour integration dans le processus principal Electron.
// Prototype uniquement, ne chiffre pas la base de travail.
const crypto=require('node:crypto');
function createAccessControl(load,save){let unlocked=false,attempts=0;const derive=(password,salt)=>crypto.scryptSync(password,salt,32);return {status(){return {configured:!!load(),unlocked}},setup(password){if(load())throw Error('Déjà configuré');if(typeof password!=='string'||password.length<12)throw Error('12 caractères minimum');const salt=crypto.randomBytes(16);save({salt:salt.toString('hex'),hash:derive(password,salt).toString('hex')});unlocked=true;return true},unlock(password){if(attempts>=5)throw Error('Trop de tentatives');const v=load();if(!v)throw Error('Configuration requise');const salt=Buffer.from(v.salt,'hex'),hash=Buffer.from(v.hash,'hex');const ok=salt.length===16&&hash.length===32&&crypto.timingSafeEqual(derive(password,salt),hash);if(!ok){attempts++;return false}attempts=0;unlocked=true;return true},lock(){unlocked=false},requireAccess(){if(!unlocked)throw Error('Application verrouillée')}}}
module.exports={createAccessControl};
