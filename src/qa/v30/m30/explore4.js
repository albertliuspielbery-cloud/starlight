// M30：看幾個「我的家」畫面在 iPhone／iPad 的樣子。2026-12-08 星光工作室 Starlight Studio
const L=require('./lib');
(async()=>{const b=await L.chromium.launch();
for(const dev of ['iphone','ipad']){const p=await L.open(b,{dev,scale:1,v2:{gateTour:1,parkTour:1,festAutoOff:true,parkSeen:{puzzle9:3,bath24:3}},save:L.save55('princess',{liteUser:true,lite:false})});
 for(const sc of ['pethouse','home29']){await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('${sc}')})()`);await p.waitForTimeout(2500);
  for(let i=0;i<3;i++){await p.evaluate(()=>{const o=document.querySelector('.overlay button');o&&o.click()});await p.waitForTimeout(500)}await p.waitForTimeout(1500);await L.ev(p,'hush()');
  await p.screenshot({path:`${__dirname}/raw/x-${dev}-${sc}.jpg`,type:'jpeg',quality:60})}
 await p.ctx.close()}
await b.close()})();
