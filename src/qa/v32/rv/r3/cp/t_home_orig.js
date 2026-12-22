// 第二階段：窗外換風景（一季一排、第 1 章白天版、窗戶裡的雲鳥）＋房間／客廳挪位置（flock /tmp/pw.lock）
const L=require('./lib.js');const path=require('path');
const VP={ipad:{width:1180,height:820},phone:{width:390,height:844},land:{width:844,height:390}};
const shot=(page,n)=>page.screenshot({path:path.join(__dirname,'shots',n+'.jpg'),type:'jpeg',quality:78});
(async()=>{const b=await L.chromium.launch();const errs=[];const w=process.argv[2]||'ipad';const vp=VP[w];
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],vp,save:L.save40('princess',{chDone:65,progs:Array(65).fill(10)}),v2:{liv31:{own:{sofa31:1,piano31:1,tent31:1,frame31_1:1,frame31_2:1}}},errs});
 const ev=s=>page.evaluate(s=>__ev(s),s);
 const clean=()=>page.evaluate(()=>{document.querySelectorAll('#screen .overlay').forEach(o=>o.remove());try{__ev("S.lite=false");document.body.classList.remove('lite')}catch(e){}});
 await ev("S.from='park';go('room')");await page.waitForTimeout(2500);await clean();
 // B32 的小夜燈（模擬 A32 頒了獎、房間畫出來）
 const inj=()=>page.evaluate(()=>__ev(`(()=>{const bg=document.querySelector('.rscene2>svg.bg');if(bg&&!bg.querySelector('[data-id="lamp32"]')&&window.S66)bg.insertAdjacentHTML('beforeend',S66.roomPlace('lamp32')+S66.roomPlace('ruler32'))})()`));
 await inj();await page.waitForTimeout(300);
 // 窗外風景
 for(let k=0;k<5;k++){await clean();await page.evaluate(()=>{const h=document.querySelector('.rscene2 .rmhit[data-k="win"]');h&&h.click()});if(await page.waitForSelector('.win9card',{timeout:1500}).then(()=>1,()=>0))break}await page.waitForTimeout(2500);await shot(page,`hm_pick_${w}`);
 console.log('rows',await page.evaluate(()=>[...document.querySelectorAll('.hm32sea .hm32sl')].map(x=>x.textContent).join(',')),'ready',await page.evaluate(()=>document.querySelectorAll('.win9t.ready').length+'/'+document.querySelectorAll('.win9t').length));
 const k1=await page.evaluate(()=>{const t=document.querySelectorAll('.hm32sea')[1].querySelector('.win9t:not(.lock)');t.click();return t.dataset.k});
 await page.waitForTimeout(3500);await clean();await inj();await page.waitForTimeout(400);await shot(page,`hm_win_${w}`);
 console.log('win',k1,await ev("V2.win9_princess"),'life',await page.evaluate(()=>{const l=document.querySelector('.rscene2>.hm32life');return l?l.dataset.m:'none'}));
 // 挪位置：房間
 await shot(page,`hm_room0_${w}`);
 await clean();await page.click('.hm32btn');await page.waitForTimeout(600);await shot(page,`hm_room1_${w}`);
 const its=await page.evaluate(()=>__ev(`JSON.stringify(__HM32.items('room').map(i=>[i.key,i.zone,i.get().map(v=>Math.round(v))]))`));console.log('room items',its);
 const center=async key=>page.evaluate(k=>{const it=__HM32.items('room');const i=it.findIndex(x=>x.key===k);const d=document.querySelectorAll('.hm32h')[i];if(!d)return null;const r=d.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]},key);
 const u2c=async(x,y)=>page.evaluate(([x,y])=>{const bg=document.querySelector('.rscene2>svg.bg');const M=bg.getScreenCTM();return [M.a*x+M.e,M.d*y+M.f]},[x,y]);
 const drag=async(a,bb)=>{await page.mouse.move(a[0],a[1]);await page.mouse.down();for(let i=1;i<=12;i++)await page.mouse.move(a[0]+(bb[0]-a[0])*i/12,a[1]+(bb[1]-a[1])*i/12);await page.mouse.up();await page.waitForTimeout(400)};
 for(const [key,x,y] of (w!=='ipad'?[['toy',560,300],['clock',600,40],['rm:lamp32',450,150]]:[['toy',140,330],['clock',380,60],['rm:lamp32',300,120],['shelf25',560,330]])){const a=await center(key);if(!a){console.log('no',key);continue}await drag(a,await u2c(x,y))}
 await shot(page,`hm_room2_${w}`);
 await page.click('.hm32ok');await page.waitForTimeout(600);await shot(page,`hm_room3_${w}`);
 console.log('saved',await ev("JSON.stringify(V2.hm32.room)"));
 await ev("go('park')");await page.waitForTimeout(1500);for(let k=0;k<4;k++){await clean();await ev("S.from='park';go('room')");await page.waitForTimeout(1500);if(await ev("S.screen")==='room'&&await page.$('.hm32btn'))break}console.log('screen',await ev('S.screen'));await clean();await page.waitForTimeout(300);
 console.log('after reload',await page.evaluate(()=>__ev(`JSON.stringify(__HM32.items('room').filter(i=>['toy','clock','shelf25'].includes(i.key)).map(i=>[i.key,i.get().map(v=>Math.round(v))]))`)));
 await shot(page,`hm_room4_${w}`);
 await page.click('.hm32btn');await page.waitForTimeout(400);await page.click('.hm32reset');await page.waitForTimeout(500);await page.click('.hm32ok');await page.waitForTimeout(300);
 console.log('reset',await ev("JSON.stringify(V2.hm32.room)"));
 // 客廳
 await ev("S.from='home29';go('living31')");await page.waitForTimeout(2000);await clean();await shot(page,`hm_liv0_${w}`);
 await page.click('.hm32btn');await page.waitForTimeout(500);await shot(page,`hm_liv1_${w}`);
 const lc=async key=>page.evaluate(k=>{const it=__HM32.items('liv');const i=it.findIndex(x=>x.key===k);const d=document.querySelectorAll('.hm32h')[i];if(!d)return null;const r=d.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]},key);
 const l2c=async(x,y)=>page.evaluate(([x,y])=>{const R=document.querySelector('.liv31 .l31st').getBoundingClientRect();return [R.left+x/800*R.width,R.top+y/450*R.height]},[x,y]);
 for(const [key,x,y] of (w!=='ipad'?[['sofa',120,180],['frame0',220,110],['piano',300,330]]:[['sofa',120,180],['frame0',650,120],['piano',720,330]])){const a=await lc(key);if(!a){console.log('no',key);continue}await drag(a,await l2c(x,y))}
 await shot(page,`hm_liv2_${w}`);await page.click('.hm32ok');await page.waitForTimeout(500);await shot(page,`hm_liv3_${w}`);
 console.log('liv saved',await ev("JSON.stringify(V2.hm32.liv)"));
 await ctx.close();console.log('errs',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)));await b.close()})();
