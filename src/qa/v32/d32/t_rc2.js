// 小修驗證：材料隨機（模擬 300 次：多少局內三件都做得到）、大人幫忙時間、第三次做多一步自由裝飾（flock /tmp/pw.lock）
const L=require('../../s7/lib.js');const path=require('path');
const shot=(page,n)=>page.screenshot({path:path.join(__dirname,n+'.jpg'),type:'jpeg',quality:78});
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:65,progs:Array(65).fill(10)}),errs});
 const ev=s=>page.evaluate(s=>__ev(s),s);
 console.log('grant',await ev(`(()=>{const R=[];const cnt={box:0,bottle:0,roll:0};for(let t=0;t<300;t++){V2.rc32={m:{box:0,bottle:0,roll:0},n:0};let n=0;while(!(V2.rc32.m.box>=2&&V2.rc32.m.bottle>=1&&V2.rc32.m.roll>=1)&&n<50){cnt[__RC32.grant()]++;n++}R.push(n)}R.sort((a,b)=>a-b);
  V2.rc32={m:{box:5,bottle:5,roll:5},n:0};const c2={box:0,bottle:0,roll:0};for(let i=0;i<300;i++){V2.rc32.m={box:5,bottle:5,roll:5};c2[__RC32.grant()]++}
  return JSON.stringify({min:R[0],median:R[150],p95:R[285],max:R[299],first:cnt,full:c2})})()`));
 await ev("V2.rc32={m:{box:4,bottle:2,roll:2},n:1,made:{car:2,vase:1}};save2();S.from='park';go('craft23')");await page.waitForTimeout(1500);
 const pt=async(x,y)=>page.evaluate(([x,y])=>{const s=document.getElementById('rc32svg');const r=s.getBoundingClientRect();return [r.left+x*r.width/200,r.top+y*r.height/200]},[x,y]);
 const drag=async(a,bb,steps=12)=>{await page.mouse.move(a[0],a[1]);await page.mouse.down();for(let i=1;i<=steps;i++){await page.mouse.move(a[0]+(bb[0]-a[0])*i/steps,a[1]+(bb[1]-a[1])*i/steps)}await page.mouse.up()};
 await page.click('.rc32opt');await page.waitForSelector('.rc32box');await page.click('.rc32work[data-w="car"]');await page.waitForSelector('#rc32svg');await page.waitForTimeout(400);await shot(page,'rc2_car1');
 await drag(await pt(62,38),await pt(96,76));await page.waitForFunction(()=>__RC32.M().step===1,null,{timeout:8000});
 const t0=Date.now();await page.click('#rc32ask');await page.waitForFunction(()=>__RC32.M().step===2,null,{timeout:8000});console.log('adult ms',Date.now()-t0);
 await page.click('.cr23pap[data-i="3"]');await page.click('.rc32stk[data-i="1"]');await page.waitForTimeout(300);await shot(page,'rc2_car3');await page.click('#rc32next');await page.waitForTimeout(400);
 for(const [x,y] of [[50,110],[140,140],[100,70],[10,10]]){const p=await pt(x,y);await page.mouse.click(p[0],p[1]);await page.waitForTimeout(150)}
 await shot(page,'rc2_car_deco');console.log('t',await ev("JSON.stringify(__RC32.M().t)"),'seq',await ev("JSON.stringify(__RC32.M().seq)"));
 await page.click('#rc32next');await page.waitForTimeout(400);
 for(let k=0;k<2;k++){const r=await page.evaluate(()=>{const b=document.querySelector('.cr23part').getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2]});const id=await page.evaluate(()=>document.querySelector('.cr23part').dataset.id);
  const tg=await page.evaluate(id=>{const t=document.querySelector(`#rc32svg .cr23tg[data-id="${id}"] circle`).getBoundingClientRect();return [t.left+t.width/2,t.top+t.height/2]},id);await drag(r,tg,10);await page.waitForTimeout(500)}
 await page.waitForSelector('#rc32room',{timeout:10000});await page.waitForTimeout(600);await shot(page,'rc2_car_done');
 console.log('saved',await ev("JSON.stringify(V2.craft23.w.slice(-1)[0])"),'made',await ev("JSON.stringify(V2.rc32.made)"));
 await page.click('#rc32again');await page.waitForTimeout(800);await page.click('.rc32opt');await page.waitForSelector('.rc32box');await page.waitForTimeout(300);await shot(page,'rc2_box');
 // 真的點「請大人幫忙」20 次（紙捲、小車、花瓶輪流）
 let stuck=0,mx=0;for(let n=0;n<20;n++){const k=['roll','car','vase'][n%3];await ev("V2.rc32.m={box:9,bottle:9,roll:9};save2();S.from='park';go('craft23')");for(let z=0;z<12&&!await page.$('.rc32opt');z++)await page.waitForTimeout(250);await page.waitForTimeout(350);await page.click('.rc32opt');await page.waitForSelector('.rc32box');await page.click(`.rc32work[data-w="${k}"]`);await page.waitForSelector('#rc32svg');await page.evaluate(()=>__RC32.step(1));await page.waitForSelector('#rc32ask');await page.waitForTimeout(150);if(n<3){await page.click('#rc32ask');await page.waitForTimeout(620);await shot(page,'rc_hand_'+k)}else await page.click('#rc32ask');const t=Date.now();const ok=await page.waitForFunction(()=>__RC32.M().step===2&&!__RC32.M().busy,null,{timeout:7000}).then(()=>1,()=>0);if(!ok)stuck++;mx=Math.max(mx,Date.now()-t)}
 console.log('真的點 20 次，卡住',stuck,'次；最久',mx,'ms');
 // 必修：動畫時間比按下去早（t 變負）、動畫不跑、動畫出錯，都不能卡住；紙盒小車、花瓶、紙捲各試
 const old=await page.evaluate(()=>{window.__raf=window.requestAnimationFrame;return 1});
 for(const [m,f] of [['早 60ms',"window.requestAnimationFrame=cb=>__raf(t=>cb(t-60))"],['完全不跑',"window.requestAnimationFrame=cb=>0"],['出錯',"window.requestAnimationFrame=cb=>__raf(()=>cb(NaN))"]])for(const k of ['car','vase','roll']){
  await page.evaluate(()=>{window.requestAnimationFrame=__raf});await ev("V2.rc32.m={box:4,bottle:4,roll:4};save2();S.from='park';go('craft23')");await page.waitForTimeout(900);await page.click('.rc32opt');await page.waitForSelector('.rc32box');await page.click(`.rc32work[data-w="${k}"]`);await page.waitForSelector('#rc32svg');await page.waitForTimeout(300);
  await ev("(()=>{const s=__RC32.M();s.kind=s.kind||'bunny'})()");await page.evaluate(()=>__RC32.step(1));await page.waitForSelector('#rc32ask');await page.evaluate(f=>eval(f),f);const t=Date.now();await page.click('#rc32ask');const ok=await page.waitForFunction(()=>__RC32.M().step===2&&!__RC32.M().busy,null,{timeout:7000}).then(()=>1,()=>0);console.log('請大人幫忙',k,m,ok?'過':'卡住',Date.now()-t,'ms')}
 await page.evaluate(()=>{window.requestAnimationFrame=__raf});
 // 回收分類：當天第一次，多久可以動第一樣；邊聽邊拖
 await ev("V2.rcIntro='';save2();S.from='park';GC29.goRC=1;GC29.v.recyclesort='park';go('recyclesort')");const tr=Date.now();await page.waitForFunction(()=>{const i=document.getElementById('rcitem');return i&&i.innerHTML.includes('svg')},null,{timeout:15000});const can=Date.now()-tr;await page.waitForTimeout(600);
 const nm=await page.evaluate(()=>document.getElementById('rcname').textContent);let done=0;for(const b of await page.$$('.rcbin')){const i=await page.evaluate(()=>{const r=document.getElementById('rcitem').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]});const r=await b.boundingBox();await page.mouse.move(...i);await page.mouse.down();await page.mouse.move(r.x+r.width/2,r.y+r.height/2,{steps:8});await page.mouse.up();await page.waitForTimeout(2600);if(await page.evaluate(()=>document.querySelectorAll('#rcnotes i.on').length)){done=1;break}}
 console.log('回收分類：可以動第一樣',can,'ms；開場還在說就拖好第一樣',nm,done,((Date.now()-tr)/1000).toFixed(1)+'s');await shot(page,'rc_first');
 if(process.env.VOICE){const V=await L.voiceDump(page);const bad=[...new Set(V.said.filter(x=>!x.ok).map(x=>x.t))];console.log('TTS',V.tts.length,'said',V.said.length,'還沒錄',bad.length)}
 await ctx.close();console.log('errs',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)));await b.close()})();
