// iPhone 直放（390×844）最後檢查：三個遊戲各一張＋火箭修理一張＋手機橫放雨林
const L=require('../../s7/lib.js');const VP=(process.env.VP||'390x844').split('x').map(Number);const P=process.env.P||'ip';
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:VP[0],height:VP[1]},save:L.save40('princess',{chDone:45,progs:Array(45).fill(10).concat([0,0,0,0,0,0,0,0,0,0])}),v2:{z8hi:1}});
await page.evaluate(()=>{window.KEEP29={_l:[],add(c,i,o){this._l.push([c,i]);return 'new'},has(){return false}}});
const go=async k=>{await page.evaluate(k=>__ev(`(()=>{document.body.classList.remove('lite');S.lite=false;document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('${k}')})()`),k);await page.waitForTimeout(1800)};
const shot=async n=>page.screenshot({path:`${P}_${n}.jpg`,type:'jpeg',quality:78});
const over=()=>page.evaluate(()=>{const W=innerWidth,H=innerHeight;return [...document.querySelectorAll('#screen button,#screen .vn29card,#screen .r29tool')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.right>W+1||r.bottom>H+1||r.left<-1)}).map(e=>e.className+':'+(e.textContent||'').trim().slice(0,8)).slice(0,6)});
await go('vine6');await shot('v0');console.log('vine menu over',await over());
await page.click('.vn29card[data-v="mid"]');await page.waitForTimeout(4500);await shot('v1');console.log('vine over',await over());
await go('photo8');await shot('p0');console.log('photo over',await over());
await go('rocket26');await shot('r0');console.log('rocket menu over',await over());
await page.click('.r29card[data-v="star"]');await page.waitForFunction(()=>document.getElementById('r29fix'),null,{timeout:30000}).catch(()=>console.log('nofix'));await page.waitForTimeout(1200);await shot('r1');console.log('fix over',await over());
console.log(errs.filter(e=>!/promo.json/.test(e)).slice(0,8));await b.close()})();
