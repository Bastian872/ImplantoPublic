'use strict';
function parseCsv(text){
 const delimiter=(text.split(/\r?\n/,1)[0].match(/;/g)||[]).length>(text.split(/\r?\n/,1)[0].match(/,/g)||[]).length?';':',';
 const out=[];let row=[],field='',quoted=false;
 for(let i=0;i<text.length;i++){
  const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){field+='"';i++}else quoted=!quoted}
  else if(c===delimiter&&!quoted){row.push(field);field=''}
  else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(field);if(row.some(x=>x!==''))out.push(row);row=[];field=''}
  else field+=c;
 }
 if(quoted)throw Error('CSV: guillemets non fermes');row.push(field);if(row.some(x=>x!==''))out.push(row);
 if(!out.length)throw Error('CSV vide');const headers=out.shift().map(x=>x.replace(/^\uFEFF/,'').trim());
 if(new Set(headers).size!==headers.length)throw Error('Colonnes dupliquees');
 return out.map(row=>{if(row.length!==headers.length)throw Error('Nombre de colonnes invalide');return Object.fromEntries(headers.map((h,i)=>[h,row[i].trim()]))});
}
function normalizeLegacy(text){
 const rows=parseCsv(text);
 const date=v=>{const m=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(v);return m?`${m[3]}-${m[2]}-${m[1]}`:v};
 return rows.map(r=>({external_id:r['ID RDV Desmos'],patient_external_id:r['ID Patient Desmos'],name:r['Nom complet']||[r['Nom'],r['Prénom']].filter(Boolean).join(' '),center:r['Centre'],phone:r['Téléphone']||'',date:date(r['Date']||''),time:r['Heure']||'',kind:r['Type RDV']||'',status:r['Annulé']==='True'?'Annulé':'Prévu'}));
}
module.exports={parseCsv,normalizeLegacy};
