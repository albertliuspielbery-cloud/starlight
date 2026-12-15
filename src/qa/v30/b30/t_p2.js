// P2（mix）：衣服、寵物、世界角落
const L=require('../../s7/lib.js');const OUT='/home/claude/w/s7_b30/qa/v30/b30/shots/';const hero=process.argv[2]||'princess';const vp=(process.argv[3]||'1180x820').split('x').map(Number);
(async()=>{const b=await L.chromium.launch();const errs=[];
 const dress=hero==='prince'?'b_traveler30':'traveler30';
 const sv=L.save40(hero,{chDone:60,ch:59,progs:Array(60).fill(10),look:{dress,pet:'kiwi30'}});
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],save:sv,errs,vp:{width:vp[0],height:vp[1]}});
 const r=await page.evaluate(()=>__ev(`({dress:!!DRESS.traveler30&&JSON.stringify(DRESS.traveler30).slice(0,80),bf:!!BFIT.b_traveler30,pet:typeof ICONPET!=='undefined'&&ICONPET.kiwi30,p28:!!(window.PET28&&PET28.has&&PET28.has('kiwi30')),slot:ROOMSLOTS.map(x=>x[0]).join(',')})`));console.log(JSON.stringify(r));
 await page.evaluate(()=>{window.PASS30&&['tw','vn','gb','ke','au'].forEach(c=>PASS30.add(c));__ev("S.room=S.room||{};S.room.world30='world30both';if(!S.roomOwned.includes('world30:world30both'))S.roomOwned.push('world30:world30both','world30:worldmap30','world30:shelf30');go('room')")});await page.waitForTimeout(3000);
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await page.waitForTimeout(300);
 await page.screenshot({path:OUT+`p2_room_${hero}_${vp[0]}.jpg`,type:'jpeg',quality:72});
 for(const d of (hero==='prince'?['b_traveler30','b_fest30']:['traveler30','fest30'])){await page.evaluate(d=>__ev(`S.look.dress='${d}';go('wardrobe')`),d);await page.waitForTimeout(2200);
  await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await page.screenshot({path:OUT+`p2_${d}_${vp[0]}.jpg`,type:'jpeg',quality:72})}
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource/.test(e)).slice(0,8)));await b.close()})();
