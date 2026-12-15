// 22 個遊樂園項目：大門→卡片→選單→開始→亂點一段→回遊樂園（2026-12-05 星光工作室）
const L=require('./lib29');
const ALL='dance,idolstage,r99stage,eact,cashier,floatsink,postgame,recyclesort,farm,rocket26,fossil26,piggy5,chef5,vine6,bike8,photo8,puzzle9,coloring,room,bath24,craft23,pethouse'.split(',');
const G=(process.env.G||ALL.join(',')).split(','),HERO=process.env.HERO||'princess',LITE=process.env.LITE==='1',PLAY=+(process.env.PLAY||12000);
const vp=process.env.VP==='phone'?{width:390,height:844}:{width:1180,height:820};
(async()=>{const b=await L.chromium.launch();
 const {page:p}=await L.open(b,{hero:HERO,vp});
 await p.addInitScript(()=>{});
 await p.evaluate(()=>{window.__tts=0;try{speechSynthesis.speak=function(){window.__tts++}}catch(e){}});
 const vres={};p.on('response',r=>{const u=r.url();if(/\/voice\//.test(u)){vres[r.status()]=(vres[r.status()]||0)+1}});
 if(!LITE)await L.nolite(p);else await L.ev(p,`(()=>{S.lite=true;document.body.classList.add('lite')})()`);
 const out=[];
 for(const g of G){p.errs.length=0;const rec={g};
  try{
  await L.clean(p);await L.ev(p,"go('park')");await p.waitForTimeout(1800);await L.clean(p);
  let ok='nocard';
  for(const z of ['games','home','story','practice']){
   await p.evaluate(z=>{const t=[...document.querySelectorAll('.gzt')].find(e=>(e.dataset.z||e.dataset.k)===z);t&&t.click()},z);await p.waitForTimeout(900);
   ok=await p.evaluate(g=>{const c=[...document.querySelectorAll('.pcard[data-k="'+g+'"]')].find(e=>e.offsetParent);if(!c)return 'nocard';c.scrollIntoView();c.click();return 'ok'},g);
   if(ok==='ok'){rec.zone=z;break}
   await L.ev(p,"go('park')");await p.waitForTimeout(1200);await L.clean(p)}
  rec.card=ok;await p.waitForTimeout(800);
  if(await L.ev(p,'S.screen')==='park'){await p.evaluate(g=>{const c=[...document.querySelectorAll('.pcard[data-k="'+g+'"]')].find(e=>e.offsetParent);c&&c.click()},g)}
  await p.waitForTimeout(2200);rec.s0=await L.ev(p,'S.screen');
  // 選單：點第一張大卡、再點開始
  for(let i=0;i<3;i++){const r=await p.evaluate(()=>{const vis=e=>e&&e.offsetParent&&e.getBoundingClientRect().width>0;
    const cards=[...document.querySelectorAll('.gb9card,.gc9mc,.vn29card,.r29card,.ph9card,.w29opt,.ch5opt,.overlay .card button')].filter(vis);
    const go=[...document.querySelectorAll('button')].filter(x=>vis(x)&&/開始|出發|GO|好了|好！|^好$/.test(x.textContent.trim()));
    if(cards.length&&!cards.some(c=>c.classList.contains('sel')||c.classList.contains('on'))){cards[0].click();return 'card:'+cards[0].className}
    if(go.length){go[0].click();return 'go:'+go[0].textContent.trim().slice(0,6)}
    const ov=[...document.querySelectorAll('.overlay button')].filter(vis);if(ov.length){ov[0].click();return 'ov:'+ov[0].textContent.trim().slice(0,6)}return ''});
   if(!r)break;(rec.menu=rec.menu||[]).push(r);await p.waitForTimeout(900)}
  await p.waitForTimeout(1200);
  if(process.env.SHOT)await L.shot(p,`sw_${HERO}_${process.env.VP||'pad'}_${g}_a`);
  // 亂點一段
  const t0=Date.now();let n=0,end=false;
  while(Date.now()-t0<PLAY){
   end=await p.evaluate(()=>[...document.querySelectorAll('button')].some(x=>x.offsetParent&&/再玩一次/.test(x.textContent)));if(end)break;
   const pt=await p.evaluate(()=>{const vis=e=>{if(!e||!e.offsetParent&&getComputedStyle(e).position!=='fixed')return false;const r=e.getBoundingClientRect();return r.width>8&&r.height>8&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth};
     const bad=e=>e.closest('.p88back,#p88b,.p88b,[class*=gear],[class*=set],.navbar,#hud')||/回|家長|設定|離開|相簿|再聽|喇叭/.test((e.textContent||'')+(e.getAttribute('aria-label')||''));
     const els=[...document.querySelectorAll('#screen button,#screen [data-k],#screen [data-v],#screen [data-n],#screen .ch5opt,#screen [onclick],.overlay button')].filter(e=>vis(e)&&!bad(e));
     if(!els.length||Math.random()<0.25){const sc=document.querySelector('#screen').getBoundingClientRect();return {x:sc.left+sc.width*(0.2+Math.random()*0.6),y:sc.top+sc.height*(0.3+Math.random()*0.5),drag:true}}
     const e=els[Math.floor(Math.random()*els.length)],r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}});
   if(pt.drag){await p.mouse.move(pt.x,pt.y);await p.mouse.down();await p.mouse.move(pt.x+60,pt.y+30,{steps:5});await p.mouse.move(pt.x+20,pt.y+70,{steps:5});await p.mouse.up()}
   else await p.mouse.click(pt.x,pt.y);n++;await p.waitForTimeout(450)}
  rec.taps=n;rec.end=end;rec.s1=await L.ev(p,'S.screen');
  if(process.env.SHOT)await L.shot(p,`sw_${HERO}_${process.env.VP||'pad'}_${g}_b`);
  // 回遊樂園：結束卡就按回遊樂園，不然按共用返回
  await L.ev(p,`(()=>{try{hush()}catch(e){}})()`);
  const how=await p.evaluate(()=>{const vis=e=>e&&e.offsetParent;const e1=[...document.querySelectorAll('button')].find(x=>vis(x)&&/回遊樂園/.test(x.textContent));if(e1){e1.click();return 'end-btn'}
    const bk=[...document.querySelectorAll('.p88back')].find(vis)||document.querySelector('#p88b,.p88b');if(bk){bk.click();return 'back:'+bk.className.slice(0,20)}return 'none'});
  await p.waitForTimeout(1600);
  // 有確認框（例如「要離開嗎」）就按第一個
  let s2=await L.ev(p,'S.screen');if(s2!=='park'){const c=await p.evaluate(()=>{const b=[...document.querySelectorAll('.overlay button')].find(x=>x.offsetParent&&/回|離開|好|是/.test(x.textContent));if(b){b.click();return b.textContent.trim()}return ''});if(c){rec.confirm=c;await p.waitForTimeout(1400);s2=await L.ev(p,'S.screen')}}
  rec.back=how;rec.s2=s2;
  }catch(e){rec.exc=e.message.slice(0,120)}
  rec.errs=L.fe(p.errs).slice(0,3);out.push(rec);
  console.log(JSON.stringify(rec))}
 console.log('TTS',await p.evaluate(()=>window.__tts),'voice',JSON.stringify(vres),'keep',await L.ev(p,`JSON.stringify(window.KEEP29?KEEP29.list().map(x=>x.cat+':'+x.id):null)`));
 await b.close()})();
