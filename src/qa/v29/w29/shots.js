// 樣張：描描寫寫選單、寫完一題（新字卡）
const L=require('../../s7/lib.js');
const vp=process.env.VP==='phone'?{width:390,height:844}:process.env.VP==='land'?{width:844,height:390}:{width:1180,height:820};const tag=process.env.VP||'ipad';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',hero:process.env.HERO||'princess',owned:['full'],errs,vp,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),diff:'mid'})});
 await page.evaluate(()=>{window.__tts=0;try{speechSynthesis.speak=function(){window.__tts++}}catch(e){}});await page.evaluate(()=>__ev(`(()=>{BAG.w={};saveBag()})()`));
 const idle=()=>page.waitForFunction(()=>__ev('!going'),null,{timeout:20000});
 await idle();await page.evaluate(()=>__ev(`go('practice')`));await page.waitForTimeout(700);await idle();
 await page.evaluate(()=>__ev(`startPractice('write4')`));await page.waitForSelector('.w29opt');await page.waitForTimeout(900);
 await page.screenshot({path:`s_menu_${tag}.jpg`,type:'jpeg',quality:82});
 const fit=await page.evaluate(()=>{const c=document.querySelector('.w29pick').getBoundingClientRect();const o=[...document.querySelectorAll('.w29opt')].map(b=>{const r=b.getBoundingClientRect();return Math.round(r.width)+'x'+Math.round(r.height)});return {card:[c.left,c.top,c.right,c.bottom].map(Math.round),vw:innerWidth,vh:innerHeight,opts:o,minFont:Math.min(...[...document.querySelectorAll('.w29pick b,.w29pick h2')].map(e=>parseFloat(getComputedStyle(e).fontSize))),tts:window.__tts}});console.log('fit',JSON.stringify(fit));
 if(process.env.ONLYMENU){await b.close();return}
 await page.click('.w29opt[data-k="zy"]');
 await page.waitForFunction(()=>__ev(`S.screen==='stage'&&!!__WR.state()&&__WR.state().live&&__WR.state().phase==='write'`),null,{timeout:20000});
 const list=await page.evaluate(()=>__ev(`__w29.list.join(' ')`));console.log('list',list);
 // 寫第一題
 for(let n=0;n<20;n++){const st=await page.evaluate(()=>__ev(`(()=>{const s=__WR.state();if(!s||!s.live)return null;const C=__WR.CH[s.ch];return {s,P:(C.forms[s.forms&&s.forms[0]||0]||C.forms[0]).map(e=>e.points)}})()`));
  if(!st||st.s.phase==='done')break;if(st.s.phase!=='write'){await page.waitForTimeout(400);continue}
  const [bx,by,bs]=st.s.lay.box;const pts=st.P[st.s.k]||st.P[0];const m=p=>[bx+p[0]/100*bs,by+p[1]/100*bs];
  await page.mouse.move(...m(pts[0]));await page.mouse.down();for(let i=1;i<pts.length;i++){for(let t=1;t<=4;t++){const p0=pts[i-1],p1=pts[i];await page.mouse.move(...m([p0[0]+(p1[0]-p0[0])*t/4,p0[1]+(p1[1]-p0[1])*t/4]))}}await page.mouse.up();await page.waitForTimeout(500)}
 await page.waitForSelector('.w29new',{timeout:8000}).catch(()=>console.log('no badge'));await page.waitForTimeout(700);
 await page.screenshot({path:`s_done_${tag}.jpg`,type:'jpeg',quality:82});
 console.log('errs',errs.filter(e=>!/promo|TUNNEL/.test(e)));await b.close()})();
