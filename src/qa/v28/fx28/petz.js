// 寵物配件跟著走路：每隻寵物戴頭上配件，PET28.walk 走路中連拍 3 張
const L=require('../../s7/lib.js');
const SETS=[['kitty','pcrown'],['puppy','phat'],['unicorn','pbow'],['fox','pcrown'],['teddy','pacc34'],['pupshiba','pstar']];
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs});
await page.evaluate(S=>__ev(`(()=>{document.body.classList.remove('lite');S.lite=false;document.querySelectorAll('.overlay').forEach(o=>o.remove());const box=document.createElement('div');box.id='pz';box.style.cssText='position:fixed;left:0;top:0;width:1180px;height:260px;z-index:9999;background:linear-gradient(#DCEBFF,#FFF0F8);display:flex;justify-content:space-around;align-items:flex-end';
 box.innerHTML=${JSON.stringify(S)}.map(([k,a])=>'<div style="width:190px;height:200px">'+petSVG(k,a,'style="width:190px;height:174px;overflow:visible"')+'<div style="text-align:center;font:15px sans-serif;color:#4A3A8A">'+k+'＋'+a+'</div></div>').join('');document.body.appendChild(box);
 box.querySelectorAll('svg').forEach(sv=>{try{PET28.walk(sv,true)}catch(e){}})})()`),SETS);
await page.waitForTimeout(700);
for(let i=0;i<3;i++){await page.waitForTimeout(140);await page.screenshot({path:`pet_${i}.jpg`,type:'jpeg',quality:86,clip:{x:0,y:0,width:1180,height:260}})}
// 轉身
await page.evaluate(()=>{document.querySelectorAll('#pz svg').forEach(sv=>{try{PET28.face(sv,'L')}catch(e){}})});
for(let i=3;i<5;i++){await page.waitForTimeout(i===3?130:350);await page.screenshot({path:`pet_${i}.jpg`,type:'jpeg',quality:86,clip:{x:0,y:0,width:1180,height:260}})}
console.log(errs.filter(e=>!/promo/.test(e)).slice(0,5));await b.close()})();
