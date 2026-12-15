'use strict';
const {normalize}=require('./juxta-normalize');
const {importRows}=require('./desmos-import');
function applyVerifiedResponse(db,response,center){
 const rows=normalize(response,center);
 if(!rows.length)return {created:0,updated:0,total:0};
 return importRows(db,rows);
}
module.exports={applyVerifiedResponse};
