// 換裝間實拍：換上一件 → 連拍 3 張（0.25 秒、0.6 秒、2.5 秒）
const L=require('../../s7/lib.js');
const H=process.env.H||'princess';const VP=(process.env.VP||'1180x820').split('x').map(Number);
const ITEMS=JSON.parse(process.env.IT);
(async()=>{const b=await L.chromium.launch();const errs=[];
const own=ITEMS.map(x=>x[1]);const {page}=await L.open(b,{ver:'app',hero:H,owned:['full'],errs,vp:{width:VP[0],height:VP[1]},save:L.save40(H,{tutWard:1,owned:own,look:{dress:H==='prince'?'b_royal':'royal',pet:'unicorn'}})});
await page.evaluate(()=>__ev(`(()=>{document.body.classList.remove('lite');try{S.lite=false}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());go('wardrobe')})()`));
await page.waitForTimeout(1500);await L.closeOverlays(page);
let n=0;for(const [k,id] of ITEMS){
 const ok=await page.evaluate(([k,id])=>{document.body.classList.remove('lite');let t=document.querySelector(`.tab[data-t="${k}"],.tab[data-s="${k}"]`);if(t)t.click();return !!t},[k,id]);await page.waitForTimeout(500);
 const ok2=await page.evaluate(([k,id])=>{const o=document.querySelector(`.opt[data-v="${id}"],.opt[data-id="${id}"]`);if(o){o.scrollIntoView();o.click()}return !!o},[k,id]);console.log(k,id,ok,ok2);
 for(const t of [250,350,1900]){await page.waitForTimeout(t);const pv=await page.$('#pv');const bx=pv&&await pv.boundingBox();
  await page.screenshot({path:`w_${H}_${n}_${id}.jpg`,type:'jpeg',quality:85,clip:bx?{x:Math.max(0,bx.x-10),y:Math.max(0,bx.y-10),width:Math.min(VP[0],bx.width+20),height:Math.min(VP[1],bx.height+20)}:undefined});n++}}
console.log(await page.evaluate(()=>__ev(`[document.querySelectorAll('#pv svg.fx8on').length,document.querySelectorAll('#pv svg.fx8big').length,document.querySelectorAll('#pv .ofx').length,S.screen].join(',')`)));
console.log(errs.filter(e=>!/promo.json/.test(e)).slice(0,8));await b.close()})();
