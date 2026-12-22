// R1：每種題型真的跑很多次，列出題目、選項、答案
const L=require('../../../s7/lib.js');const fs=require('fs');
const CODES={66:['ear32:zh','ph31:snd:o','ph31:c|k','blend31:cat|cap|kid','blend31:dog|pot|top','cvc32:cap-map','cvc32:cat-sat','sub32:12-4','sub32:13-5','sub32:14-6','tally31:taste','zpic31:眼睛|耳朵|鼻子|嘴巴','body32:face'],
67:['ear32:sh','ph31:h','ph31:b','hand32:cmp','hand32:span','cvc32:cat-hat','cvc32:hot-pot','cvc32:big-pig','blend31:big|bag|bat','zpic31:骨頭|膝蓋|手|腳','order31:fall67','body32:joint'],
68:['ear32:ch','cmp32:46|64','cmp32:57|53','cmp32:38|83','cmp32:auto','ph31:snd:e','ph31:r','ten31:8+5','ten31:9+4','blend31:red|pen|ten','cvc32:hen-pen','zpic31:吃飯|喝水|炒菜|牙齒','order31:wash68','body32:slide'],
69:['ear32:en','sub32:20-3','sub32:20-4','sub32:15-7','sub32:16-8','sub32:auto','ph31:f','ph31:l','blend31:fan|fin','blend31:leg|log|lip','cvc32:fan-pan','cvc32:log-dog','cvc32:lid-kid','zpic31:牙齒|牙刷|眼睛|鼻子','order31:tooth69'],
70:['ear32:all','cvc32:pot-pet','ph31:snd:o','clock8:9:00','clock8:7:00','zpic31:晚安|睡覺|長高|牙刷','order31:sleep70','sub32:17-9','sub32:18-9','hand32:tall','ten31:7+6','ph31:auto','cvc32:bat-bag','cvc32:auto','blend31:auto']};
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,save:L.save40('princess',{chDone:69,ch:65,progs:Array(69).fill(10).concat([0]),diff:'mid',sound:false,liteUser:true})});
const ev=s=>page.evaluate(s=>__ev(s),s);
const cons=[];page.on('console',m=>{const t=m.text();if(/types12|types|quest/.test(t))cons.push(t.slice(0,160))});
await ev(`hush();clearEnd&&clearEnd();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(65);S.level=1;S.prog=1;S.q=0;S.qs=['ear32:zh','quiz:五種感覺'];go('stage')`);await page.waitForTimeout(1500);
await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await page.waitForTimeout(2500);
console.log('play',await ev(`!!document.querySelector('.play')+'|'+(document.querySelector('.play')||{}).childElementCount+'|'+S.screen`));
await ev(`window.__R=[];right=function(el,parts){window.__R.push({el:el&&(el.outerHTML||'').replace(/<svg[\\s\\S]*?<\\/svg>/g,'').slice(0,200),parts:JSON.stringify(parts)})}`);
const out=[];
for(const diff of ['easy','medium','hard'])for(const ch of Object.keys(CODES))for(const code of CODES[ch]){
 const n=/ph31|cvc32|ear32|blend31/.test(code)?40:8;
 const r=await page.evaluate(([diff,ch,code,n])=>__ev(`(()=>{const res=[];
 hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(${ch}-1);S.level=1;S.q=0;S.diff='${diff}';S.qs=[${JSON.stringify(code)},'quiz:五種感覺'];
 
 for(let i=0;i<${n};i++){S.lock=false;window.__R=[];window.__s7log=[];const play=document.querySelector('.play');play.innerHTML='';
  let e='';try{const code=${JSON.stringify(code)};BUILD[code.split(':')[0]](play,false)}catch(x){e=x.message}
  const btn=[...play.querySelectorAll('button')].map(b=>(b.dataset.l||b.dataset.w||b.dataset.s||b.dataset.n||b.dataset.k||b.dataset.v||b.textContent||'').trim()+(b.textContent.trim()?'«'+b.textContent.trim().slice(0,20)+'»':''));
  const log=JSON.stringify(window.__s7log);let ans='';
  try{if(/ph31|cvc32|ear32|cmp32|zpic31|hand32:cmp|hand32:tall|clock8/.test(${JSON.stringify(code)})&&S.__auto){S.__auto();ans=JSON.stringify(window.__R)}}catch(x){e+='A:'+x.message}
  res.push({btn,log,ans,e})}
 return JSON.stringify(res)})()`),[diff,ch,code,n]).catch(e=>'ERR '+e.message);
 out.push({diff,ch,code,r:r.startsWith('ERR')?r:JSON.parse(r)});
}
fs.writeFileSync(__dirname+'/sim2.json',JSON.stringify(out,null,0));const tot=out.reduce((a,x)=>a+(Array.isArray(x.r)?x.r.length:0),0),emp=out.reduce((a,x)=>a+(Array.isArray(x.r)?x.r.filter(r=>!r.btn.length).length:0),0);console.log(out.length,'題',tot,'沒有選項',emp,cons.slice(0,6));await b.close()})();
