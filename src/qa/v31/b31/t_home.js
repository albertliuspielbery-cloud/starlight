// 3.1 我的家第 5 點：鏡頭拉遠、客廳、書房、二樓窗戶、後院遊戲區；順便看 phonics 圖卡、蜜蜂停在花上（BIG31 在 A31，這裡用假的）
const L=require('../../s7/lib.js');const O='/home/claude/w/s7_b31/qa/v31/b31/shots/';
const FAKE=`window.BIG31=window.BIG31||{n:()=>3,SHOP:{},art:s=>'<svg viewBox="0 0 20 20"><path d="M10 1 L19 8 L10 19 L1 8Z" fill="#7EC6F0"/></svg>',buy:(id,o)=>{window.__buyCalled=id}};`;
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:62,ch:61,progs:Array(62).fill(10)});
 const {page}=await L.open(b,{ver:'app',owned:['full'],save:sv,errs});
 await page.evaluate(f=>__ev(f+`(()=>{try{LIV31S.reg()}catch(e){}})()`),FAKE);
 // 我的家（iPad）
 await page.evaluate(()=>__ev(`go('home29')`));await page.waitForTimeout(1800);
 await page.screenshot({path:O+'home_ipad_house.jpg',type:'jpeg',quality:72});
 const h=await page.evaluate(()=>{const r={};const w=document.querySelector('.h29w');r.hits=[...document.querySelectorAll('.h29hit')].map(b=>b.dataset.k).join(',');
  r.hero=document.querySelector('.h29hero').style.height;r.k=getComputedStyle(document.querySelector('.h29')).getPropertyValue('--k');r.up=!!document.querySelector('.h31up');r.yd=!!document.querySelector('.h31yd');return r});
 console.log('home',JSON.stringify(h));
 await page.evaluate(()=>{const b=document.querySelector('.h29gor');b&&b.click()});await page.waitForTimeout(4200);
 await page.screenshot({path:O+'home_ipad_yard.jpg',type:'jpeg',quality:72});
 // 客廳：部分換到（畫框 1、2、沙發、鋼琴、書房），放一張假的畫
 await page.evaluate(()=>__ev(`(async()=>{V2.liv31={own:{frame31_1:1,frame31_2:1,sofa31:1,piano31:1,study31:1}};
  const sv='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80"><rect width="100" height="80" fill="#FFF6E8"/><circle cx="50" cy="40" r="22" fill="#FF9AB8"/><circle cx="50" cy="40" r="9" fill="#FFE08A"/><path d="M0 70 Q50 50 100 70 V80 H0Z" fill="#8CD878"/></svg>';
  await ADB.put({id:Date.now(),name:'小花',blob:new Blob([sv],{type:'image/svg+xml'})});
  if(window.__H23){__H23.works=()=>[1,2,3,4];__H23.workSVG=(w)=>'<svg viewBox="0 0 100 100">'+(ART31.item(['drum','maracas','palette','bouquet'][w-1])||'')+'</svg>'}
  go('living31')})()`));
 await page.waitForTimeout(1500);await page.screenshot({path:O+'living_ipad.jpg',type:'jpeg',quality:74});
 const lv=await page.evaluate(()=>({items:document.querySelectorAll('.l31it').length,img:document.querySelectorAll('.l31pic img').length,gems:document.querySelectorAll('.l31g').length,toys:document.querySelectorAll('.l31toy svg').length}));console.log('living',JSON.stringify(lv));
 // 點沒換的玩具箱 → buy
 await page.evaluate(()=>{const b=document.querySelector('.l31fu[data-id="toybox31"]');b&&b.click()});console.log('buy',await page.evaluate(()=>window.__buyCalled||''));
 await page.evaluate(()=>{const b=document.querySelector('.l31door');b&&b.click()});await page.waitForTimeout(1200);
 await page.screenshot({path:O+'study_ipad.jpg',type:'jpeg',quality:74});console.log('screen',await page.evaluate(()=>__ev('S.screen')));
 // iPhone 直放：我的家（二樓窗戶）、客廳（左右滑）
 const ctx2=await L.open(b,{ver:'app',owned:['full'],save:sv,errs,vp:{width:390,height:844}});const p2=ctx2.page;
 await p2.evaluate(f=>__ev(f),FAKE);await p2.evaluate(()=>__ev(`go('home29')`));await p2.waitForTimeout(1800);
 await p2.screenshot({path:O+'home_iphone.jpg',type:'jpeg',quality:72});
 console.log('iphone',JSON.stringify(await p2.evaluate(()=>({tall:document.querySelector('.h29').classList.contains('tall'),up:getComputedStyle(document.querySelector('.h31up')).display}))));
 await p2.evaluate(()=>__ev(`V2.liv31={own:{sofa31:1,tent31:1,frame31_1:1}};go('living31')`));await p2.waitForTimeout(1200);
 await p2.screenshot({path:O+'living_iphone.jpg',type:'jpeg',quality:72});
 // phonics 卡、蜜蜂停花
 const c=await page.evaluate(()=>__ev(`(()=>{const w=['sit','mat','sat','pig'];return w.map(x=>x+':'+(ART31.card(x)||'').length).join(',')})()`));console.log('cards',c);
 await page.evaluate(()=>__ev(`(()=>{go('pethouse');})()`));await page.waitForTimeout(600);
 await page.evaluate(()=>__ev(`(()=>{const id='bee31';if(!ITEMS.find(x=>x.id===id))ITEMS.push({id,slot:'pet',name:'小蜜蜂嗡嗡',price:0,chapter:64});ITEM[id]=ITEMS.find(x=>x.id===id);if(!S.owned.includes(id))S.owned.push(id);S.look.pet='bee31';S.lite=false;document.body.classList.remove('lite');saveP();SCREENS.pethouse()})()`));
 await page.waitForTimeout(4000);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await page.waitForTimeout(2500);
 console.log('perch',JSON.stringify(await page.evaluate(()=>({house:!!document.querySelector('.p31house'),fly:!!document.querySelector('#pbig .b31fly')}))));
 await page.screenshot({path:O+'pethouse_perch.jpg',type:'jpeg',quality:72});
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource/.test(e)).slice(0,8)));await b.close()})();
