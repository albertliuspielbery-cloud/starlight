// 實際移動測試：17 隻各放一個容器、用 PET28.follow 往右再往左移，看走路／轉向 class；配件版也要能包
const L=require('../../s7/lib.js');
const K=['piggy','fawn','dino','dragon','bluebird','teddy','frogprince','pigeon','pupshiba','leopardcat','cloudy','stardrake','squirrel31','sloth36','redpanda44','spotdog46','camel9'];
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
await page.evaluate(()=>{document.body.classList.remove('lite');try{window.__ev('S.lite=false')}catch(e){}});
const acc=await page.evaluate(K=>window.__ev(`(()=>{const K=${JSON.stringify(K)};return K.map(k=>{const s=petSVG(k,'pbow');const d=new DOMParser().parseFromString(s,'image/svg+xml');const bad=d.querySelector('parsererror');const ids=[...s.matchAll(/id="([^"]+)"/g)].map(m=>m[1]);const dup=ids.length-new Set(ids).size;return k+(bad?' PARSE-ERR':'')+(dup?' dupid'+dup:'')+' miss'+PET28.check(k).miss.length}).join(' ')})()`),K);
console.log('acc:',acc);
await page.evaluate(K=>{const w=document.createElement('div');w.id='lv';w.style.cssText='position:fixed;left:0;top:0;width:1180px;height:820px;z-index:99999;background:#fff';document.body.appendChild(w);
 K.slice(0,8).forEach((k,i)=>{const c=document.createElement('div');c.className='pc';c.style.cssText=`position:absolute;left:100px;top:${i*100}px;width:90px;height:90px`;c.innerHTML=window.__ev(`petSVG(${JSON.stringify(k)},'')`);w.appendChild(c);window.__ev('PET28').follow(c)})},K);
const snap=()=>page.evaluate(()=>[...document.querySelectorAll('#lv svg')].map(s=>s.dataset.p8k+':'+['p8w','p8dL','p8flip','g7on'].filter(c=>s.classList.contains(c)).join('+')).join(' '));
for(let t=0;t<20;t++){await page.evaluate(t=>document.querySelectorAll('#lv .pc').forEach(c=>c.style.left=(100+t*20)+'px'),t);await page.waitForTimeout(50)}
console.log('往右走:',await snap());
await page.screenshot({path:'live_r.jpg',type:'jpeg',quality:80});
for(let t=20;t>0;t--){await page.evaluate(t=>document.querySelectorAll('#lv .pc').forEach(c=>c.style.left=(100+t*20)+'px'),t);await page.waitForTimeout(50)}
console.log('往左走:',await snap());
await page.screenshot({path:'live_l.jpg',type:'jpeg',quality:80});
await page.waitForTimeout(1200);console.log('停下:',await snap());
console.log(errs.filter(e=>!/promo|ERR_TUNNEL/.test(e)).join('\n')||'no errors');await b.close()})();
