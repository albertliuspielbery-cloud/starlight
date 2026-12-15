// 去看看小修：擺飾架發亮時，「房間有新東西！」卡延後出現（2026-12-03 星光工作室）
const L=require('../../s7/lib.js');const OUT=__dirname+'/';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],save:L.save40('princess',{chDone:55,progs:Array(55).fill(10)}),errs});
 const ev=(f,a)=>page.evaluate(f,a);const W=ms=>page.waitForTimeout(ms);
 console.log('G25 keys',await ev(()=>Object.keys(window.G25||{}).join(',')));
 const ok=await ev(()=>__ev(`(()=>{try{const id='rm25_rainbow';const s=G25.st();s.got[id]=s.got[id]||Date.now();save2();V2[RNK()]=['測試小熊'];save2();return H25.showRoomItem(id)}catch(e){return 'ERR '+e.message}})()`));
 console.log('showRoomItem',ok);
 const log=[];for(let t=0;t<9000;t+=500){await W(500);log.push(await ev(()=>({t:0,glow:!!document.querySelector('.h25glow'),card:!![...document.querySelectorAll('.overlay')].find(o=>o.innerHTML.includes('房間有新東西'))})));
  if(t===1500)await page.screenshot({path:OUT+'visit_glow.jpg',type:'jpeg',quality:75})}
 console.log(log.map((x,i)=>`${(i+1)*0.5}s:${x.glow?'G':'-'}${x.card?'C':'-'}`).join(' '));
 console.log('errs',errs.filter(e=>!/promo\.json|Failed to load resource/.test(e)).join('\n')||'none');await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
