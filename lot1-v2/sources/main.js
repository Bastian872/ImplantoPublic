'use strict';
const {app,BrowserWindow,ipcMain,dialog}=require('electron');
const {backupDatabase,verifyBackup,extractBackup}=require('./backup-service');
const path=require('node:path');
const fs=require('node:fs');
const crypto=require('node:crypto');
const Database=require('better-sqlite3');
const {seed}=require('./data');
const {createAccessControl}=require('./access-control');
const {calculateAlerts}=require('./alerts');
const {openEncryptedDatabase}=require('./encrypted-database');
const {encrypt,decrypt}=require('./secure-vault');
const {restoreEncryptedBackup}=require('./restore-vault');
const clinical=require('./clinical');
const business=require('./business');
const {followupAlerts}=require('./followup-alerts');
let db,access,vault,secureDir,juxtaWindow;
const centers=['Villeurbanne','Lyon Lumières','Lyon Gambetta'];
function openVault(password){
 if(db)throw Error('Base déjà ouverte');
 const file=path.join(secureDir,'demo-encrypted.ipv');
 if(fs.existsSync(path.join(secureDir,'demo.sqlite')))throw Error('Ancienne base en clair détectée : migration manuelle requise, ouverture refusée');

  /* IMPLANTOPILOT_RECOVERY_V1 */

  try {
    vault = openEncryptedDatabase(Database, file, password);
    db = vault.db;
  } catch (openError) {
  /* IP_DIAGNOSTIC_ERREUR_TECHNIQUE_V3 */
  const technicalFailure = /NODE_MODULE_VERSION|ERR_DLOPEN_FAILED|better-sqlite3|different Node\.js version|MODULE_NOT_FOUND|Cannot find module|not a valid Win32 application/i.test(String(openError && (openError.stack || openError.message || openError)));
  if(technicalFailure){
    dialog.showMessageBoxSync({type:'error',title:'ImplantoPilot - composant technique',message:'Un composant de l application ne peut pas etre charge. Cela ne prouve pas que le coffre chiffre est endommage. Ne restaurez pas de sauvegarde pour cette erreur.',buttons:['Fermer'],noLink:true});
    throw openError;
  }


    let message =
      'Impossible d ouvrir le coffre chiffre. ' +
      'Aucune restauration automatique effectuee.';

    try {
      const { inspectRecovery } =
        require('./recovery-check');

      const copies = inspectRecovery(file, password);

      const validCopies = copies.filter(
        item => item.present && item.valid
      );

      if (validCopies.length > 0) {
        message +=
          ' ' + validCopies.length +
          ' copie(s) chiffree(s) valide(s) detectee(s).' +
          ' Une restauration manuelle avec confirmation' +
          ' sera necessaire.';
      } else {
        message +=
          ' Aucune copie valide detectee avec ce mot de passe.';
      }

    } catch (diagnosticError) {
      message +=
        ' Diagnostic indisponible.' +
        ' Conservez tous les fichiers existants.';
    }

    dialog.showMessageBoxSync({
      type: 'warning',
      title: 'ImplantoPilot - Recuperation',
      message: message,
      buttons: ['Fermer'],
      noLink: true
    });

    throw openError;
  }

 try{
db.exec(`CREATE TABLE IF NOT EXISTS patients(id TEXT PRIMARY KEY,name TEXT NOT NULL,center TEXT NOT NULL,phone TEXT DEFAULT '',stage TEXT DEFAULT 'Consultation',consultation TEXT DEFAULT '',quote REAL DEFAULT 0,implant_date TEXT DEFAULT '',admin_date TEXT DEFAULT '',prosthesis_date TEXT DEFAULT '',note TEXT DEFAULT '');CREATE TABLE IF NOT EXISTS appointments(id TEXT PRIMARY KEY,patient_id TEXT NOT NULL REFERENCES patients(id),date TEXT NOT NULL,time TEXT NOT NULL,kind TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'Prévu');CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(date);`);db.exec("CREATE TABLE IF NOT EXISTS app_settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)");
 clinical.initialize(db);business.init(db);seed(db);vault.persist();
 }catch(error){db.close();db=undefined;vault=undefined;throw error}
}
function closeVault(){if(vault){vault.close();vault=undefined;db=undefined}}
function init(){
  /* IP_FAIL_CLOSED_DEMO_V1 - aucun profil implicite */
 if (!process.env.IP_TEST_USERDATA_DIR) {
   throw new Error('Profil fictif explicite obligatoire : demarrage refuse');
 }
 const guardFs = require('node:fs');
 const guardPath = require('node:path');
 const guardDir = guardPath.resolve(process.env.IP_TEST_USERDATA_DIR);
 const guardProof = guardPath.join(guardDir, '.implantopilot-test-isole');
 if (!guardDir.includes('IP_RESTAURATION_ISOLEE_') ||
     !guardFs.existsSync(guardProof) || !guardFs.statSync(guardProof).isFile()) {
   throw new Error('Profil fictif non autorise : demarrage refuse');
 }
 // IP_ISOLATION_EXPLICITE_V1 : activation uniquement sur profil fictif explicitement prepare.
if (process.env.IP_TEST_USERDATA_DIR) {
  const ipFs = require('node:fs');
  const ipPath = require('node:path');
  const ipDir = ipPath.resolve(process.env.IP_TEST_USERDATA_DIR);
  const ipProof = ipPath.join(ipDir, '.implantopilot-test-isole');
  if (!ipFs.existsSync(ipProof) || !ipFs.statSync(ipProof).isFile() ||
      !ipDir.includes('IP_RESTAURATION_ISOLEE_')) {
    throw new Error('Profil fictif isole non valide : ouverture du coffre refusee');
  }
  app.setPath('userData', ipDir);
  if (ipPath.resolve(app.getPath('userData')) !== ipDir) {
    throw new Error('Isolation non appliquee : ouverture du coffre refusee');
  }
}
/* IP_LOT1_GARDE_PROFIL_V1 : verification avant acces au coffre */
  {
    const fsLot1=require('fs');
    const pathLot1=require('path');
    const expectedLot1=process.env.USERPROFILE ? pathLot1.join(process.env.USERPROFILE,'Documents','IP_RESTAURATION_ISOLEE_LOT1_NEUF_V2') : '';
    const configuredLot1=process.env.IP_TEST_USERDATA_DIR || '';
    const actualLot1=app.getPath('userData');
    const normalizeLot1=p=>pathLot1.resolve(p).toLowerCase();
    const allowedLot1=Boolean(expectedLot1 && configuredLot1 && normalizeLot1(expectedLot1)===normalizeLot1(configuredLot1) && normalizeLot1(actualLot1)===normalizeLot1(expectedLot1) && fsLot1.existsSync(pathLot1.join(expectedLot1,'.implantopilot-test-isole')));
    const reportLot1=pathLot1.join(expectedLot1,'RAPPORT_PROFIL_ACTIF_LOT1.txt');
    if(allowedLot1){
      const vaultLot1=pathLot1.join(actualLot1,'demo-encrypted.ipv');
      const linesLot1=['LOT1 PROFIL ACTIF','Executable : '+process.execPath,'Profil configure : '+configuredLot1,'Profil Electron : '+actualLot1,'Coffre attendu : '+vaultLot1,'Coffre present : '+fsLot1.existsSync(vaultLot1),'Isolation : OK','Attention : chemin du coffre attendu, pas preuve du chemin effectivement ouvert par le module'];
      fsLot1.writeFileSync(reportLot1,linesLot1.join('\n')+'\n',{encoding:'utf8',flag:'w'});
    }else{
      throw Error('LOT1 : profil Electron non autorise. Demarrage refuse avant ouverture du coffre.');
    }
  }
 secureDir=path.join(app.getPath('userData'),'DEMONSTRATION_UNIQUEMENT');
 fs.mkdirSync(secureDir,{recursive:true});
 const config=path.join(secureDir,'access.json');
 access=createAccessControl(()=>fs.existsSync(config)?JSON.parse(fs.readFileSync(config,'utf8')):null,v=>fs.writeFileSync(config,JSON.stringify(v),{flag:'wx',mode:0o600}));
}

