// 3.1 審查後修正（12/15 晚）一次拍：圖示、圖卡、客廳獎狀牆、故事屋小倉鼠第 4/6 頁、章的故事頁、闖關畫面框景、寵物小屋（VP=phone）
const L=require('../../../s7/lib.js');const fs=require('fs');const O=__dirname+'/shots/';fs.mkdirSync(O,{recursive:true});
const PH=process.env.VP==='phone';const VP=PH?{width:390,height:844}:{width:1180,height:820};const tag=PH?'ph':'L';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{vp:VP,ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
 const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const shot=async n=>{await W(300);await page.screenshot({path:O+n+'_'+tag+'.jpg',type:'jpeg',quality:80})};
 const overlayHTML=async h=>{await page.evaluate(h=>{const d=document.createElement('div');d.id='b31fxov';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff;padding:6px;overflow:hidden';d.innerHTML=h;d.querySelectorAll('svg').forEach(s=>{s.style.width='100%';s.style.height='100%'});d.querySelectorAll('.emoji').forEach(s=>s.style.fontSize='48px');document.body.appendChild(d)},h)};
 const clear=()=>page.evaluate(()=>{document.querySelectorAll('#b31fxov').forEach(d=>d.remove())});
 const res={};
 const ONLY=process.env.ONLY||'';
 if(!PH&&!ONLY){
  // 1. 圖示
  const keys=['👧','🧑‍✈️','🧑‍🎨','🧑‍🎤','👷','🧑‍⚕️','👩‍⚕️','👨‍⚕️','🧑‍🌾','👨‍🌾','👩‍🌾','🧑‍🍳','👨‍🍳','👩‍🍳','👩‍🏫','👮','🧑‍🚒','🧑‍🔧','🧑‍🚀','👩‍🚀','🐵','🐒','🤒','😳','🤕','🔴','🟠','🟡','🟢','🔵','🟣','🟤','⚫','⚪','💊','i:b31_sticks','🐄','🐮','🐰','🐇','🐖','🐀'];
  const h=await ev(`(()=>{const K=${JSON.stringify(keys)};return K.map(e=>'<div style="display:inline-block;width:108px;text-align:center;font:13px sans-serif;margin:3px"><div style="width:90px;height:90px;margin:auto;background:#F6F2FF;border-radius:14px">'+art(e)+'</div>'+e+'</div>').join('')})()`);
  await overlayHTML(h);await shot('icons');await clear();
  // 2. 圖卡
  const hc=await ev(`['pat','sit','dad','man','sad','sip','pig','dig'].map(w=>'<div style="display:inline-block;width:260px;height:282px;margin:4px;text-align:center;font:16px sans-serif"><div style="width:256px;height:256px">'+ART31.card(w)+'</div>'+w+'</div>').join('')+'<div style="display:inline-block;width:180px;height:200px;margin:4px;text-align:center;font:16px sans-serif"><div style="width:170px;height:170px">'+art('i:b31_sticks')+'</div>鼓棒（zyPic：'+(window.__s11data&&__s11data.ZY['鼓棒'].p)+'）</div>'`);
  await overlayHTML(hc);await shot('cards');await clear();
  // 3. 書：小倉鼠第 4、6 頁的角色
  res.book=JSON.parse(await ev(`(()=>{const i=STORYBOOK.findIndex(x=>x&&x.id==='hamster31');const B=STORYBOOK[i];const all=[].concat(...STORYBOOK.filter(x=>x&&x.s31).map(x=>[].concat(...x.p.map(p=>p[1]))));
   return JSON.stringify({i,p4:B.p[3][1],p6:B.p[5][1],missing:all.filter(a=>!/^i:/.test(a)&&!AN[a]),p3:B.p[2][2],q4:STORYBOOK.find(x=>x&&x.id==='bell31').q[1]})})()`));
  console.log('book',JSON.stringify(res.book));
  for(const pg of [3,5]){await ev(`(()=>{const i=STORYBOOK.findIndex(x=>x&&x.id==='hamster31');readStory(i)})()`);await W(400);for(let n=0;n<pg;n++){await page.evaluate(()=>document.querySelector('#rnext').click());await W(250)}await shot('book_ham_p'+(pg+1))}
  await ev(`hush();go('title')`);await W(600);
 }
 if(!ONLY){
 // 4. 客廳（第 65 章完成、有第 60 章獎盃）
 await ev(`(()=>{try{if(window.H30){H30.__t=H30.trophies;H30.trophies=()=>[1]}else window.H30={trophies:()=>[1]}}catch(e){}V2.liv31={own:{frame31_1:1,frame31_2:1,frame31_3:1,sofa31:1,piano31:1,tent31:1,toybox31:1}};go('living31')})()`);await W(1200);await shot('liv');
 res.cert=await ev(`document.querySelectorAll('.l31cert span').length`);console.log('certs',res.cert);
 // 5. 寵物小屋（蜜蜂還沒換）
 await ev(`(()=>{S.look.pet='hamster31';try{const id='hamster31';if(!ITEMS.find(x=>x.id===id))ITEMS.push({id,slot:'pet',name:'小倉鼠豆豆',price:0,chapter:64});ITEM[id]=ITEMS.find(x=>x.id===id);if(!S.owned.includes(id))S.owned.push(id)}catch(e){}S.owned=S.owned.filter(x=>x!=='bee31');saveP();go('pethouse')})()`);await W(1600);
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await W(300);await shot('pet');
 res.tile=await page.evaluate(()=>{const t=document.querySelector('.p31bee');if(!t)return 'no tile';const r=t.getBoundingClientRect();return [Math.round(r.left),Math.round(r.right),innerWidth].join(',')});console.log('beetile',res.tile);
 }
 // 6. 闖關畫面框景（題目列不放）
 for(const k of (process.env.KS||'stomp62,garden63,chalk63,music61,theater64,stage65,bands61').split(',')){
  await ev(`(()=>{hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());RD40BG['${k}']=(W,H)=>CHBG['${k}'](W,H);setCh(55);CHAPTERS[55].bg='${k}';S.level=0;S.prog=2;S.q=0;S.qs=['quiz:'];go('stage')})()`);await W(1400);
  await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(1300);await shot('stage_'+k);await ev(`hush();go('park')`);await W(700);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()))}
 // 7. 章的故事頁（每章 5 頁）
 if(!PH)for(const c of [61,62,63,64,65]){await ev(`(()=>{hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());S.ch=${c-1};go('story')})()`);await W(900);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
  for(let p=0;p<5;p++){await shot(`story${c}_${p}`);const nx=await page.$('#next');if(!nx)break;await page.evaluate(()=>{const n=document.querySelector('#next');n.disabled=false;n.click()});await W(500);if(await ev('S.screen')!=='story')break}}
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource|ERR_TUNNEL/.test(e)).slice(0,8)));await b.close()})();
