// 第 56～60 章每一關每一題：照關卡表出題、自動作答（寫字只看有沒有出來），記錄退回備用題型、錯誤
const L=require('../../s7/lib.js');const {chromium}=require('playwright');
const CHS=(process.env.CHS||'56,57,58,59,60').split(',').map(Number);
(async()=>{const b=await chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:60,ch:55,progs:Array(60).fill(10)})});
const fb=[];page.on('console',m=>{const t=m.text();if(/題型還沒有|types10|n30a|write10|learn9|s10fb/.test(t))fb.push(t.slice(0,160))});
const ev=s=>page.evaluate(s=>__ev(s),s);let bad=0,n=0;
for(const c of CHS){for(let lv=0;lv<10;lv++){
 await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(${c-1});S.lock=false;startLevel(${lv})`);await page.waitForTimeout(700);
 await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await page.waitForTimeout(500);
 const qs=await ev(`JSON.stringify(S.qs)`);const Q=JSON.parse(qs);
 for(let k=0;k<Q.length;k++){const r=await ev(`(async()=>{try{S.lock=false;S.q=${k};hush();renderQ();await wait(900);const cur=String(S.qs[S.q]);const pl=document.querySelector('.stage .play')||document.querySelector('.play');const h=pl?pl.innerHTML.length:0;
   if(/^(write|R):/.test(cur))return cur+' ok-render h='+h+' wr='+(!!(window.__WR&&__WR.state&&__WR.state()));
   if(typeof S.__auto==='function'){S.__auto()}else{const i=+S.ans;const bs=document.querySelectorAll('.qcard');if(bs[i])bs[i].click()}
   for(let j=0;j<70&&!S.lock;j++)await wait(120);const ok=S.lock;for(let j=0;j<60&&S.q===${k};j++)await wait(100);return cur+(ok?' OK':' NOLOCK')+' h='+h}catch(e){return 'ERR '+e.message}})()`);
  n++;if(!/OK|ok-render/.test(r)){bad++;console.log(c,lv+1,r)}}
}console.log('chapter',c,'done')}
console.log('total',n,'bad',bad);console.log('FB',[...new Set(fb)].slice(0,12));console.log('ERRS',errs.filter(e=>!/promo.json/.test(e)).slice(0,8));await b.close()})();
