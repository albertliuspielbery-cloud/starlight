// 地球儀「動物的家」：選單→出發→答錯一次→三題都答對→貼紙（flock /tmp/pw.lock）
const L=require('./lib.js');const path=require('path');
const VP={ipad:{width:1180,height:820},phone:{width:390,height:844},land:{width:844,height:390}};
(async()=>{const b=await L.chromium.launch();const errs=[];const which=(process.argv[2]||'ipad').split(',');
 for(const w of which){const vp=VP[w];
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],vp,save:L.save40('princess',{chDone:65,progs:Array(65).fill(10)}),errs});
 const ev=s=>page.evaluate(s=>__ev(s),s);
 await ev("S.from='park';go('globe8')");await page.waitForTimeout(3500);
 await page.click('#gl8find');await page.waitForTimeout(500);
 await page.click('.gl32m[data-m="animal"]');await page.waitForTimeout(400);
 await page.screenshot({path:path.join(__dirname,'shots',`gl_menu_${w}.jpg`),type:'jpeg',quality:80});
 await page.click('#gl8go');
 await page.waitForSelector('.gl32pick:not([hidden]) .gl32pb',{timeout:10000});await page.waitForTimeout(600);await page.screenshot({path:path.join(__dirname,'shots',`gl_pick_${w}.jpg`),type:'jpeg',quality:80});await page.click('.gl32pb');
 await page.waitForFunction(()=>window.__GL32&&__GL32.st()&&__GL32.st().cur&&!__GL32.st().busy,null,{timeout:20000});
 await page.waitForTimeout(800);
 await page.screenshot({path:path.join(__dirname,'shots',`gl_q1_${w}.jpg`),type:'jpeg',quality:80});
 const tapHome=async(wrong)=>{return page.evaluate(([wrong])=>{const g=__gl8,A=__GL32.st();const H={an:[0,-75],arc:[0,84],af:[20,4],sa:[-60,-16],na:[-100,45],as:[95,40],tw:[121,23.7],au:[134,-25],nz:[172,-41]};
   const h=A.cur.home;let c=H[h];if(wrong){c=[-150,0]}g.panTo(c[0],h==='an'&&!wrong?-60:h==='arc'&&!wrong?62:c[1],0);const p=g.proj(c[0],c[1]);g.tap(p.X,p.Y);return {h,X:p.X,Y:p.Y,z:p.z,miss:A.miss}},[wrong])};
 console.log(w,'wrong',JSON.stringify(await tapHome(true)));await page.waitForTimeout(1500);
 for(let i=0;i<3;i++){await page.waitForFunction(()=>{const p=document.querySelector('.gl32pick:not([hidden]) .gl32pb');if(p){p.click();return false}return __GL32.st()&&__GL32.st().cur&&!__GL32.st().busy},null,{timeout:25000,polling:400});await page.waitForTimeout(300);
  const r=await tapHome(false);console.log(w,'q',i,JSON.stringify(r));await page.waitForTimeout(i===0?700:400);
  if(i===2)await page.screenshot({path:path.join(__dirname,'shots',`gl_fly3_${w}.jpg`),type:'jpeg',quality:80});
  if(i===0)await page.screenshot({path:path.join(__dirname,'shots',`gl_fly_${w}.jpg`),type:'jpeg',quality:80});
  await page.waitForTimeout(1500);if(i===0)await page.screenshot({path:path.join(__dirname,'shots',`gl_wave_${w}.jpg`),type:'jpeg',quality:80});}
 await page.waitForSelector('.gl32got',{timeout:20000});await page.waitForTimeout(700);
 await page.screenshot({path:path.join(__dirname,'shots',`gl_end_${w}.jpg`),type:'jpeg',quality:80});
 console.log(w,'lv',await ev('V2.gl32lv'),'keep',await ev("JSON.stringify(KEEP29.list('globe32').map(x=>[x.id,x.name,x.svg.length]))"),'mode',await ev("__gl8.GS.mode"));
 await ctx.close()}
 console.log('errs',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)));await b.close()})();
