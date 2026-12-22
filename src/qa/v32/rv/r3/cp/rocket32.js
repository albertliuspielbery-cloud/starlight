if(process.env.VP==='land'&&!process.env.R3IN){require('child_process').spawnSync('bash',['-c','cd .. && node story5.js'],{stdio:'inherit'})}
// 3.2 火箭「下車走一走」：飛到各星球（強制 __rk24force）、時間調到最後直接降落 → 下車撿 3 樣 → 抵達卡片；查收藏櫃、語音（A32 2026-12-22）
const L=require('./lib.js');const fs=require('fs');
const KEYS=[];for(const f of fs.readdirSync('../../../../../lines').filter(f=>/_keys\.tsv$/.test(f)))fs.readFileSync('../../../../../lines/'+f,'utf8').split('\n').forEach(l=>{const c=l.split('\t');if(c[1])KEYS.push(c[1])});
(async()=>{const b=await L.chromium.launch();const errs=[];const VPH=process.env.VP;const vp=VPH==='phone'?{width:390,height:844}:VPH==='land'?{width:844,height:390}:{width:1180,height:820};
const {page}=await L.open(b,{vp,ver:'app',hero:process.env.HERO||'princess',owned:['full'],errs,save:L.save40(process.env.HERO||'princess',{chDone:70,ch:69,progs:Array(70).fill(10),sound:true})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const sfx=VPH?'_'+VPH:'';const shot=n=>page.screenshot({path:`shots/rk32_${n}${sfx}.jpg`,type:'jpeg',quality:74});
const LITE=process.env.LITE==='1';
console.log('init',await ev(`JSON.stringify({rk:typeof window.__RK32,err:window.__rk32err||'',hook:!!(window.__RK24&&__RK24.arrive.__rk32),r29:typeof window.R29})`));
await ev(`S.lite=${LITE};document.body.classList.toggle('lite',${LITE});const _st=R29.step;R29.step=function(G){if(window.__rkfast&&G&&!G.done&&G.t<G.T-0.2)G.t=G.T-0.1;return _st.apply(this,arguments)}`);
const PLACES=(process.env.PLACES||'moon,mars,jupiter,saturn,neptune').split(',');
for(const k of PLACES){
 await ev(`hush();document.querySelectorAll('.overlay,.rk32').forEach(o=>o.remove());window.__rk24force='${k}';window.__rk32forceSur=${process.env.SUR?`'${process.env.SUR}'`:'null'};window.__rkfast=1;go('rocket26')`);await W(1400);
 await ev(`(()=>{const c=document.querySelector('.r29card[data-v="star"]')||document.querySelector('#r26go');if(c)c.click()})()`);
 let t=0;while(t<40&&!(await ev(`!!document.querySelector('.rk32')`))){await W(500);t++}
 if(!(await ev(`!!document.querySelector('.rk32')`))){console.log(k,'沒有下車畫面',await ev(`(document.querySelector('.r26end h2')||{}).textContent||S.screen`));continue}
 const t0=Date.now();await W(1600);await shot(k+'_a');
 const s0=await ev(`JSON.stringify(__rk32state())`);
 // 第一樣：點了以後截圖（走過去）；在月亮先點主角跳一下
 if(k==='moon'){await ev(`document.querySelector('.rk32hero').click()`);await W(700);await shot(k+'_hop');await W(1200)}
 await ev(`__rk32auto()`);await W(700);await shot(k+'_walk');
 let sv=0;for(let i=0;i<120;i++){await W(250);if(!sv&&await ev(`!!document.querySelector('.rk32sur>*')`)){sv=1;await W(1500);await shot(k+'_sur')}const s=JSON.parse(await ev(`JSON.stringify(window.__rk32state?__rk32state():{})`));if(s.ended)break;if(i%12===11)await ev(`__rk32auto()`)}
 let w=0;while(w<20&&(await ev(`!!document.querySelector('.rk32')`))){await W(400);w++}
 const dt=((Date.now()-t0)/1000).toFixed(1);await W(800);
 const after=await ev(`JSON.stringify({card:(document.querySelector('.r26end h2')||{}).textContent||'',fact:(document.querySelector('.p24fact')||{}).textContent||'',keep:KEEP29.list('space').filter(x=>/^rk32_/.test(x.id)).length})`);
 console.log(k,s0,'走了',dt,'秒 →',after);if(k==='moon'||k==='saturn')await shot(k+'_end')}
console.log('收藏櫃',await ev(`KEEP29.list('space').filter(x=>/^rk32_/.test(x.id)).map(x=>x.name).join('、')`),'次數',await ev(`JSON.stringify(V2.rk32)`));
const D=await L.voiceDump(page);
const res=await page.evaluate(([keys,said])=>__ev(`(()=>{const ex=new Set(${JSON.stringify(keys)});const o=VO.idx;VO.idx=new Proxy(o,{get(t,k){return t[k]||(typeof k==='string'&&ex.has(k)?[0]:undefined)}});const out=[];
 try{${JSON.stringify(said)}.forEach(s=>{if(s.ok)return;let t=s.t.replace(/\\(slow\\d\\)$/,'');let ok;
  if(/^EN:/.test(t))ok=false;else if(s.who==='prince'||s.who==='dragon')ok=voSents(t).every(x=>ex.has('pz|'+x.trim())||ex.has('dz|'+x.trim()));else{const u=voiceT(heroT(t));ok=ex.has('z|'+u)||ex.has('z|'+voCk(u))||voSents(u).every(x=>voResolve(x).every(g=>typeof g==='string'))}
  out.push((ok?'待錄 ':'沒有台詞 ')+s.t+' @'+s.w)})}finally{VO.idx=o}return out})()`),[KEYS,D.said]);
const miss=[...new Set(res.filter(x=>x.startsWith('沒有')))];const todo=[...new Set(res.filter(x=>x.startsWith('待錄')))];
console.log('said',D.said.length,'已有錄音',D.said.filter(s=>s.ok).length,'待錄（在台詞單裡）',todo.length,'沒有台詞',miss.length);miss.slice(0,20).forEach(x=>console.log(' ',x));
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
