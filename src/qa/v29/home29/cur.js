const L=require('../../s7/lib.js');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const vp=process.argv[2]==='ph'?{width:390,height:844}:{width:1180,height:820};
const {page,errs}=await L.open(b,{ver:'app',owned:['full'],vp,save:L.save40('princess',{chDone:55,progs:Array(55).fill(10),ch:54})});
await page.evaluate(()=>{__ev('S.lite=false');document.body.classList.remove('lite')});const list=(process.argv[3]||'room,bath24,pethouse,farm,piggy5,craft23').split(',');
for(const s of list){await page.evaluate(s=>__ev(`S.from='park';go('${s}')`),s);await page.waitForTimeout(2500);await page.evaluate(()=>document.querySelectorAll('.overlay button').forEach(b=>/好棒/.test(b.textContent)&&b.click()));await page.waitForTimeout(400);
 await page.screenshot({path:`${process.argv[4]||'cur'}_${process.argv[2]||'pad'}_${s}.jpg`,type:'jpeg',quality:60});}
console.log(errs.filter(e=>!/promo/.test(e)).slice(0,5));await b.close()})();
