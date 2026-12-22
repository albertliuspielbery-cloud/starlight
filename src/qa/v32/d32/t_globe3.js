// 地球儀「動物的家」連玩三局（不點錯）：每局動物不同、難度往上、流星有沒有出現（flock /tmp/pw.lock）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:65,progs:Array(65).fill(10)}),errs});
 const ev=s=>page.evaluate(s=>__ev(s),s);
 await ev("S.from='park';go('globe8')");await page.waitForTimeout(3000);await page.click('#gl8find');await page.click('.gl32m[data-m="animal"]');await page.click('#gl8go');
 for(let r=0;r<3;r++){const t0=Date.now();let stars=0;
  if(r>0){await page.click('.gl32again');}
  const pool=await page.evaluate(()=>__GL32.st().pool.map(a=>a.n+'→'+a.home).join(' '));const lv=await page.evaluate(()=>__GL32.st().lv);
  for(let i=0;i<3;i++){await page.waitForFunction(()=>{const p=document.querySelector('.gl32pick:not([hidden]) .gl32pb');if(p){p.click();return false}if(document.querySelector('.gl32star'))window.__st=1;return __GL32.st()&&__GL32.st().cur&&!__GL32.st().busy},null,{timeout:30000,polling:300});
   await page.evaluate(()=>{const g=__gl8,A=__GL32.st();const H={an:[0,-75],arc:[0,84],af:[20,4],sa:[-60,-16],na:[-100,45],as:[95,40],tw:[121,23.7],au:[134,-25],nz:[172,-41]};const h=A.cur.home;const c=H[h];g.panTo(c[0],h==='an'?-60:h==='arc'?62:c[1],0);const p=g.proj(c[0],c[1]);g.tap(p.X,p.Y)});await page.waitForTimeout(500)}
  await page.waitForSelector('.gl32got .gl32again',{timeout:30000});stars=await page.evaluate(()=>window.__st?1:0);await page.evaluate(()=>window.__st=0);
  console.log('round',r+1,'lv',lv,'->',await ev('V2.gl32lv'),'|',pool,'| star',stars,'|',((Date.now()-t0)/1000).toFixed(0)+'s','|',await page.evaluate(()=>document.querySelector('.gl32gn').textContent))}
 // 小孩一直轉、不會找：提示以後把地球轉到背面，看多久會再幫忙；提示轉到一半時碰一下，還能不能點；上下拖會不會到正上方
 const shot=n=>page.screenshot({path:require('path').join(__dirname,n+'.jpg'),type:'jpeg',quality:78});
 await page.click('.gl32again');await page.waitForFunction(()=>{const p=document.querySelector('.gl32pick:not([hidden]) .gl32pb');if(p){p.click();return false}return __GL32.st()&&__GL32.st().cur&&!__GL32.st().busy},null,{timeout:30000,polling:300});
 const box=await page.evaluate(()=>{const c=document.querySelector('.gl8 canvas').getBoundingClientRect();return [c.left+__gl8.VW.cx,c.top+__gl8.VW.cy]});
 const face=()=>page.evaluate(()=>{const H={an:[0,-75],arc:[0,84],af:[20,4],sa:[-60,-16],na:[-100,45],as:[95,40],tw:[121,23.7],au:[134,-25],nz:[172,-41]};const p=__gl8.proj(...H[__GL32.st().cur.home]);return +p.z.toFixed(2)});
 const away=async()=>{for(let k=0;k<3;k++){await page.mouse.move(box[0]-120,box[1]);await page.mouse.down();await page.mouse.move(box[0]+140,box[1]+4,{steps:8});await page.mouse.up();await page.waitForTimeout(250)}};
 const T0=Date.now();let nh=0,last=T0;console.log('題目',await page.evaluate(()=>__GL32.st().cur.n+'→'+__GL32.st().cur.home));
 while(nh<4&&Date.now()-T0<95000){await page.waitForTimeout(150);const z=await page.evaluate(()=>{const A=__GL32.st();if(A&&!A.cur){const p=document.querySelector('.gl32pick:not([hidden]) .gl32pb');const r='那一下剛好點對了：找到 '+A.found.length+' 隻，下一題按鈕 '+(p?'有':'還沒');if(p)p.click();return r}return ''});if(z){console.log(z);await page.waitForTimeout(700);continue}const h=await page.evaluate(()=>__GL32.st()&&__GL32.st().hint);if(h>nh){nh=h;const t=Date.now();if(nh===2){await page.waitForTimeout(500);await page.mouse.click(box[0]+5,box[1]+90)}await page.waitForTimeout(2800);if(await page.evaluate(()=>!__GL32.st().cur)){nh--;continue}console.log(`第 ${nh} 次提示，離上一次 ${((t-last)/1000).toFixed(1)} 秒，轉過去後正對程度`,await face(),'可以點',await page.evaluate(()=>!__GL32.st().busy));if(nh===3)await shot('gl_hint3');last=t;if(nh<4)await away()}}
 for(const dy of [260,-260]){for(let k=0;k<3;k++){await page.mouse.move(box[0],box[1]-dy/2);await page.mouse.down();await page.mouse.move(box[0],box[1]+dy/2,{steps:8});await page.mouse.up();await page.waitForTimeout(300)}console.log('一直往',dy>0?'下':'上','拖，角度',await page.evaluate(()=>Math.round(__gl8.VW.phi)));if(dy>0)await shot('gl_pole')}
 await page.waitForFunction(()=>__GL32.st()&&!__GL32.st().busy,null,{timeout:9000});const b0=await page.evaluate(()=>__GL32.st().found.length);await page.evaluate(()=>{const H={an:[0,-75],arc:[0,84],af:[20,4],sa:[-60,-16],na:[-100,45],as:[95,40],tw:[121,23.7],au:[134,-25],nz:[172,-41]};const g=__gl8,h=__GL32.st().cur.home,c=H[h];g.panTo(c[0],c[1],0);const p=g.proj(...c);g.tap(p.X,p.Y)});await page.waitForTimeout(6000);console.log('最後點對',b0,'→',await page.evaluate(()=>__GL32.st()&&__GL32.st().found.length));
 if(process.env.VOICE){const V=await L.voiceDump(page);const bad=[...new Set(V.said.filter(x=>!x.ok).map(x=>x.t))];console.log('TTS',V.tts.length,'said',V.said.length,'還沒錄',bad.length)}
 await ctx.close();console.log('errs',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)));await b.close()})();
