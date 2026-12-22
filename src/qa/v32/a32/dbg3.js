// A32 除錯：房間健康角落、圖鑑（2026-12-22）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10)})});
page.on('pageerror',e=>console.log('STACK',(e.stack||'').slice(0,600)));
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
await ev(`S.room=Object.assign(S.room||{},{body32:'body32both'});go('room','body32')`);await W(1800);
console.log('room',await ev(`JSON.stringify({slots:ROOMSLOTS.map(x=>x[0]).join(','),tabs:[...document.querySelectorAll('.tab[data-s]')].map(t=>t.dataset.s).join(','),own:S.roomOwned.filter(x=>/body32/.test(x)),open:typeof s12Open})`));
await page.screenshot({path:'shots/f_room.jpg',type:'jpeg',quality:74});
await ev(`(()=>{const l=document.querySelector('.s12rm-ruler32');if(l)l.dispatchEvent(new MouseEvent('click',{bubbles:true}))})()`);await W(500);
await ev(`(()=>{const l=document.querySelector('.s12rm-lamp32');if(l)l.dispatchEvent(new MouseEvent('click',{bubbles:true}))})()`);await W(700);await page.screenshot({path:'shots/f_room_off.jpg',type:'jpeg',quality:74});
await ev(`hush();go('dex')`);await W(1500);await page.screenshot({path:'shots/f_dex.jpg',type:'jpeg',quality:74});
await ev(`(()=>{const e=[...document.querySelectorAll('*')].find(e=>e.children.length===0&&/身體小博士筆記/.test(e.textContent));if(e)e.scrollIntoView({block:'center'})})()`);await W(600);await page.screenshot({path:'shots/f_dex2.jpg',type:'jpeg',quality:74});
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
