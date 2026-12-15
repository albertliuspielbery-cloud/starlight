const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:20,ch:19}),v2:{gateTour:1}});
const ev=s=>page.evaluate(x=>__ev(x),s);
console.log(await ev(`JSON.stringify(Array.from({length:20},(_,i)=>{const w=__v25.D(i+1).who;let f='';try{f=fullBody(w,{pose:'wave'})}catch(e){f='ERR'}return [i+1,w,f?f.length:0]}))`));
// 全部 20 位畫在一張
await ev(`(()=>{const h=Array.from({length:20},(_,i)=>{const gd=__v25.D(i+1);let f='';try{f=fullBody(gd.who,{pose:'wave'})}catch(e){}const s=f||animal(gd.who);return '<div style="display:inline-block;width:140px;text-align:center;color:#fff;font-size:16px"><div style="width:130px;height:130px;background:#FFF0DE;border-radius:12px">'+s.replace(/^<svg/,'<svg width="130" height="130"')+'</div>'+(i+1)+' '+gd.name+'</div>'}).join('');document.querySelectorAll('.overlay').forEach(o=>o.remove());screen.innerHTML='<div style="padding:10px;overflow:auto;height:100%">'+h+'</div>'})()`);
await page.waitForTimeout(500);await page.screenshot({path:'z_guests.jpg',type:'jpeg',quality:80});
console.log(errs.filter(e=>!/promo/.test(e)));await b.close()})();
