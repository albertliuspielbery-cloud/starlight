// 證據截圖：暗紗實驗、地圖白紗、答案卡 emoji、口訣卡、其他畫面（2026-12-03 星光工作室）
const L=require('../../s7/lib');const fs=require('fs');
const OUT=__dirname+'/work/';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,v2:{s3pw:1,gateTour:1,parkTour:1}});
 const ev=c=>page.evaluate(x=>__ev(x),c);
 await ev(`(()=>{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0})()`).catch(()=>{});
 const clean=()=>ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;S.pmode=null})()`).catch(()=>{});
 const noGift=()=>page.evaluate(()=>{const els=[...document.querySelectorAll('body *')].filter(e=>/遊樂園有新東西/.test(e.textContent)&&e.children.length);
   let rm=0;els.forEach(e=>{let x=e;while(x.parentElement&&x.parentElement!==document.body&&!/^(screen)$/.test(x.parentElement.id)&&/遊樂園有新東西/.test(x.parentElement.textContent)&&x.parentElement.getBoundingClientRect().width<innerWidth*0.98)x=x.parentElement;
    const cs=getComputedStyle(x);if(x.isConnected&&x.id!=='screen'){x.remove();rm++}});
   document.querySelectorAll('.g22pop,.g22ov,[class*="gpop"]').forEach(e=>e.remove());return rm});
 const start=async(c,l)=>{await ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.stage').forEach(x=>x.dataset.old=1);document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;S.pmode=null;setCh(${c-1});S.prog=10;S.diff='hard';startLevel(${l})})()`);
  for(let k=0;k<40;k++){if(await ev(`!!(S.screen==='stage'&&document.querySelector('.stage:not([data-old]) .play'))`).catch(()=>false))break;await page.waitForTimeout(100)}
  await page.waitForTimeout(900);await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`)};
 const T=async(n,f)=>{try{await f()}catch(e){console.log('FAIL',n,String(e).slice(0,200))}};
 // A. 暗紗：現在 vs 加 day（只在瀏覽器裡切 class，不改檔案）
 if(process.env.PART!=='CD')for(const c of [33,41,43,53])await T('veil'+c,async()=>{await start(c,0);const qi=await ev(`Math.max(0,S.qs.findIndex(t=>/^quiz/.test(t)))`);
  await ev(`(()=>{S.q=${qi};renderQ(false)})()`);await page.waitForTimeout(1500);await page.screenshot({path:OUT+`veil_${c}_now.png`});
  await ev(`document.querySelector('.stage>.rd40sbg').classList.add('day')`);await page.waitForTimeout(300);await page.screenshot({path:OUT+`veil_${c}_day.png`})});
 // B. 地圖白紗、大地圖
 if(process.env.PART!=='CD')for(const c of [21,22,24,25,41])await T('map'+c,async()=>{await clean();await ev(`(()=>{setCh(${c-1});S.prog=10;go('map')})()`);await page.waitForTimeout(1800);await clean();await noGift();await page.waitForTimeout(400);await page.screenshot({path:OUT+`mapc_${c}.png`})});
 if(process.env.PART!=='CD')await T('world',async()=>{await clean();await ev(`go('world')`);await page.waitForTimeout(2200);await noGift();await page.waitForTimeout(300);await page.screenshot({path:OUT+`worldc_0.png`});
  await page.evaluate(()=>{const el=[...document.querySelectorAll('#screen *')].find(e=>e.scrollHeight>e.clientHeight+200&&/(auto|scroll)/.test(getComputedStyle(e).overflowY));if(el)el.scrollTop=el.scrollHeight});await page.waitForTimeout(500);await noGift();await page.screenshot({path:OUT+`worldc_1.png`})});
 // C. 答案卡：指定題目
 const force=async(c,cat,re,name)=>T(name,async()=>{await start(c,0);
  const k=await ev(`QUIZ.findIndex(q=>q[0]==='${cat}'&&${re}.test(q[1]))`);
  for(let t=0;t<8;t++){await ev(`(()=>{S.usedQ=QUIZ.map((q,i)=>i).filter(i=>QUIZ[i][0]==='${cat}'&&i!==${k});S.qs[0]='quiz:${cat}';S.q=0;renderQ(false)})()`);await page.waitForTimeout(900);
   const ok=await ev(`!!document.querySelector('.stage .play')&&document.querySelector('.stage .bubble').textContent.includes(QUIZ[${k}][1].slice(0,6))`);if(ok)break}
  await page.waitForTimeout(800);await page.screenshot({path:OUT+`card_${name}.png`})});
 await force(37,'昆蟲','/螞蟻排成/','c37_dance');
 await force(13,'世界','/獨角獸|.*/','c13_world');
 await T('queue',async()=>{await start(3,1);await ev(`(()=>{S.qs[0]='queue';S.q=0;renderQ(false)})()`);await page.waitForTimeout(1200);await page.screenshot({path:OUT+`card_c03_queue.png`});
  await ev(`(()=>{S.qs[1]='share';S.q=1;renderQ(false)})()`);await page.waitForTimeout(1200);await page.screenshot({path:OUT+`card_c03_share.png`})});
 await T('mnemo',async()=>{await start(2,0);await ev(`(()=>{S.qs[0]='letter';S.q=0;renderQ(false)})()`);await page.waitForTimeout(1000);await ev(`showMnemo('Q')`);await page.waitForTimeout(700);await page.screenshot({path:OUT+`card_mnemoQ.png`});
  await ev(`showMnemo('ㄅ')`);await page.waitForTimeout(700);await page.screenshot({path:OUT+`card_mnemoB.png`})});
 // 世界題：列出含 🦄 的題目
 console.log(await ev(`QUIZ.filter(q=>JSON.stringify(q).includes('🦄')).map(q=>q[1]).join(' | ')`));
 // D. 其他畫面
 for(const g of ['rest','limit','guide','finale','dex','coloring','chapters'])await T(g,async()=>{await clean();await ev(`go('${g}')`);await page.waitForTimeout(2500);await noGift();await page.screenshot({path:OUT+`x_${g}.png`})});
 await T('parktab',async()=>{await clean();await ev(`go('park')`);await page.waitForTimeout(2000);await page.evaluate(()=>{const b=[...document.querySelectorAll('#screen *')].find(e=>e.children.length<4&&/^小遊戲$/.test(e.textContent.trim()));(b&&(b.closest('button,[role=button],.gzcard,a')||b)).click()});await page.waitForTimeout(2000);await page.screenshot({path:OUT+`x_parkgames.png`});
  await page.evaluate(()=>{const el=[...document.querySelectorAll('#screen *')].find(e=>e.scrollHeight>e.clientHeight+100&&/(auto|scroll)/.test(getComputedStyle(e).overflowY));if(el)el.scrollTop=el.scrollHeight});await page.waitForTimeout(800);await page.screenshot({path:OUT+`x_parkgames2.png`})});
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)).slice(0,10));await b.close()})();
