// 答案卡抽 3 章：每關每題看答案卡，有沒有還是手機 emoji（span.emoji）、有沒有用到 2.6 新畫的圖示
const {L,ok,res,mk}=require('./h.js');
const CHS=(process.env.CHS||'13,27,45').split(',').map(Number);
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500})});
 const {ev,w}=mk(page);
 const K=await ev(`JSON.stringify((window.__g26icons&&(__g26icons.keys||__g26icons.added))||[])`).then(JSON.parse);console.log('2.6 圖示數',K.length);
 await ev(`(()=>{window.__AL=new Set();const _a=art;art=function(e){try{window.__AL.add(e)}catch(_){}return _a.apply(this,arguments)}})()`);
 await ev(`(()=>{try{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0}catch(e){}})()`);
 let shot=0;
 for(const ch of CHS){const raw=new Set(),used=new Set();let nq=0;
  for(const lv of [0,2,4,6,8]){
   await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
   await ev(`(()=>{going=false;S.pmode=null;setCh(${ch-1});go('map','quiet')})()`);await w(700);
   await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
   await ev(`(()=>{going=false;startLevel(${lv})})()`);await w(1500);
   for(let q=0;q<12;q++){const st=await ev(`({scr:S.screen,q:S.q})`).catch(()=>null);if(!st||st.scr!=='stage')break;
    await page.evaluate(()=>{const o=document.querySelector('.stage .overlay');const b=o&&o.querySelector('button');if(b)b.click()});await w(300);
    const s=await page.evaluate(K=>{const st=document.querySelector('.stage');if(!st)return null;const em=[...st.querySelectorAll('span.emoji')].filter(e=>e.offsetParent).map(e=>e.textContent);
     const u=K.filter(k=>st.innerHTML.indexOf('data-e="'+k+'"')>=0);return {em,html:st.innerHTML.length}},K);
    if(s){nq++;s.em.forEach(e=>raw.add(e))}
    // 有 2.6 新圖示的卡：拿答案卡裡用到的 ICONART
    const hit=await ev(`(()=>{const K=${JSON.stringify(K)};const r=K.filter(k=>__AL.has(k));__AL.clear();return r})()`).catch(()=>[]);
    hit.forEach(h=>used.add(h));
    if(hit.length&&shot<1){shot++;await page.screenshot({path:__dirname+`/icons_ch${ch}.jpg`,type:'jpeg',quality:70})}
    const a=await ev(`(()=>{try{return window.__s6.autoAnswer()}catch(e){return 'err'}})()`);await w(900);
    await page.evaluate(()=>document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))).catch(()=>{});await w(300)}
  }
  console.log(`第${ch}章 看了 ${nq} 題；還是 emoji：${[...raw].join(' ')||'無'}；用到 2.6 圖示：${[...used].join(' ')||'無'}`);
  ok(nq>0,`第${ch}章答案卡抽查 ${nq} 題，emoji 剩 ${raw.size} 種，用到 2.6 圖示 ${used.size} 種`)}
 const e=errs.filter(e=>!/promo\.json|ERR_TUNNEL|favicon/.test(e));ok(!e.length,'沒有錯誤 '+JSON.stringify(e.slice(0,6)));
 console.log('SUMMARY icons',res.filter(x=>x[0]).length+'/'+res.length);
 await b.close()})();
