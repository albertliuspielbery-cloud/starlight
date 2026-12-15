// 第二輪（mix）：房間世界角落位置（公主、王子 iPad）＋ iPhone SE 375×667、手機橫放 844×390 的時鐘、換款式、明信片、故事屋
const L=require('../../s7/lib.js');const OUT='/home/claude/w/s7_b30/qa/v30/b30/shots/';
const sv=hero=>L.save40(hero,{chDone:60,ch:59,progs:Array(60).fill(10),look:{dress:hero==='prince'?'b_basic':'basic',pet:'kiwi30'}});
async function room(b,hero,vp){const errs=[];const {page,ctx}=await L.open(b,{ver:'app',hero,owned:['full'],save:sv(hero),errs,vp});
 await page.evaluate(()=>{window.PASS30&&['tw','vn','gb','ke','au'].forEach(c=>PASS30.add(c));['bt30_elephant','clk30_cuckoo','rm30_friends'].forEach(id=>G25.give(id,{quiet:true}));
  __ev("S.room=S.room||{};S.room.world30='world30both';['world30:world30both','world30:worldmap30','world30:shelf30'].forEach(k=>{if(!S.roomOwned.includes(k))S.roomOwned.push(k)});go('room')")});
 await page.waitForTimeout(2600);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await page.waitForTimeout(300);
 return {page,ctx,errs}}
(async()=>{const b=await L.chromium.launch();const all=[];
 for(const hero of ['princess','prince']){const {page,ctx,errs}=await room(b,hero,{width:1180,height:820});await page.screenshot({path:OUT+`r2_room_${hero}_1180.jpg`,type:'jpeg',quality:70});all.push(...errs);await ctx.close()}
 for(const [w,h] of [[375,667],[844,390]]){const {page,ctx,errs}=await room(b,'princess',{width:w,height:h});
  await page.evaluate(()=>{window.__rtNow=new Date(2026,11,8,9,40).getTime();CLOCK30.set('cuckoo')});await page.waitForTimeout(300);
  const ck=await page.$('.rscene2 .rtclock');await ck.scrollIntoViewIfNeeded();await ck.click({force:true});await page.waitForTimeout(4200);
  const pk=await page.evaluate(()=>{const p=document.querySelector('.c30pick');if(!p)return null;const r=p.getBoundingClientRect();const c=document.querySelector('.rscene2 .rtclock').getBoundingClientRect();return {pick:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)],clock:[Math.round(c.x),Math.round(c.y),Math.round(c.width)],vw:innerWidth,vh:innerHeight,btn:Math.round(p.children[0].getBoundingClientRect().width)}});
  console.log(w+'x'+h,'picker',JSON.stringify(pk));await page.screenshot({path:OUT+`r2_clock_${w}x${h}.jpg`,type:'jpeg',quality:70});
  // 明信片（第 60 章小客人）
  await page.evaluate(()=>{const v=G25.st().visit;v.ch=59;v.round=1;v.step=0;v.done=false;try{save2()}catch(e){}__ev("go('visit25')")});await page.waitForTimeout(3000);
  for(let i=0;i<2;i++){await page.evaluate(()=>{const b=[...document.querySelectorAll('#screen button')].find(x=>x.offsetParent&&/明信片|打開|看看/.test(x.textContent));if(b)b.click()});await page.waitForTimeout(2200)}
  await page.screenshot({path:OUT+`r2_postcard_${w}x${h}.jpg`,type:'jpeg',quality:70});
  // 故事屋：《五種你好》第 8 頁
  const bi=await page.evaluate(()=>window.__books30.idx[0]);await page.evaluate(()=>__ev("go('storyhouse')"));await page.waitForTimeout(900);await page.evaluate(bi=>__ev(`readStory(${bi})`),bi);await page.waitForTimeout(1600);
  for(let k=0;k<7;k++){await page.evaluate(()=>{const n=document.getElementById('rnext');if(n)n.click()});await page.waitForTimeout(700)}
  const ov=await page.evaluate(()=>{const o=[...document.querySelectorAll('#screen *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.right>innerWidth+2||r.left<-2)&&getComputedStyle(e).position!=='fixed'&&!e.closest('svg')&&!e.closest('.rmscroll')});return o.length});console.log(w+'x'+h,'story overflow',ov);
  await page.screenshot({path:OUT+`r2_story_${w}x${h}.jpg`,type:'jpeg',quality:70});all.push(...errs);await ctx.close()}
 console.log('errs',JSON.stringify(all.filter(e=>!/promo|Failed to load resource/.test(e)).slice(0,8)));await b.close()})();
