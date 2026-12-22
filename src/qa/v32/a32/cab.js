// 收藏櫃「牙醫貼紙」、寶石袋「第十二季」（A32 2026-12-22）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
await ev(`KEEP29.add('dent32','ds_tooth',{name:'笑笑牙齒貼紙',svg:__DT32ST.svg(0)});KEEP29.add('dent32','ds_star',{name:'亮晶晶貼紙',svg:__DT32ST.svg(5)});V2.big31=Object.assign(V2.big31||{},{n:4});save2();go('home29')`);await W(2000);
const r=await ev(`(()=>{const c=document.querySelector('.h29hit[data-k="cab"]');if(c){c.dispatchEvent(new MouseEvent('click',{bubbles:true}));return 'clicked'}return [...document.querySelectorAll('[data-k]')].map(x=>x.dataset.k).join(',')})()`);console.log('cab',r);await W(4500);
console.log('tabs',await ev(`[...document.querySelectorAll('.h29tab')].map(t=>t.dataset.g+':'+t.textContent.replace(/\\s+/g,'')).join(' ')`));
await ev(`(()=>{const t=document.querySelector('.h29tab[data-g="dent32"]');if(t)t.click()})()`);await W(800);await page.screenshot({path:'shots/c_cab.jpg',type:'jpeg',quality:74});
await ev(`hush();go('park')`);await W(1500);await page.screenshot({path:'shots/c_park.jpg',type:'jpeg',quality:74});
await ev(`SHOP12.sync();BIG31.openBag()`);await W(1500);await ev(`(()=>{const b=[...document.querySelectorAll('.g31bag button')].find(x=>/用大寶石換/.test(x.textContent));if(b)b.click()})()`);await W(1200);await page.screenshot({path:'shots/c_bag.jpg',type:'jpeg',quality:74});
console.log('bag',await ev(`(document.querySelector('.overlay:last-child')||{}).textContent.replace(/\\s+/g,' ').slice(0,200)`));
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
