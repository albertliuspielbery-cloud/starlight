// 語音檢查（A32 2026-12-22）：第十二季題型、章末禮物、蓋章、季完結、房間 → say() 收到的每一句，沒錄音的要在 S12 台詞單（lines/*_keys.tsv）裡
const L=require('../../s7/lib.js');const fs=require('fs');
const KEYS=[];for(const f of fs.readdirSync('../../../lines').filter(f=>/_keys\.tsv$/.test(f)))fs.readFileSync('../../../lines/'+f,'utf8').split('\n').forEach(l=>{const c=l.split('\t');if(c[1])KEYS.push(c[1])});
const CODES=(process.env.CODES||'ear32:zh@66,ear32:en@69,body32:face@66,body32:joint@67,body32:slide@68,cvc32:cat-hat@67,cvc32:pot-pet@70,hand32:span@67,hand32:cmp@67,hand32:tall@70,sub32:13-5@66,sub32:20-3@69,cmp32:46|64@68,cmp32:57|53@68,quest32:68@68,zpic31:眼睛|耳朵|鼻子|嘴巴@66,ph31:snd:o@66,ph31:c|k@66,blend31:fan|fin@69,ok31:69@69,order31:tooth69@69,tally31:taste@66,ten31:8+5@68,clock8:9:00@70,quiz:換新牙@69').split(',');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,voice:true,save:L.save40('princess',{chDone:69,ch:65,progs:Array(69).fill(10).concat([0])})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
for(const cc of CODES){const [code,chs]=cc.split('@');const ch=+(chs||66);
 await ev(`hush();clearEnd&&clearEnd();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(${ch-1});S.level=1;S.prog=1;S.q=0;S.qs=[${JSON.stringify(code)},'quiz:五種感覺'];go('stage')`);await W(1200);
 await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(2600);
 await ev(`S.hint&&S.hint(1)`);await W(500);await ev(`S.hint&&S.hint(2)`);await W(500);
 await ev(`(()=>{const w=[...document.querySelectorAll('.play button')].find(x=>!x.classList.contains('s11spk'));})()`);
 await ev(`S.__auto&&S.__auto()`);for(let k=0;k<60;k++){await W(400);const s=await ev(`S.q+'|'+S.screen`);if(!s.startsWith('0|stage'))break}}
// 章末：第 68 章（禮物＋蓋章）
await ev(`hush();clearEnd();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(67);S.level=9;S.prog=9;S.q=0;S.qs=['quest32:68'];go('stage')`);await W(1200);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(400);await ev(`levelDone()`);
for(let k=0;k<6;k++){await W(2200);await ev(`(()=>{const b=document.querySelector('#s12nbok,#next,#cont');if(b)b.click()})()`)}
// 季完結＋獎狀＋筆記
await ev(`hush();clearEnd();document.querySelectorAll('.overlay').forEach(o=>o.remove());S.chDone=70;setCh(69);S.prog=10;go('chend')`);await W(1500);
for(let k=0;k<8;k++){const sc=await ev(`S.screen`);if(sc!=='story19')break;await ev(`hush();(()=>{const b=[...document.querySelectorAll('.st19 button')].pop();if(b)b.click()})()`);await W(900)}
await W(9000);await ev(`(()=>{const b=document.querySelector('#gcert');if(b&&!document.querySelector('.certov'))b.click()})()`);await W(3000);
await ev(`(()=>{const b=document.querySelector('#certok');if(b)b.click()})()`);await W(1500);await ev(`NB32.open()`);await W(1500);await ev(`document.querySelector('.s12nbcard .s12st').click()`);await W(800);
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());S.room=Object.assign(S.room||{},{body32:'body32both'});go('room','body32')`);await W(1500);
await ev(`(()=>{['.s12rm-ruler32','.s12rm-lamp32'].forEach(q=>{const l=document.querySelector(q);if(l)l.dispatchEvent(new MouseEvent('click',{bubbles:true}))})})()`);await W(1200);
const D=await L.voiceDump(page);
const res=await page.evaluate(([keys,said])=>__ev(`(()=>{const ex=new Set(${JSON.stringify(keys)});const o=VO.idx;VO.idx=new Proxy(o,{get(t,k){return t[k]||(typeof k==='string'&&ex.has(k)?[0]:undefined)}});const out=[];
 try{${JSON.stringify(said)}.forEach(s=>{if(s.ok)return;let t=s.t.replace(/\\(slow\\d\\)$/,'');let ok;
  if(/^EN:/.test(t))ok=false;else if(s.who==='prince'||s.who==='dragon')ok=voSents(t).every(x=>ex.has('pz|'+x.trim())||ex.has('dz|'+x.trim()));else{const u=voiceT(heroT(t));ok=ex.has('z|'+u)||ex.has('z|'+voCk(u))||voSents(u).every(x=>voResolve(x).every(g=>typeof g==='string'))}
  out.push((ok?'待錄 ':'沒有台詞 ')+s.t+' @'+s.w)})}finally{VO.idx=o}return out})()`),[KEYS,D.said]);
const miss=[...new Set(res.filter(x=>x.startsWith('沒有')))];const todo=[...new Set(res.filter(x=>x.startsWith('待錄')))];
console.log('said',D.said.length,'已有錄音',D.said.filter(s=>s.ok).length,'待錄（在台詞單裡）',todo.length,'沒有台詞',miss.length);
miss.slice(0,40).forEach(x=>console.log(' ',x));
console.log('tts（裝置語音，有錄音包後不會出現；待錄的句子現在才會走這裡）',D.tts.length);
if(process.env.DUMPTTS){const TX=new Set();for(const f of fs.readdirSync('../../../lines').filter(f=>/\.tsv$/.test(f)&&!/_keys/.test(f)))fs.readFileSync('../../../lines/'+f,'utf8').split('\n').forEach(l=>{const c=l.split('\t');if(c[1])TX.add(c[1].trim())});
 const KT=new Set(KEYS.map(k=>k.replace(/^[a-z0-9]+\|/,'')));const u=[...new Set(D.tts.map(x=>x.t+' @'+x.w.split('/')[0]))].filter(x=>{const t=x.split(' @')[0].trim();return !TX.has(t)&&!KT.has(t)});console.log('tts 不在台詞單原文裡的（多半是數字片段拼起來的，要看）',u.length);u.slice(0,60).forEach(x=>console.log('  ',x))}
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
