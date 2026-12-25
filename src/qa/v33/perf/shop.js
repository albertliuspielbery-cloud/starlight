// 完整版介紹頁：各狀態截圖＋按得到嗎
const L=require('../shots33/lib');
(async()=>{const b=await L.chromium.launch();
 const SV=()=>L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75});
 const T=[['a_phone','iphone',[],0],['b_ipad','ipad',[],0],['c_own','iphone',['full'],0]];
 for(const [n,dev,owned] of T){const p=await L.open(b,{dev,owned,save:SV(),scale:1.5});await L.clean(p);await L.ev(p,"(()=>{window.__iapShopRaw()})()");await p.waitForTimeout(1500);
  await p.screenshot({path:`/tmp/s35/${n}.png`});
  console.log(n,await p.evaluate(()=>{const c=document.querySelector('.shop35');const r=c.getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom),innerHeight,[...c.querySelectorAll('button')].map(b=>{const q=b.getBoundingClientRect();const h=document.elementFromPoint(q.x+q.width/2,Math.min(innerHeight-2,q.y+q.height/2));return b.innerText.replace(/\s+/g,' ')+' '+Math.round(q.width)+'x'+Math.round(q.height)+(b.contains(h)?'':' 被擋住:'+(h&&(h.id||h.className)))}).join('｜')].join(' ')}));
  if(n!=='c_own'){await p.click('#s35more');await p.waitForTimeout(1800);await p.screenshot({path:`/tmp/s35/${n}_open.png`});}
  if(n==='a_phone'){await p.evaluate(()=>{const o=document.querySelector('.s35ov');o.scrollTop=1e5});await p.waitForTimeout(300);await p.screenshot({path:`/tmp/s35/${n}_end.png`});
   await p.setViewportSize({width:956,height:440});await p.waitForTimeout(600);await p.evaluate(()=>{document.querySelector('.s35ov').remove();__ev('window.__iapShopRaw()')});await p.waitForTimeout(1200);await p.screenshot({path:'/tmp/s35/d_land.png'});}
  console.log(p.errs.slice(0,4));await p.ctx.close()}
 // 連不上 App Store
 {const p=await L.open(b,{dev:'iphone',owned:[],save:SV(),scale:1.5});await L.clean(p);await p.evaluate(()=>{Capacitor.Plugins.NativePurchases.getProducts=async()=>{throw new Error('x')}});await L.ev(p,"(()=>{try{IAP.prices={}}catch(e){}window.__iapShopRaw()})()");await p.waitForTimeout(1500);await p.screenshot({path:'/tmp/s35/e_noprice.png'});await p.ctx.close()}
 // 家長專區
 {const p=await L.open(b,{dev:'iphone',owned:[],save:SV(),scale:1.5});await L.clean(p);await L.ev(p,"(()=>{hush();going=false;go('title')})()");await p.waitForTimeout(1500);await L.ev(p,'homeHub()');await p.waitForTimeout(1200);await p.screenshot({path:'/tmp/s35/f_hub.png'});await p.ctx.close()}
 await b.close()})()
