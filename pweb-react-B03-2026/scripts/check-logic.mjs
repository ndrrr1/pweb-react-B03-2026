import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath,pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {stripTypeScriptTypes} from 'node:module';
const project=fileURLToPath(new URL('../',import.meta.url));
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'amu-logic-'));
for(const name of ['types/model','utils/rules']){
 const result=stripTypeScriptTypes(fs.readFileSync(project+'/src/'+name+'.ts','utf8')).replace('"../types/model"','"../types/model.mjs"');
 fs.mkdirSync(path.dirname(tmp+'/'+name+'.mjs'),{recursive:true});
 fs.writeFileSync(tmp+'/'+name+'.mjs',result);
}
const {match,ghost,conflicts}=await import(pathToFileURL(path.join(tmp,'utils/rules.mjs')).href);
const {transitions,blank,norm}=await import(pathToFileURL(path.join(tmp,'types/model.mjs')).href);
let count=0;
const check=(label,fn)=>{fn();count++;console.log('PASS:',label)};
check('skill match 75% dan missing Docker',()=>assert.deepEqual(match(['React','TypeScript','CSS','Docker'],['React','TypeScript','CSS']),{hits:['React','TypeScript','CSS'],missing:['Docker'],score:75}));
check('skill match 100% setelah Docker',()=>assert.equal(match(['React','TypeScript','CSS','Docker'],['React','TypeScript','CSS','Docker']).score,100));
check('case-insensitive dan trim',()=>assert.equal(match([' React ','CSS'],['react','css']).score,100));
check('required kosong menghasilkan 0, bukan NaN',()=>assert.equal(match([],['React']).score,0));
check('normalisasi company dan role',()=>assert.equal(norm(' Nusantara CLOUD '),norm('nusantara cloud')));
const now=Date.now();const originalNow=Date.now;Date.now=()=>now;
for(const status of ['APPLIED','SCREENING']){
 check(status+' tepat 14 hari belum rawan',()=>assert.equal(ghost({...blank(),status,lastUpdatedAt:new Date(now-14*86400000).toISOString()}),false));
 check(status+' lebih 14 hari rawan',()=>assert.equal(ghost({...blank(),status,lastUpdatedAt:new Date(now-14*86400000-1).toISOString()}),true));
}
check('status lain bukan rawan',()=>assert.equal(ghost({...blank(),status:'INTERVIEW',lastUpdatedAt:new Date(now-15*86400000).toISOString()}),false));
Date.now=originalNow;
const a={...blank(),status:'INTERVIEW',interviewDateTime:'2026-12-01T10:00'};
const b={...blank(),status:'INTERVIEW',interviewDateTime:'2026-12-01T10:30'};
check('interview selisih 30 menit bentrok',()=>assert.equal(conflicts([a,b]).length,1));
check('interview tepat 60 menit tidak bentrok',()=>assert.equal(conflicts([a,{...b,interviewDateTime:'2026-12-01T11:00'}]).length,0));
check('interview beda 59 menit masih bentrok',()=>assert.equal(conflicts([a,{...b,interviewDateTime:'2026-12-01T10:59'}]).length,1));
check('status OFFER tidak dihitung sebagai bentrok',()=>assert.equal(conflicts([a,{...b,status:'OFFER'}]).length,0));
check('OFFER dan REJECTED final',()=>{assert.deepEqual(transitions.OFFER,[]);assert.deepEqual(transitions.REJECTED,[])});
check('GHOSTED kembali SCREENING',()=>assert.deepEqual(transitions.GHOSTED,['SCREENING']));
check('WISHLIST tidak langsung OFFER',()=>{assert.deepEqual(transitions.WISHLIST,['APPLIED']);assert.ok(!transitions.WISHLIST.includes('OFFER'))});
console.log('TOTAL:',count,'checks passed');

fs.rmSync(tmp,{recursive:true,force:true});
