'use strict';
const fs=require('node:fs');const path=require('node:path');
const {normalize}=require('./juxta-normalize');
function check(){const source=path.join(__dirname,'..','TEST_RDV_FICTIFS.json');const data=JSON.parse(fs.readFileSync(source,'utf8'));const rows=normalize(data);const centers=['Villeurbanne','Lyon Lumières','Lyon Gambetta'];if(rows.length!==3||new Set(rows.map(x=>x.external_id)).size!==3||centers.some(c=>!rows.some(x=>x.center===c)))throw Error('Jeu fictif incomplet');return {count:rows.length,centers:centers.length,names:rows.map(x=>x.name),message:'Test fictif OK : 3 rendez-vous, 3 centres. Aucune donnée modifiée.'}}
module.exports={check};
