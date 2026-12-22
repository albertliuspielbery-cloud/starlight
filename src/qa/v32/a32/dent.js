// 小牙醫刷刷牙（A32 2026-12-22）：MODES=brush,germ,count SEA=1 VP=phone|phoneL DIFF=hard SHOT=1
const L=require('../../s7/lib.js');
const VPS={phone:{width:390,height:844},phoneL:{width:844,height:390}};const VP=VPS[process.env.VP]||{width:1180,height:820};const SFX=process.env.VP?'_'+process.env.VP.replace('phone','ph'):'';
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:VP,ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),diff:process.env.DIFF||'mid',sound:true})});
page.on('pageerror',e=>console.log('STACK',(e.stack||'').slice(0,600)));
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const SH=!!process.env.SHOT;const tag=(process.env.SEA?'sea_':'')+(process.env.DIFF||'mid')+SFX;
const shot=n=>SH?page.screenshot({path:`shots/d_${n}_${tag}.jpg`,type:'jpeg',quality:74}):0;
console.log('init',await ev(`JSON.stringify({err:window.__dt32err||window.__shop12err||'',scr:typeof SCREENS.dent32,sea:!!(BIG31.SHOP.dent32_sea),g22:G22.SCR.dent32,cab:(window.__H29GROUPS||[]).map(g=>g.id).join(',')})`));
if(process.env.SEA){await ev(`BIG31.own('dent32_sea');V2.dt32v='sea';save2()`)}
// 遊樂園卡片
await ev(`go('park')`);await W(1500);console.log('park card',await ev(`(()=>{const c=document.querySelector('.pcard[data-k="dent32"]');return c?c.textContent.slice(0,30)+' lock='+c.classList.contains('lockd'):'none'})()`));
for(const mode of (process.env.MODES||'brush,germ,count').split(',')){
 await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('dent32')`);await W(1500);
 if(mode===((process.env.MODES||'brush').split(',')[0]))await shot('menu');
 await ev(`(()=>{const o=document.querySelector('.gc9opt[data-v="${mode}"]');if(o)o.click();const g=document.querySelector('#gc9go');if(g)g.click()})()`);await W(1100);
 await shot(mode+'_chair');await W(1500);
 let closeShot=false,brushed=false,cntShot=false,evShot=false,mirShot=false,benchShot=false;
 for(let k=0;k<160;k++){await W(450);
  const st=await ev(`JSON.stringify({end:!!document.querySelector('.dt32end'),cu:!!document.querySelector('.dt32cu'),gm:document.querySelectorAll('.dt32gm:not(.pop)').length,nb:document.querySelectorAll('.dt32nb').length,hand:!!document.querySelector('.dt32hand'),pz:!!document.querySelector('.dt32pz'),chk:!!document.querySelector('.dt32chk'),cur:window.__dt32state&&__dt32state().cur})`);
  const s=JSON.parse(st);if(s.end)break;
  if((s.hand||s.pz||s.chk)&&!evShot){evShot=true;await W(500);await shot(mode+'_event')}
  if(s.cu&&s.gm&&!closeShot){closeShot=true;await W(600);await shot(mode+'_close')}
  if(s.cu&&s.gm&&!brushed&&mode!=='germ'){brushed=true;// 真的用滑鼠來回刷第一隻細菌
   const n0=await ev(`document.querySelectorAll('.dt32gm:not(.pop)').length`);
   for(let a=0;a<4;a++){const bx=await page.evaluate(()=>{const g=document.querySelector('.dt32gm:not(.pop)');if(!g)return null;const r=g.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]});if(!bx)break;
    await page.mouse.move(bx[0]-30,bx[1]);await page.mouse.down();for(let j=0;j<4;j++){await page.mouse.move(bx[0]+30,bx[1],{steps:4});await page.mouse.move(bx[0]-30,bx[1],{steps:4})}
    if(a===0)await shot(mode+'_brush');await page.mouse.up();await W(200);if(await ev(`document.querySelectorAll('.dt32gm:not(.pop)').length`)<n0)break}await W(300);console.log(mode,'drag 刷掉:',n0-await ev(`document.querySelectorAll('.dt32gm:not(.pop)').length`))}
  if(!benchShot&&await ev(`!!document.querySelector('.dt32bench.on')`)){benchShot=true;await shot(mode+'_bench')}
  if(!mirShot&&await ev(`!!document.querySelector('.dt32mir.in')`)){mirShot=true;await W(300);await shot(mode+'_mirror')}
  if(s.nb&&!cntShot){cntShot=true;await W(400);await shot(mode+'_count')}
  if(s.cur)await ev(`window.__dt32auto&&__dt32auto()`)}
 await W(1200);await shot(mode+'_end');
 console.log(mode,'end:',await ev(`JSON.stringify({end:!!document.querySelector('.dt32end'),st:KEEP29.count('dent32'),gems:S.wallet,day:V2.dent32Day||''})`));}
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('dent32')`);await W(1200);await ev(`document.querySelector('#dt32book').click()`);await W(1500);console.log('book',await ev(`JSON.stringify({ov:document.querySelectorAll('.overlay').length,card:!!document.querySelector('.dt32book'),r:(()=>{const c=document.querySelector('.dt32book');if(!c)return 0;const r=c.getBoundingClientRect();return [r.left|0,r.top|0,r.width|0,r.height|0,getComputedStyle(c.closest('.overlay')).zIndex]})()})`));await shot('book');
await require('./vchk.js')(page,'dent.js');console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
