'use strict';
// Activation verrouillee tant que les conditions reelles ne sont pas verifiees.
const {CENTERS}=require('./sync-engine');
function getStatus(){return Object.freeze({enabled:false,mode:'simulation-seulement',centers:[...CENTERS],liveReaderValidated:false,fieldMappingValidated:false,encryptedPersistenceValidated:false,authorizationValidated:false});}
module.exports={getStatus};
