// B32 2.3：kalaPos、海豹、ROOMSLOT32（A32 2026-12-22）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
console.log(await ev(`JSON.stringify({stand:ART32.kalaPos&&ART32.kalaPos('stand'),bend:ART32.kalaPos&&ART32.kalaPos('bend'),dental:ART32.list().dental,slot:ART32.ROOMSLOT32,ok:Object.keys(window.SHOP12OK||{}),shop:SHOP12.list().map(x=>x.id+':'+(x.open?1:0)+(x.ready?1:0)).join(' '),cards:ART32.list().cards&&ART32.list().cards.length,pieces:ART32.list().pieces})`));
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,5));await b.close()})();
