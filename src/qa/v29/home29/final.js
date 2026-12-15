// HOME29 最後檢查：一次開一個瀏覽器，跑幾種尺寸
const L=require('../../s7/lib.js');const {chromium}=require('playwright');
const VPS={pad:{width:1180,height:820},ph:{width:390,height:844},land:{width:844,height:390},se:{width:375,height:667}};
const which=(process.argv[2]||'ph,land,se,pad').split(',');
(async()=>{const b=await chromium.launch();const out=[];
for(const sz of which){const vp=VPS[sz];
 const {page,errs,ctx}=await L.open(b,{ver:'app',owned:['full'],vp,save:L.save40('princess',{chDone:55,progs:Array(55).fill(10),ch:54,owned:['puppy','kitty','fox','unicorn']}),v2:{starName:'小星'}});
 await page.evaluate(()=>{__ev("S.lite=false");document.body.classList.remove('lite')});
 const dis=()=>page.evaluate(()=>document.querySelectorAll('.overlay button').forEach(b=>/好棒|之後再說/.test(b.textContent)&&b.click()));
 const sh=n=>page.screenshot({path:`f_${sz}_${n}.jpg`,type:'jpeg',quality:65});
 // 首頁家長專區字
 await dis();await page.waitForTimeout(400);await dis();
 const pz=await page.evaluate(()=>{const e=document.querySelector('.pzone');return e?getComputedStyle(e).fontSize:'none'});
 // 我的家
 await page.evaluate(()=>__ev("go('home29')"));await page.waitForTimeout(1600);
 const chk=await page.evaluate(()=>{const W=innerWidth,H=innerHeight;const bad=[];document.querySelectorAll('#screen .h29go,#screen .h29hit').forEach(e=>{const r=e.getBoundingClientRect();if(getComputedStyle(e).display==='none')return;if(r.width<44||r.height<44)bad.push('small '+(e.dataset.k||e.className)+' '+Math.round(r.width)+'x'+Math.round(r.height))});
  const ids=[...document.querySelectorAll('#screen [id]')].map(e=>e.id);const dup=ids.filter((x,i)=>ids.indexOf(x)!==i);
  const fs=[...document.querySelectorAll('#screen .h29hit .nm')].map(e=>parseFloat(getComputedStyle(e).fontSize));return {bad,dup:dup.length,minfs:Math.min(...fs)}});
 await sh('hall');
 await page.evaluate(()=>document.querySelector('.h29gor').click());await page.waitForTimeout(3600);await sh('yard');
 await page.evaluate(()=>document.querySelector('.h29hit[data-k="pethouse"]').click());await page.waitForFunction(()=>__ev('S.screen')==='pethouse',null,{timeout:9000}).catch(()=>{});
 await page.waitForTimeout(1500);await dis();await page.waitForTimeout(4500);await sh('pethouse');
 const lab=await page.evaluate(()=>{const b=document.querySelector('#screen .p88back');return b&&b.textContent});
 await page.evaluate(()=>document.querySelector('#screen .p88back').click());await page.waitForTimeout(1600);const back=await page.evaluate(()=>__ev('S.screen'));
 for(const s of ['bath24','piggy5','craft23','farm']){await page.evaluate(s=>__ev(`S.from='park';go('${s}')`),s);await page.waitForTimeout(1600);await dis();
  if(s==='bath24'&&sz==='ph'){await page.evaluate(()=>{const c=[...document.querySelectorAll('#screen button')].find(b=>/開始/.test(b.textContent));c&&c.click()});await page.waitForTimeout(1500)}
  await page.waitForTimeout(400);const ov=await page.evaluate(()=>{const W=innerWidth,H=innerHeight;let n=0;document.querySelectorAll('#screen button').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&getComputedStyle(e).visibility!=='hidden'&&(r.right>W+1||r.bottom>H+1||r.left<-1))n++});return n});
  out.push(sz+' '+s+' 超出畫面的按鈕='+ov);if(sz==='ph'||s==='bath24')await sh(s)}
 out.push(sz+' 家長專區字='+pz+' 我的家='+JSON.stringify(chk)+' 返回鍵='+lab+' 回到='+back+' 錯誤='+JSON.stringify(errs.filter(e=>!/promo/.test(e)).slice(0,3)));
 await ctx.close()}
console.log(out.join('\n'));await b.close()})();
