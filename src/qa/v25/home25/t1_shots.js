// 第一階段：手作 4 種作品圖總表、擺飾架前後、畫冊前後（iPad 1180×820，jpeg）
const {L,fullSave,G25ALL,g25,goScr}=require('./common');const fs=require('fs');
const ART='/home/claude/w/s7_art25/qa/v25/art25/src/art25.js';
const OUT=__dirname+'/';
const stub=`(()=>{if(!window.G25||!window.G25.__real)window.G25={ITEMS:[],has:id=>{try{return !!((V2.g25||{}).got||{})[id]}catch(e){return false}},give(){},art:(id,s)=>window.G25ART&&G25ART[id]?G25ART[id](s):''};})()`;
(async()=>{const b=await L.chromium.launch();const errs=[];const {sv,v2}=fullSave();
 v2.g25=g25(G25ALL);
 const W=['lantern','flags','plate','windmill'].map((k,i)=>({i:'w'+i,k,c:i+1,s:[],t:[[0,100,100]],d:1764700000+i*90000}));v2.craft23={w:W,show:[]};
 v2.p23={fm:{trex:{n:1,t:Date.now()-86400000,c:['#FF8FC8','#FFD24D','#7FC8FF','#B99CFF','#6FE3A8','#FF8FC8','#FFD24D','#7FC8FF','#B99CFF','#6FE3A8','#FF8FC8','#FFD24D']},brachio:{n:1,t:Date.now()-3600000,c:['#6FE3A8','#7FC8FF','#FFD24D','#FF8FC8']}}};
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,v2});
 if(fs.existsSync(ART))await page.addScriptTag({path:ART});
 await page.evaluate(s=>__ev(s),stub);
 // 照片：畫兩張小圖存進相簿
 await page.evaluate(()=>__ev(`(()=>{const mk=(c1,c2)=>{const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,160);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(0,0,160,160);x.fillStyle='#fff';x.beginPath();x.arc(80,86,40,0,7);x.fill();x.fillStyle='#3A2A5A';x.beginPath();x.arc(66,80,6,0,7);x.arc(94,80,6,0,7);x.fill();return c.toDataURL('image/jpeg',.8)};
  const Z=ZOO8.LIST;localStorage.setItem('pp4photo8',JSON.stringify([{t:Date.now()-5e6,k:Z[0].k,q:1,d:mk('#BFE6FF','#8FD39A')},{t:Date.now()-2e6,k:Z[3].k,q:1,d:mk('#FFE0B0','#FFB3D1')}]));
  return Promise.all([albumAdd(0),albumAdd(3)])})()`));
 console.log('craftOK',await page.evaluate(()=>__ev('H25.craftOK()')));
 // 1. 手作作品圖總表
 await goScr(page,'park',800);
 await page.evaluate(()=>__ev(`(()=>{const H=window.H25,A=__H23.art;const ks=['crown25','jelly25','snow25','candy25'];const div=document.createElement('div');div.id='sheet';
  div.style.cssText='position:fixed;inset:0;z-index:9999;background:#FFF8F0;display:flex;flex-direction:column;align-items:center;padding:14px;box-sizing:border-box;font-family:inherit;color:#4A3366';
  const blank=k=>({k,c:A.SAMPLE[k].c,s:[],t:[]});
  div.innerHTML='<h2 style="margin:0 0 4px">手作小工坊 2.5 新作品（樣張）</h2><p style="margin:0 0 8px;font-size:15px">2026-12-03　星光工作室 Starlight Studio　著作權與 IP 屬於星光工作室　｜　上排：做好的樣子（選單縮圖）；中排：剪下來的紙；下排：要黏上去的零件；最右：禮物圖 64×64</p>'
  +'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;width:100%">'+ks.map(k=>{const c=A.CR[k];
   return '<div style="background:#fff;border-radius:16px;padding:8px;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.1)"><b style="font-size:20px">'+c.n+'</b><div style="font-size:13px">第 '+({crown25:3,jelly25:6,snow25:8,candy25:9})[k]+' 章　'+c.gift+'</div>'
   +'<div style="width:220px;height:220px;margin:auto">'+__H23.workSVG(A.SAMPLE[k])+'</div>'
   +'<div style="display:flex;justify-content:center;gap:6px;align-items:center"><div style="width:110px;height:110px">'+__H23.workSVG(blank(k),{parts:[]})+'</div>'
   +Object.keys(c.parts).map(id=>'<div style="width:54px;height:54px;background:#F4EEFF;border-radius:10px">'+A.part(k,id)+'</div>').join('')+'</div>'
   +'<div style="width:64px;height:64px;margin:6px auto 0;background:#EEE6FF;border-radius:10px">'+G25ART[c.gift](64)+'</div></div>'}).join('')+'</div>';
  document.body.appendChild(div);div.querySelectorAll('svg').forEach(s=>{if(!s.getAttribute('width')){s.style.width='100%';s.style.height='100%'}})})()`));
 await page.waitForTimeout(500);await page.screenshot({path:OUT+'sheet_craft25.jpg',type:'jpeg',quality:88});
 await page.evaluate(()=>document.getElementById('sheet').remove());
 // 2. 房間：之前（沒有擺飾架＝2.4 的樣子）、之後
 await page.evaluate(a=>__ev(`(()=>{V2.shelf25={seed:1,on:[],k:{}};${JSON.stringify(a)}.forEach(i=>V2.shelf25.k[i]=1)})()`),G25ALL);
 await goScr(page,'room',3000);await page.screenshot({path:OUT+'room_before.jpg',type:'jpeg',quality:85});
 await page.evaluate(()=>__ev(`(()=>{V2.shelf25.on=['rm25_rainbow','rm25_cloudlamp','toy:train','rm25_suitcase','rm25_moodpot']})()`));
 await goScr(page,'room',3000);await page.screenshot({path:OUT+'room_after.jpg',type:'jpeg',quality:85});
 const info=await page.evaluate(()=>__ev(`(()=>{const s=document.querySelector('.rscene2 svg.h25sh');return {shelf:!!s,items:s?s.querySelectorAll('.h25it').length:0,list:H25.shelf.list()}})()`));console.log(JSON.stringify(info));
 // 佈置房間 → 擺飾架分類
 await page.evaluate(()=>__ev(`(()=>{document.querySelector('.rmdeco').click()})()`));await page.waitForTimeout(800);
 await page.evaluate(()=>document.querySelector('.h25tab').click());await page.waitForTimeout(1200);
 await page.screenshot({path:OUT+'room_after_tab.jpg',type:'jpeg',quality:85});
 // 3. 畫冊：之前（藏起三排）、之後
 await goScr(page,'album',2500);
 await page.evaluate(()=>{document.querySelectorAll('.h25al,.h25ph').forEach(e=>e.style.display='none')});await page.waitForTimeout(300);
 await page.screenshot({path:OUT+'album_before.jpg',type:'jpeg',quality:85});
 await page.evaluate(()=>{document.querySelectorAll('.h25al,.h25ph').forEach(e=>e.style.display='')});await page.waitForTimeout(300);await page.screenshot({path:OUT+'album_after_top.jpg',type:'jpeg',quality:85});
 await page.evaluate(()=>{const s=document.querySelector('.h25al');if(s)s.scrollIntoView({block:'start'})});await page.waitForTimeout(400);
 await page.screenshot({path:OUT+'album_after.jpg',type:'jpeg',quality:85});
 console.log(errs.filter(e=>!/promo|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
