// T30 修正驗證（iPad）：時鐘題下午、翹翹板大象斑馬、長頸鹿量身高、證書落款、大結局按鈕
const T=require('./t30lib.js');const hero=process.env.HERO||'princess';
(async()=>{const b=await T.L.chromium.launch();
const {page,ev,W,shot,kill,audit,errs}=await T.open(b,{hero,vp:process.env.VP||'ipad',save:T.L.save40(hero,{chDone:60,ch:59,progs:Array(60).fill(10)})});
const log=(...a)=>console.log(...a);
await page.evaluate(()=>__ev(`(()=>{window.__SAID=[];const _s=say;say=function(p,o){try{window.__SAID.push((Array.isArray(p)?p:[p]).map(x=>x==null?'':typeof x==='string'?x:x.pause?'|':x.zh||x.en||'').join(''))}catch(e){}return _s.apply(this,arguments)}})()`));
const lvq=async(c,lv,type,n)=>{await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(${c-1});S.lock=false;startLevel(${lv})`);await W(1400);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(400);
 const k=await ev(`S.qs.findIndex(q=>q.startsWith('${type}'))`);await ev(`window.__SAID.splice(0);hush();S.lock=false;S.q=${k};renderQ()`);await W(2200);
 const r=await ev(`JSON.stringify({q:S.qs[S.q],txt:((document.querySelector('.stage .qbar,.stage .qtext,.stage .q')||{}).innerText||'').slice(0,40),said:window.__SAID.slice(0,3)})`);log(c+'-'+(lv+1),r,(await audit()).join(';'));await shot(n)};
await lvq(57,2,'clock9','pv_clock57');await lvq(60,8,'clock9','pv_clock60');
log('clock57 label:',await ev(`((document.querySelector('.stage .play')||{}).innerText||'').replace(/\\s+/g,' ').slice(0,80)`));
for(let i=0;i<3;i++){await lvq(59,5,'same30','pv_seesaw'+i);log('  seesaw html has zebra:',await ev(`(()=>{const p=document.querySelector('.stage .play');const s=[...p.querySelectorAll('.s10seat')].map(x=>x.innerHTML.length);return s.join(',')})()`))}
await lvq(59,2,'tall9','pv_giraffe');log('giraffe:',await ev(`(()=>{const b=document.querySelector('.s9bmt');if(!b)return 'none';const r=b.getBoundingClientRect();const g=b.querySelector('svg');const gr=g&&g.getBBox?g.getBBox():null;return b.className+' box['+[r.width,r.height].map(Math.round)+'] bbox='+(gr?[gr.x,gr.y,gr.width,gr.height].map(Math.round):'-')})()`));
await ev(`(()=>{S.__auto&&S.__auto()})()`);await W(2500);await shot('pv_giraffe_done');
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('world')`);await W(1200);await kill();await ev(`zy60Show()`);await W(2200);
log('cert foot:',await ev(`(()=>{const s=document.querySelector('.s10zc .certsig'),d=document.querySelector('.s10zc .certdt');return s?(s.textContent+' '+getComputedStyle(s).color+' / '+d.textContent+' '+getComputedStyle(d).color):'none'})()`));await shot('pv_zy60');await kill();
log('ERRS',JSON.stringify(T.clean(errs).slice(0,8)));await b.close()})();
