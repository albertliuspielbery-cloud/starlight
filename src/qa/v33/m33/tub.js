const L=require('../../s7/lib.js');(async()=>{const b=await L.chromium.launch();const errs=[];
for(const [n,vp] of [['ip',{width:1180,height:820}],['ph',{width:402,height:874}]]){const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,vp,save:L.save40('princess',{chDone:75,ch:74,progs:Array(75).fill(10),wallet:300,liteUser:true,owned:['capy33','onsen33']}),v2:{gateTour:1,big31:30,shop13:{onsen33:1}}});
const ev=x=>page.evaluate(x=>{try{return __ev(x)}catch(e){return 'ERR '+e.message}},x);await page.waitForTimeout(900);
console.log(await ev("typeof has33"), await ev("(()=>{try{SHOP13&&Object.keys(SHOP13)}catch(e){return e.message};return JSON.stringify(Object.keys(window.SHOP13))})()"));
await ev("(()=>{try{SHOP13.give?SHOP13.give('onsen33'):0}catch(e){}})()");
await ev("(()=>{going=false;S.from='park';show('pethouse')})()");await page.waitForTimeout(1500);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await page.waitForTimeout(800);
console.log(n,await page.evaluate(()=>!!document.querySelector('.p33tub')));await page.screenshot({path:__dirname+'/tub_'+n+'.jpg',type:'jpeg',quality:75});await ctx.close()}
console.log(errs.slice(0,3));await b.close()})()
