// R1：哪一個比較長：量畫面上兩條的實際長度，跟程式的答案比
const L=require('../../../s7/lib.js');
(async()=>{try{await require('./quest_run.js')()}catch(e){console.log('quest 失敗',e.message)}
const b=await L.chromium.launch();for(const [nm,vp] of [['iPad',{width:1180,height:820}],['iPhone',{width:390,height:844}],['SE',{width:375,height:667}]]){const errs=[];
const {page,ctx}=await L.open(b,{vp,ver:'app',hero:'princess',owned:['full'],errs,save:L.save40('princess',{chDone:69,ch:66,progs:Array(69).fill(10).concat([0]),diff:'mid',sound:false,liteUser:true})});
const ev=s=>page.evaluate(s=>__ev(s),s);
await ev(`hush();clearEnd&&clearEnd();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(66);S.level=1;S.prog=1;S.q=0;S.qs=['hand32:cmp','quiz:骨頭肌肉'];go('stage')`);await page.waitForTimeout(1500);
await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await page.waitForTimeout(2200);
await ev(`right=function(el){window.__w=el&&el.dataset?+el.dataset.i:-1}`);
for(const diff of (nm==='iPad'?['mid','hard']:['mid'])){
const r=JSON.parse(await ev(`(()=>{S.diff='${diff}';const o=[];for(let i=0;i<45;i++){S.lock=false;window.__w=-9;const play=document.querySelector('.play');BUILD['hand32'](play,false);const rows=[...play.querySelectorAll('.s12crow')];const bars=rows.map(x=>x.querySelector('.s12stick i').getBoundingClientRect());const nms=rows.map(x=>x.getAttribute('aria-label'));S.__auto();o.push({n:nms.join('/'),w:bars.map(b=>Math.round(b.width)),l:bars.map(b=>Math.round(b.left)),win:window.__w})}return JSON.stringify(o)})()`));
const by={};r.forEach(x=>{const k=x.n;by[k]=by[k]||{n:0,wrong:0,mis:0,ex:null};by[k].n++;const long=x.w[0]>x.w[1]?0:1;if(long!==x.win||x.w[0]===x.w[1]){by[k].wrong++;by[k].ex=by[k].ex||x}if(Math.abs(x.l[0]-x.l[1])>2)by[k].mis++});
console.log(nm,diff,JSON.stringify(by));}
if(nm==='iPad'){await ev(`right=function(el,parts){window.__R.push({el:el&&(el.outerHTML||'').replace(/<svg[\\s\\S]*?<\\/svg>/g,'').slice(0,160),parts:JSON.stringify(parts)})}`);
 const fs=require('fs');const out=[];const C={66:['ph31:c|k','cvc32:cap-map','cvc32:cat-sat','zpic31:眼睛|耳朵|鼻子|嘴巴'],67:['ph31:h','ph31:b','cvc32:cat-hat','cvc32:hot-pot','cvc32:big-pig','zpic31:骨頭|膝蓋|手|腳','order31:fall67'],68:['cmp32:auto','ph31:snd:e','ph31:r','cvc32:hen-pen','zpic31:吃飯|喝水|炒菜|牙齒'],69:['sub32:auto','ph31:f','ph31:l','cvc32:fan-pan','cvc32:log-dog','cvc32:lid-kid','zpic31:牙齒|牙刷|眼睛|鼻子','order31:tooth69'],70:['cvc32:pot-pet','ph31:auto','cvc32:bat-bag','cvc32:auto','zpic31:晚安|睡覺|長高|牙刷','order31:sleep70','hand32:tall']};
 for(const diff of ['mid','hard'])for(const ch of Object.keys(C))for(const code of C[ch]){const n=/auto|c\|k/.test(code)?14:6;
  const r=await ev(`(()=>{const res=[];S.ch=${ch}-1;S.q=0;S.diff='${diff}';S.qs=[${JSON.stringify(code)},'quiz:五種感覺'];for(let i=0;i<${n};i++){S.lock=false;window.__R=[];window.__s7log=[];const play=document.querySelector('.play');play.innerHTML='';let e='';try{BUILD[${JSON.stringify(code)}.split(':')[0]](play,false)}catch(x){e=x.message}
   const btn=[...play.querySelectorAll('button')].map(b=>(b.dataset.l||b.dataset.w||b.dataset.s||b.dataset.n||b.dataset.k||b.getAttribute('aria-label')||'').trim());const pr=(document.querySelector('.prompt')||{}).textContent||'';const log=JSON.stringify(window.__s7log);if(!/order|sub32/.test(${JSON.stringify(code)}))try{S.__auto()}catch(x){e+=x.message}
   res.push({btn,pr,log,ans:JSON.stringify(window.__R),e})}return JSON.stringify(res)})()`);out.push({diff,ch,code,r:JSON.parse(r)});fs.writeFileSync(__dirname+'/sim3.json',JSON.stringify(out))}
 console.log('sim3',out.length)}
{const r=await ev(`(()=>{S.diff='mid';S.lock=false;window.__w=-9;S.__hcmp=null;const o=Math.random;const q=[0.4,15.5/48,3.5/48];Math.random=()=>q.length?q.shift():o();const play=document.querySelector('.play');right=function(el){window.__w=el&&el.dataset?+el.dataset.i:-1};BUILD['hand32'](play,false);Math.random=o;const b=[...play.querySelectorAll('.s12crow')].map(x=>[x.getAttribute('aria-label'),Math.round(x.querySelector('.s12stick i').getBoundingClientRect().left),Math.round(x.querySelector('.s12stick i').getBoundingClientRect().width)]);return JSON.stringify(b)})()`);
 await page.screenshot({path:__dirname+`/cmp_${nm}.jpg`,type:'jpeg',quality:75});await ev(`S.__auto()`);console.log(nm,'跳繩60／緞帶48：[名,左,寬]',r,'程式的答案是第',await ev(`window.__w`))}
await ctx.close()}await b.close()})();
