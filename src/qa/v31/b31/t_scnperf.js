// 第十一季場景升級：第一次畫的時間（清快取後 sbg 一次，升級前／升級後／lite 交錯，N 輪取中位數）＋字串大小；VP=phone
const L=require('../../s7/lib.js');const fs=require('fs');
const ALL=['class61','music61','bands61','concert61','rehearsal62','stomp62','rest62','garden63','studio63','chalk63','theater64','backstage64','seats64','warmup65','stage65','bow65'];
(async()=>{const b=await L.chromium.launch();const errs=[];const VPH=process.env.VP==='phone';const VP=VPH?{width:390,height:844}:{width:1180,height:820};
const {page}=await L.open(b,{vp:VP,ver:'app',owned:['full'],errs});
const ev=s=>page.evaluate(s=>__ev(s),s);const KS=(process.env.KS||ALL.join(',')).split(',');const N=+(process.env.N||7);
const r=JSON.parse(await ev(`(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));
 const hid=[...document.body.children].filter(e=>e.style.display!=='none');hid.forEach(e=>{e.dataset.scp=e.style.display||'-';e.style.display='none'});
 const setMode=m=>{SCN31.on=m!=='before';const l=m==='lite';S.lite=l;document.body.classList.toggle('lite',l)};
 const med=a=>{const x=a.slice().sort((p,q)=>p-q);return +x[x.length>>1].toFixed(1)};const res={};
 for(const k of ${JSON.stringify(KS)}){const acc={};for(const m of ['before','after','lite'])acc[m]={g:[],gs:[],len:0};
  for(let n=0;n<${N};n++)for(const m of ['before','after','lite']){setMode(m);SCN31.clear();let t0=performance.now();const s=CHBG[k](800,400);acc[m].g.push(performance.now()-t0);acc[m].len=s.length;
   SCN31.clear();t0=performance.now();CHBG[k](1084,740);acc[m].gs.push(performance.now()-t0);await sl(30)}
  res[k]={};for(const m in acc)res[k][m]={kb:+(acc[m].len/1024).toFixed(0),ms:med(acc[m].g),stageMs:med(acc[m].gs)}}
 setMode('after');hid.forEach(e=>{e.style.display=e.dataset.scp==='-'?'':e.dataset.scp});return JSON.stringify(res)})()`));
const rows=[];for(const k in r){const x=r[k];rows.push(`${k.padEnd(12)} before ${String(x.before.ms).padStart(5)}ms/${x.before.kb}KB  after ${String(x.after.ms).padStart(5)}ms/${x.after.kb}KB  lite ${String(x.lite.ms).padStart(5)}ms/${x.lite.kb}KB  | 題目畫面大小 before ${x.before.stageMs} after ${x.after.stageMs} lite ${x.lite.stageMs}`)}
console.log(rows.join('\n'));fs.writeFileSync(__dirname+`/shots/scn/perf${VPH?'_ph':''}.json`,JSON.stringify(r,null,1));
console.log('ERRS',JSON.stringify(errs.filter(e=>!/promo.json|ERR_TUNNEL|Failed to load resource/.test(e)).slice(0,5)));await b.close()})();
