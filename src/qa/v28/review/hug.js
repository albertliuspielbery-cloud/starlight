const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:56,ch:54,progs:Array(55).fill(10),tutWard:1,look:{dress:'royal',pet:'puppy'}})});
const E=s=>page.evaluate(s=>__ev(s),s);const w=ms=>page.waitForTimeout(ms);
await E(`(document.querySelectorAll('.overlay').forEach(o=>o.remove()),going=false,go('room'),S.lite=false,document.body.classList.remove('lite'),1)`);await w(1500);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await w(1500);
await page.locator('.rpet').click();
for(let i=0;i<5;i++){await w(i?700:600);console.log(i,await page.evaluate(()=>{const p=document.querySelector('.rpet');const r=p.getBoundingClientRect();return p.className+' '+p.style.cssText+' '+Math.round(r.x)+','+Math.round(r.y)+' '+Math.round(r.width)+' ov:'+[...document.querySelectorAll('.overlay')].map(o=>o.className).join(',')}));await page.screenshot({path:__dirname+'/hug_seq'+i+'.jpg',type:'jpeg',quality:60})}
await b.close()})();
