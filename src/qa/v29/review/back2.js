// 塗色、英文動一動（關卡畫面）用共用返回鍵 .ub22 回得去
const L=require('./lib29');
(async()=>{const b=await L.chromium.launch();const {page:p}=await L.open(b,{});await L.nolite(p);
 for(const g of ['coloring','eact']){await L.clean(p);await L.ev(p,`(S.from='park',going=false,go('${g}'),1)`);await p.waitForTimeout(2000);await L.clean(p);
  if(g==='coloring')await p.evaluate(()=>{const c=document.querySelector('.ccard');c&&c.click()});
  else await p.evaluate(()=>{const c=[...document.querySelectorAll('#screen button')].find(x=>x.offsetParent&&/第 1 級|第1級/.test(x.textContent));c&&c.click()});
  await p.waitForTimeout(2500);await L.clean(p);const s1=await L.ev(p,'S.screen');
  const steps=[];for(let i=0;i<3;i++){const s=await L.ev(p,'S.screen');if(s==='park')break;
   const r=await p.evaluate(()=>{const bs=[...document.querySelectorAll('.ub22')].filter(e=>!e.hidden&&e.getClientRects().length);const x=bs[bs.length-1];if(x){x.click();return 'ub22'}const o=[...document.querySelectorAll('.overlay button')].find(x=>x.offsetParent);if(o){o.click();return 'ov:'+o.textContent.trim().slice(0,8)}return 'none'});
   await p.waitForTimeout(1600);steps.push(r+'→'+await L.ev(p,'S.screen'))}
  console.log(g,'in',s1,steps.join(' '),L.fe(p.errs).slice(0,3))}
 await L.ev(p,`(going=false,go('title'),1)`);await p.waitForTimeout(1500);console.log('首頁時段(不設測試時間)',await p.evaluate(()=>{const t=document.querySelector('.title');return t&&t.dataset.ph}),'H28.phase',await L.ev(p,'H28.phase()'));
 await L.ev(p,`(going=false,go('pethouse'),1)`);await p.waitForTimeout(2000);await L.clean(p);const q=[];
 for(let i=0;i<10;i++){q.push(await p.evaluate(()=>[...document.querySelectorAll('#screen .pbig,#screen .p19pal')].map(e=>Math.round(e.getBoundingClientRect().x)+(getComputedStyle(e).translate||'')).join('/')));await p.waitForTimeout(1200)}
 console.log('小屋寵物',q.join(' | '),'roam',await L.ev(p,'JSON.stringify(window.H29ROAM&&Object.keys(H29ROAM))'),'lite',await L.ev(p,'S.lite+" "+document.body.className'));
 await b.close()})();
