'use strict';
const statuses=new Set(['annule','manque','reporte']);const reasons=new Set(['inconnu','erreur','refus_patient','report','autre']);
function qualify(d){if(!d||typeof d!=='object'||!/^IP-FICTIF-[VLG]-20261216$/.test(d.appointmentId||''))throw Error('Identifiant fictif invalide');if(!statuses.has(d.status)||!reasons.has(d.reason))throw Error('Qualification invalide');if(d.status==='reporte'&&d.reason==='refus_patient')throw Error('Un report ne prouve pas un refus');return {demo:true,appointmentId:d.appointmentId,status:d.status,reason:d.reason,needsReview:d.reason==='inconnu'}}
module.exports={qualify};
