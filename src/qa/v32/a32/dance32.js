// 3.2 王子舞會「換你編舞」：答 3 題 → 編舞 → 跳 → 再跳一次／換一組／繼續舞會 → 答完 8 題；查舞步卡收集品、語音（A32 2026-12-22）
const L=require('../../s7/lib.js');const fs=require('fs');
const KEYS=[];for(const f of fs.readdirSync('../../../lines').filter(f=>/_keys\.tsv$/.test(f)))fs.readFileSync('../../../lines/'+f,'utf8').split('\n').forEach(l=>{const c=l.split('\t');if(c[1])KEYS.push(c[1])});
(async()=>{const b=await L.chromium.launch();const errs=[];const VPH=process.env.VP;const vp=VPH==='phone'?{width:390,height:844}:VPH==='land'?{width:844,height:390}:{width:1180,height:820};
const {page}=await L.open(b,{vp,ver:'app',hero:process.env.HERO||'princess',owned:['full'],errs,voice:true,save:L.save40(process.env.HERO||'princess',{chDone:70,ch:69,progs:Array(70).fill(10),sound:true})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const sfx=VPH?'_'+VPH:'';const shot=n=>page.screenshot({path:`shots/dn32_${n}${sfx}.jpg`,type:'jpeg',quality:74});
console.log('init',await ev(`JSON.stringify({dn:typeof window.__DN32,err:window.__dn32err||'',rig:!!(window.RIG&&RIG.ok),bow:!!(window.RIG&&RIG.MV&&RIG.MV.e_bow),n:V2.dn32n||0})`));
const ROUNDS=+(process.env.ROUNDS||1);
for(let R=0;R<ROUNDS;R++){
await ev(`S.lite=false;document.body.classList.remove('lite');hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('dance')`);await W(1200);await ev(`(()=>{const g=document.querySelector('#gc9go');if(g)g.click()})()`);await W(1500);
if(process.env.EV)await ev(`window.__dn32ev='${process.env.EV.split(',')[R%process.env.EV.split(',').length]}'`);let q=0,seen=false;const t0=Date.now();
while(Date.now()-t0<150000){
 const st=JSON.parse(await ev(`JSON.stringify({dn:!!document.querySelector('.dn32'),bub:document.querySelectorAll('.dbub:not(.win)').length,t:window.__dq,end:!!document.querySelector('#dagain'),deck:document.querySelectorAll('.dn32c').length,cont:!!document.querySelector('.dn32cont'),go:!!document.querySelector('.dn32go')})`));
 if(st.end)break;
 if(st.dn){
  if(!seen){seen=true;console.log('R'+R,'編舞出現在第',q,'題後；卡片',st.deck);await W(900);if(R===0)await shot('pick');
   // 點 3 張、拿掉第 2 張、再點、按跳舞
   await ev(`(()=>{const c=[...document.querySelectorAll('.dn32c')];c[0].click();c[1].click();c[2].click()})()`);await W(400);
   console.log(' 排好',await ev(`[...document.querySelectorAll('.dn32s.on')].length`));
   await ev(`document.querySelector('.dn32s.on[data-i="1"]').click()`);await W(200);await ev(`document.querySelectorAll('.dn32c')[3].click()`);await W(300);
   if(R===0)await shot('slots');
   await ev(`document.querySelector('.dn32go').click()`);await W(1500);if(R===0)await shot('dance');
   for(let i=0;i<30&&!(await ev(`!!document.querySelector('.dn32cont')`));i++)await W(500);
   await W(1300);await shot(R===0?'done':'done'+R);console.log(' 小驚喜',await ev(`V2.dn32ev`),'跳完：',await ev(`(document.querySelector('.dn32got small')||{}).textContent||'(沒有新卡)'`));
   await ev(`document.querySelector('.dn32again').click()`);for(let i=0;i<30&&!(await ev(`!!document.querySelector('.dn32cont')`));i++)await W(500);console.log(' 結束禮物提早出現？',await ev(`document.querySelectorAll('.dn32 .gc9got,.gc9got').length`));console.log(' 再跳一次 ok，小驚喜',await ev(`V2.dn32ev`));
   await ev(`document.querySelector('.dn32new').click()`);await W(500);console.log(' 換一組：卡片',await ev(`[...document.querySelectorAll('.dn32c small')].map(x=>x.textContent).join(' ')`));
   await ev(`__dn32auto()`);await W(300);for(let i=0;i<30&&!(await ev(`!!document.querySelector('.dn32cont')`));i++)await W(500);
   await ev(`document.querySelector('.dn32cont').click()`);await W(500);continue}
  await W(500);continue}
 if(st.bub&&st.t){await W(300);const ok=await ev(`(()=>{const b=document.querySelector('.dbub[data-v="'+window.__dq+'"]:not(.win)');if(b){b.click();return 1}return 0})()`);if(ok)q++;await W(800);continue}
 await W(400)}
await W(1500);console.log(' 結束卡禮物',await ev(`(document.querySelector('.gc9got b')||{}).textContent||'(沒有)'`));console.log('R'+R,'答了',q,'題；結束畫面',await ev(`!!document.querySelector('#dagain')`),'舞步卡',await ev(`KEEP29.list('dance').filter(x=>/^mv32_/.test(x.id)).map(x=>x.name).join('、')`),'dn32n',await ev(`V2.dn32n`));
if(R===0)await shot('end');}
const D=await L.voiceDump(page);
const res=await page.evaluate(([keys,said])=>__ev(`(()=>{const ex=new Set(${JSON.stringify(keys)});const o=VO.idx;VO.idx=new Proxy(o,{get(t,k){return t[k]||(typeof k==='string'&&ex.has(k)?[0]:undefined)}});const out=[];
 try{${JSON.stringify(said)}.forEach(s=>{if(s.ok)return;let t=s.t.replace(/\\(slow\\d\\)$/,'');let ok;
  if(/^EN:/.test(t))ok=false;else if(s.who==='prince'||s.who==='dragon')ok=voSents(t).every(x=>ex.has('pz|'+x.trim())||ex.has('dz|'+x.trim()));else{const u=voiceT(heroT(t));ok=ex.has('z|'+u)||ex.has('z|'+voCk(u))||voSents(u).every(x=>voResolve(x).every(g=>typeof g==='string'))}
  out.push((ok?'待錄 ':'沒有台詞 ')+s.t+' @'+s.w)})}finally{VO.idx=o}return out})()`),[KEYS,D.said]);
const miss=[...new Set(res.filter(x=>x.startsWith('沒有')))];const todo=[...new Set(res.filter(x=>x.startsWith('待錄')))];
console.log('said',D.said.length,'已有錄音',D.said.filter(s=>s.ok).length,'待錄（在台詞單裡）',todo.length,'沒有台詞',miss.length);miss.slice(0,20).forEach(x=>console.log(' ',x));
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
