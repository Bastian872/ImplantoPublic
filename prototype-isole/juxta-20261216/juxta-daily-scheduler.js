'use strict';
// ImplantoPilot - moteur de planification fictive, non raccorde a Electron.
// Aucune connexion reseau, aucun acces au coffre, aucun import automatique actif.
const TIME_ZONE = 'Europe/Paris';
const formatter = new Intl.DateTimeFormat('en-GB', {timeZone: TIME_ZONE, year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function parisParts(now) {
  const date = now instanceof Date ? now : new Date(now);
  if (!Number.isFinite(date.getTime())) throw new TypeError('Date invalide');
  const p=Object.fromEntries(formatter.formatToParts(date).filter(x=>x.type!=='literal').map(x=>[x.type,x.value]));
  return {day:`${p.year}-${p.month}-${p.day}`,minute:Number(p.hour)*60+Number(p.minute)};
}
function createDailyScheduler({run,readLastSuccess,writeLastSuccess,enabled=()=>false,hour=7,minute=0,now=()=>new Date()}={}) {
  if(typeof run!=='function'||typeof readLastSuccess!=='function'||typeof writeLastSuccess!=='function'||typeof enabled!=='function')throw new TypeError('Fonctions requises');
  if(!Number.isInteger(hour)||hour<0||hour>23||!Number.isInteger(minute)||minute<0||minute>59)throw new RangeError('Heure invalide');
  let running=false;
  async function check() {
    if(!enabled())return {status:'disabled'};
    if(running)return {status:'busy'};
    const {day,minute:current}=parisParts(now());
    if(current<hour*60+minute)return {status:'too-early',day};
    running=true;
    try {
      if(await readLastSuccess()===day)return {status:'already-done',day};
      const result=await run();
      if(!result||result.demo!==true)throw new Error('Resultat fictif non confirme');
      await writeLastSuccess(day);
      return {status:'success',day,result};
    } catch(error) {return {status:'error',day,message:String(error&&error.message||error)};}
    finally {running=false;}
  }
  return {check};
}
module.exports={parisParts,createDailyScheduler};