function state(){const patients=db.prepare('SELECT * FROM patients ORDER BY name').all(),appointments=db.prepare('SELECT a.*,p.name,p.center FROM appointments a JOIN patients p ON p.id=a.patient_id ORDER BY date,time').all();const today=new Date().toLocaleDateString('en-CA');const events=clinical.listEvents(db),extra=business.list(db);return {patients,appointments,clinicalEvents:events,...extra,parcoursAlerts:require('./ip-parcours-alerts').run(db,today),alerts:[...followupAlerts(patients,appointments,events,today),...clinical.clinicalAlerts(patients,events,today),...business.missedAlerts(appointments,extra.missedReviews,today)],centers,today,demo:true}}
function cleanText(x,max=500){return String(x??'').trim().slice(0,max)}
function validDate(x){return x===''||/^\d{4}-\d{2}-\d{2}$/.test(x)}
function register(){
 ipcMain.handle('auth:status',()=>access.status());
 ipcMain.handle('auth:setup',(_,password)=>{access.setup(password);try{openVault(password)}catch(error){access.lock();throw error}return true});
 ipcMain.handle('auth:unlock',(_,password)=>{const ok=access.unlock(password);if(ok){try{openVault(password)}catch(error){access.lock();throw error}}return ok});
 ipcMain.handle('auth:lock',()=>{closeVault();access.lock();return access.status()});
 ipcMain.handle('backup:extract',async(_,password)=>{
  access.requireAccess();
  if(typeof password!=='string'||password.length<12)throw Error('Mot de passe requis');
  // Verify the password against the current vault before closing it.
  const current=path.join(secureDir,'demo-encrypted.ipv');
  if(!fs.existsSync(current))throw Error('Coffre actif absent');
  decrypt(fs.readFileSync(current),password);
  /* IP_CHOIX_COPIES_V1 */
  // Le coffre actif ne doit jamais etre choisi comme source.
  // Le dialogue permet de choisir les anciennes copies, mais ne restaure rien sans confirmation.
  const chosen=await dialog.showOpenDialog({
    title:'Choisir une sauvegarde chiffree ou une ancienne copie (.ipv, .previous, .tmp, .bak)',
    properties:['openFile'],
    defaultPath:secureDir,
    filters:[{name:'Copies chiffrees ImplantoPilot',extensions:['ipv','previous','tmp','bak']},{name:'Tous les fichiers',extensions:['*']}]
  });
  if(chosen.canceled||!chosen.filePaths.length)return {canceled:true};
  if(path.resolve(chosen.filePaths[0])===path.resolve(current))throw Error('Choisissez une sauvegarde différente');
  // Validate the candidate before changing the active database.
  const bytes=decrypt(fs.readFileSync(chosen.filePaths[0]),password);
  if(!bytes.subarray(0,16).equals(Buffer.from('SQLite format 3\0')))throw Error('Sauvegarde SQLite invalide');
   /* IP_CONFIRM_RESTORE_DESTINATION_V2 */
   const isolatedDir=process.env.IP_TEST_USERDATA_DIR;
   if(!isolatedDir || !path.resolve(isolatedDir).includes('IP_RESTAURATION_ISOLEE_') ||
      path.resolve(app.getPath('userData'))!==path.resolve(isolatedDir) ||
      !fs.existsSync(path.join(isolatedDir,'.implantopilot-test-isole')) ||
      path.resolve(current)!==path.resolve(isolatedDir,'DEMONSTRATION_UNIQUEMENT','demo-encrypted.ipv')){
     throw Error('Restauration refusee : profil fictif isole non confirme');
   }
  /* IP_CONFIRM_RESTORE_V1 */
  const confirmation=await dialog.showMessageBox({
    type:'warning',
    title:'ImplantoPilot - confirmer la restauration',
    message:'Remplacer le coffre actif par cette sauvegarde chiffree ?',
    detail:'SOURCE : '+path.resolve(chosen.filePaths[0])+'\nDESTINATION : '+path.resolve(current)+'\n\nLe coffre actif sera remplace. Verifiez les chemins avant de confirmer.',
    buttons:['Annuler','Confirmer la restauration'],
    defaultId:0,
    cancelId:0,
    noLink:true
  });
  if(confirmation.response!==1)return {canceled:true};
  closeVault();
  try{const result=restoreEncryptedBackup(chosen.filePaths[0],current,password);openVault(password);return result}
  catch(error){try{openVault(password)}catch{}throw error}
 });
 /* IP_BACKUP_NOM_UNIQUE_V1 */
 ipcMain.handle('backup:create',async(_,password)=>{
  access.requireAccess();
  if(typeof password!=='string'||password.length<12)throw Error('Mot de passe de sauvegarde requis');
  const suggested='ImplantoPilot_Demo_'+new Date().toISOString().replace(/[:.]/g,'-')+'_'+crypto.randomBytes(3).toString('hex')+'.ipv';
  const chosen=await dialog.showSaveDialog({title:'Sauvegarde chiffree de demonstration',defaultPath:suggested,filters:[{name:'Sauvegarde chiffree',extensions:['ipv']}]});
  if(chosen.canceled||!chosen.filePath)return {canceled:true};
  const selected=path.resolve(chosen.filePath);
  const ext=path.extname(selected).toLowerCase();
  if(ext!=='.ipv')throw Error('Selectionnez un fichier .ipv');
  const dir=path.dirname(selected),base=path.basename(selected,'.ipv');
  let destination=null,fd;
  for(let attempt=0;attempt<100;attempt++){
   const candidate=attempt===0?selected:path.join(dir,base+'_'+new Date().toISOString().replace(/[:.]/g,'-')+'_'+crypto.randomBytes(3).toString('hex')+'.ipv');
   try{fd=fs.openSync(candidate,'wx',0o600);destination=candidate;break}
   catch(e){if(e.code==='EEXIST')continue;throw e}
  }
  if(!destination)throw Error('Impossible de trouver un nom de sauvegarde libre');
  try{
   const data=db.serialize();
   const encrypted=encrypt(data,password);
   fs.writeFileSync(fd,encrypted);
   fs.fsyncSync(fd);
   fs.closeSync(fd);fd=undefined;
   const valid=decrypt(fs.readFileSync(destination),password).equals(data);
   if(!valid)throw Error('Verification de sauvegarde echouee : conserver le fichier pour diagnostic');
   return {valid:true,filePath:destination};
  }finally{if(fd!==undefined)fs.closeSync(fd)}
 });
 ipcMain.handle('demo:preview',()=>{access.requireAccess();return require('./demo-preview').preview()});
 ipcMain.handle('demo:check',()=>{access.requireAccess();return require('./demo-check').check()});
 ipcMain.handle('juxta:sync-status',()=>{access.requireAccess();return require('./juxta-sync-status').getStatus()});
 /* IP_JUXTA_DAILY_DEMO_V1 */
 // Aucun import automatique : controles manuels uniquement tant que le raccordement n'est pas valide.
 /* IP_JUXTA_DAILY_HISTORY_V1 */
 // Desactive par defaut. Ne traite que les trois rendez-vous fictifs.
 const dailyDemoEnabled=()=>process.env.IP_ENABLE_DAILY_DEMO==='1' &&
   !!process.env.IP_TEST_USERDATA_DIR &&
   path.resolve(app.getPath('userData')).includes('IP_RESTAURATION_ISOLEE_');
 const historyKey='juxta_demo_daily_history_v1';
 const successKey='juxta_demo_daily_last_success_v1';
 const getSetting=(key)=>db?db.prepare('SELECT value FROM app_settings WHERE key=?').get(key)?.value:null;
 const setSetting=(key,value)=>db.prepare('INSERT INTO app_settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').run(key,value);
 const recordDaily=(status,detail)=>{
   if(!db||!vault)return;
   let list=[];try{list=JSON.parse(getSetting(historyKey)||'[]');if(!Array.isArray(list))list=[]}catch{}
   list.push({at:new Date().toISOString(),status,detail:String(detail||'').slice(0,180)});
   setSetting(historyKey,JSON.stringify(list.slice(-30)));vault.persist();
 };
 const scheduler=require('./juxta-daily-scheduler').createDailyScheduler({
   enabled:()=>dailyDemoEnabled()&&!!db&&!!vault,
   readLastSuccess:()=>getSetting(successKey),
   writeLastSuccess:(day)=>{setSetting(successKey,day);vault.persist()},
   run:()=>require('./juxta-demo-import').run(db,vault)
 });
 const dailyTick=async()=>{
   try{const result=await scheduler.check();
     if(result.status==='success')recordDaily('success','3 rendez-vous fictifs');
     if(result.status==='error')recordDaily('error',result.message);
   }catch(e){console.error('Planification fictive :',e.message)}
 };
 const dailyTimer=setInterval(dailyTick,60000);
 dailyTimer.unref?.();
 ipcMain.handle('juxta:daily-demo-history',()=>{
   access.requireAccess();
   let items=[];try{items=JSON.parse(getSetting(historyKey)||'[]')}catch{}
   return {enabled:dailyDemoEnabled(),lastSuccess:getSetting(successKey),items:Array.isArray(items)?items:[]};
 });
 ipcMain.handle('juxta:daily-demo-status',()=>{
  access.requireAccess();
  const {parisParts}=require('./juxta-daily-scheduler');
  return {enabled:false,mode:'simulation',day:parisParts(new Date()).day,message:'Planification preparee, execution automatique desactivee'};
 });
 /* IP_JUXTA_QUALIFICATION_PREVIEW_V1 */
 ipcMain.handle('juxta:qualification-preview',(_,data)=>{access.requireAccess();if(!process.env.IP_TEST_USERDATA_DIR)throw Error('Profil fictif obligatoire');return require('./juxta-qualification').qualify(data)});

 /* IP_QUALIFICATIONS_PERSISTANTES_V1 */
 ipcMain.handle('ip:qualifications:list',()=>{if(!access.status().unlocked)return [];access.requireAccess();if(!process.env.IP_TEST_USERDATA_DIR||!path.resolve(app.getPath('userData')).includes('IP_RESTAURATION_ISOLEE_'))throw Error('Profil fictif isole requis');return require('./ip-qualifications-fictives').list(db)});
 ipcMain.handle('ip:qualifications:save',(_,item)=>{access.requireAccess();if(!process.env.IP_TEST_USERDATA_DIR||!path.resolve(app.getPath('userData')).includes('IP_RESTAURATION_ISOLEE_'))throw Error('Profil fictif isole requis');return require('./ip-qualifications-fictives').save(db,vault,item)});
 /* IP_ALERTES_PARCOURS_V1 */
 ipcMain.handle('ip:parcours:alerts',()=>{access.requireAccess();if(!process.env.IP_TEST_USERDATA_DIR||!path.resolve(app.getPath('userData')).includes('IP_RESTAURATION_ISOLEE_'))throw Error('Profil fictif isole requis');const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());return require('./ip-parcours-alerts').run(db,today)});
 ipcMain.handle('juxta:demo-import',()=>{access.requireAccess();if(!process.env.IP_TEST_USERDATA_DIR||!path.resolve(app.getPath('userData')).includes('IP_RESTAURATION_ISOLEE_'))throw Error('Profil isole obligatoire');return require('./juxta-demo-import').run(db,vault)});
 ipcMain.handle('juxta:open',async()=>{access.requireAccess();const {ORIGIN,isAllowed}=require('./juxta-live');if(juxtaWindow&&!juxtaWindow.isDestroyed()){juxtaWindow.focus();return {message:'Fenetre Juxta ouverte'}}juxtaWindow=new BrowserWindow({width:1150,height:820,webPreferences:{partition:'persist:juxta-only',nodeIntegration:false,contextIsolation:true,sandbox:true}});juxtaWindow.webContents.setWindowOpenHandler(()=>({action:'deny'}));juxtaWindow.webContents.on('will-navigate',(event,url)=>{if(!isAllowed(url))event.preventDefault()});juxtaWindow.webContents.on('will-redirect',(event,url)=>{if(!isAllowed(url))event.preventDefault()});await juxtaWindow.loadURL(ORIGIN+'/GRV/');return {message:'Connectez-vous a Juxta dans la fenetre, puis cliquez sur Actualiser'}});
 ipcMain.handle('juxta:refresh',async()=>{access.requireAccess();if(!juxtaWindow||juxtaWindow.isDestroyed()){return {message:'Ouvrez Juxta avec le bouton Connexion Juxta avant actualisation'};}const {readFromAuthenticatedWindow}=require('./juxta-live');const day=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());const raw=await readFromAuthenticatedWindow(juxtaWindow,day);const rows=require('./juxta-normalize').normalize(raw);if(!rows.length)return {message:'Aucun rendez-vous retourne',state:state()};return {message:`Juxta : ${rows.length} rendez-vous lus et valides en apercu. Import reel bloque jusqu'a validation Windows et correspondance des champs.`,state:state()}});
 ipcMain.handle('desmos:import-file',async()=>{access.requireAccess();const selected=await dialog.showOpenDialog({title:'Importer un export Desmos normalise (JSON)',properties:['openFile'],filters:[{name:'Exports Desmos',extensions:['json','csv']}]});if(selected.canceled||!selected.filePaths.length)return {message:'Import annule'};const fs=require('node:fs');const file=selected.filePaths[0];if(fs.statSync(file).size>5000000)throw Error('Fichier trop volumineux');const text=fs.readFileSync(file,'utf8');const rows=path.extname(file).toLowerCase()==='.csv'?require('./desmos-legacy-csv').normalizeLegacy(text):(()=>{const payload=JSON.parse(text);return Array.isArray(payload)?payload:payload?.rows})();if(!Array.isArray(rows))throw Error('Export Desmos non reconnu'); const result=require('./desmos-import').importRows(db,rows);vault.persist();return {message:`${result.created} rendez-vous ajoutes, ${result.updated} actualises`}});
 ipcMain.handle('business:save',(_,kind,item)=>{access.requireAccess();const handlers={correspondent:business.saveCorrespondent,implant:business.saveImplant,quote:business.saveQuoteLine,review:business.reviewMissed};if(!Object.hasOwn(handlers,kind))throw Error('Type non autorisé');const id=handlers[kind](db,item);vault.persist();return {id}});
 ipcMain.handle('clinical:save',(_,item)=>{access.requireAccess();const id=clinical.saveEvent(db,item);vault.persist();return {id}});
 ipcMain.handle('state',()=>{access.requireAccess();return state()});ipcMain.handle('patient:save',(_,p)=>{access.requireAccess();if(!p||typeof p!=='object')throw Error('Données invalides');const name=cleanText(p.name,120),center=cleanText(p.center,60);if(!name||!centers.includes(center))throw Error('Nom et centre requis');const consultation=cleanText(p.consultation,10),implant_date=cleanText(p.implant_date,10),admin_date=cleanText(p.admin_date,10),prosthesis_date=cleanText(p.prosthesis_date,10);if(![consultation,implant_date,admin_date,prosthesis_date].every(validDate))throw Error('Date invalide');const quote=Number(p.quote||0);if(!Number.isFinite(quote)||quote<0||quote>1000000)throw Error('Montant invalide');const fields={name,center,phone:cleanText(p.phone,25),stage:cleanText(p.stage,40),consultation,quote,implant_date,admin_date,prosthesis_date,note:cleanText(p.note,2000)};if(p.id){const q=db.prepare('UPDATE patients SET name=@name,center=@center,phone=@phone,stage=@stage,consultation=@consultation,quote=@quote,implant_date=@implant_date,admin_date=@admin_date,prosthesis_date=@prosthesis_date,note=@note WHERE id=@id').run({...fields,id:p.id});if(!q.changes)throw Error('Patient introuvable')}else db.prepare('INSERT INTO patients (id,name,center,phone,stage,consultation,quote,implant_date,admin_date,prosthesis_date,note) VALUES (@id,@name,@center,@phone,@stage,@consultation,@quote,@implant_date,@admin_date,@prosthesis_date,@note)').run({...fields,id:crypto.randomUUID()});vault.persist();return state()});ipcMain.handle('appointment:save',(_,a)=>{access.requireAccess();if(!a||!validDate(a.date)||!a.date||!/^([01]\d|2[0-3]):[0-5]\d$/.test(a.time||''))throw Error('Date ou heure invalide');if(!db.prepare('SELECT id FROM patients WHERE id=?').get(a.patient_id))throw Error('Patient introuvable');const kind=cleanText(a.kind,80);if(!kind)throw Error('Type requis');db.prepare('INSERT INTO appointments (id,patient_id,date,time,kind,status) VALUES (?,?,?,?,?,?)').run(crypto.randomUUID(),a.patient_id,a.date,a.time,kind,'Prévu');vault.persist();return state()});ipcMain.handle('demo:refresh',()=>{access.requireAccess();return ({message:'Mode démonstration : aucune connexion Desmos, aucune donnée réelle importée.'})});}
function createWindow(){const win=new BrowserWindow({width:1450,height:900,minWidth:900,minHeight:650,webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false,sandbox:true}});win.loadFile(path.join(__dirname,'index.html'));win.webContents.on('did-finish-load',()=>{win.webContents.setZoomFactor(1)});win.webContents.setWindowOpenHandler(()=>({action:'deny'}));win.webContents.on('will-navigate',e=>e.preventDefault());}
app.whenReady().then(()=>{try{init();register();createWindow()}catch(error){console.error('ImplantoPilot: échec du démarrage',error);app.quit();return}app.on('activate',()=>{if(!BrowserWindow.getAllWindows().length)createWindow()})}).catch(error=>{console.error('ImplantoPilot: initialisation impossible',error);app.quit()});app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});app.on('before-quit',()=>{if(vault)closeVault()});
