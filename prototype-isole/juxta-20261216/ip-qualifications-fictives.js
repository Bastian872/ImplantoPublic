'use strict';
// IP_QUALIFICATIONS_PERSISTANTES_V1 : SQLite dans le coffre fictif uniquement.
const CENTRES=['Villeurbanne','Lyon Lumières','Lyon Gambetta'];
const SITUATIONS=['manque','annule','reporte'];
const MOTIFS=['inconnu','erreur','refus_patient','report','autre'];
function init(db){db.exec("CREATE TABLE IF NOT EXISTS ip_qualifications_fictives (appointment_id TEXT PRIMARY KEY, situation TEXT NOT NULL, motif TEXT NOT NULL, reprogramme INTEGER NOT NULL DEFAULT 0, commentaire TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL)");}
function ensure(db,a){
 if(!a||typeof a!=='object')throw Error('Qualification absente');
 const id=String(a.appointmentId||'');
 const row=db.prepare('SELECT a.id,p.name,p.center FROM appointments a JOIN patients p ON p.id=a.patient_id WHERE a.id=?').get(id);
 if(!row)throw Error('Rendez-vous fictif introuvable');
 if(!CENTRES.includes(row.center)||!/(fictif|démo|demo)/i.test(row.name))throw Error('Seuls les patients fictifs sont autorises');
 if(!SITUATIONS.includes(a.situation)||!MOTIFS.includes(a.motif))throw Error('Situation ou motif invalide');
 if(a.situation==='reporte'&&a.motif==='refus_patient')throw Error('Un report ne prouve pas un refus');
 if(a.motif==='refus_patient'&&a.situation!=='annule')throw Error('Refus explicite reserve aux annulations confirmees');
 if(typeof a.reprogramme!=='boolean')throw Error('Reprogrammation a confirmer');
 const commentaire=String(a.commentaire||'').trim();if(commentaire.length>300)throw Error('Commentaire trop long');
 return {id,situation:a.situation,motif:a.motif,reprogramme:a.reprogramme?1:0,commentaire};
}
function save(db,vault,a){init(db);const q=ensure(db,a);db.prepare('INSERT INTO ip_qualifications_fictives(appointment_id,situation,motif,reprogramme,commentaire,updated_at) VALUES (@id,@situation,@motif,@reprogramme,@commentaire,@updated_at) ON CONFLICT(appointment_id) DO UPDATE SET situation=excluded.situation,motif=excluded.motif,reprogramme=excluded.reprogramme,commentaire=excluded.commentaire,updated_at=excluded.updated_at').run({...q,updated_at:new Date().toISOString()});vault.persist();return list(db);}
function list(db){init(db);const rows=db.prepare('SELECT q.*,a.date,a.time,p.name,p.center FROM ip_qualifications_fictives q JOIN appointments a ON a.id=q.appointment_id JOIN patients p ON p.id=a.patient_id ORDER BY q.updated_at DESC').all();const fictifs=rows.filter(x=>CENTRES.includes(x.center)&&/(fictif|démo|demo)/i.test(x.name));// IP_LISTE_RDV_FICTIFS_V2 : selection issue directement de la meme base SQLite que la sauvegarde.
 const appointments=db.prepare('SELECT a.id,a.date,a.time,p.name,p.center FROM appointments a JOIN patients p ON p.id=a.patient_id ORDER BY a.date,a.time').all().filter(x=>CENTRES.includes(x.center)&&/(fictif|démo|demo)/i.test(x.name));
 return {appointments,items:fictifs,alerts:fictifs.filter(x=>!x.reprogramme&&x.motif!=='refus_patient'&&['manque','annule','reporte'].includes(x.situation)).map(x=>({appointmentId:x.appointment_id,name:x.name,center:x.center,date:x.date,situation:x.situation,motif:x.motif,message:'Reprogrammation a verifier'}))};}
module.exports={init,save,list};
