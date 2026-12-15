// FIX25 功能測試（2026-12-03 星光工作室 Starlight Studio）：node test25.js [parts]
const L=require('../../s7/lib');const parts=(process.argv[2]||'icon,bike,rocket,cash,p48').split(',');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1}),v2:{s3pw:1,gateTour:1,parkTour:1}});
 const ev=c=>page.evaluate(async x=>{const r=await __ev(x);return r},c);
 const W=ms=>page.waitForTimeout(ms);
 await ev(`(()=>{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0})()`).catch(()=>{});
 const clean=()=>ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;S.pmode=null})()`);
 if(parts.includes('icon'))console.log('icon',JSON.stringify(await ev(`(()=>{const o={};['❤️','🖤','🦕','🦄','🥽','🩳','i:s46f25hide','i:s46f25teddy','🐼'].forEach(k=>{const v=ICONART[k];o[k]=v?(String(v).match(/<svg[^>]*viewBox="([^"]+)"/)||[])[1]||'?':null});o.QI=[S46.QI['🙈'],S46.QI['🧸']];o.low=__f25low().join('');o.lab=__f25abLabel(__r26pool('en'));return o})()`)));
 if(parts.includes('bike')){for(const d of ['easy','mid','hard']){await clean();await ev(`(()=>{S.from='park';go('bike8')})()`);await W(1500);
  await page.evaluate(d=>{const o=document.querySelector('#bk8diffs [data-v="'+d+'"]');if(o)o.click();const s=document.querySelector('#bk8start');if(s)s.click()},d);await W(1500);
  for(let i=0;i<4;i++){await page.locator('#bk8tap').click({force:true}).catch(e=>console.log('tap',String(e).slice(0,80)));await W(900)}
  await W(3800);await page.screenshot({path:__dirname+'/work/bike_'+d+'.jpg',type:'jpeg'});
  console.log('bike',d,JSON.stringify(await page.evaluate(()=>{const o=__BK8.G();return {L:o.G&&o.G.letters.map(x=>x.l).join(''),f:o.G&&o.G.__f25,dom:[...document.querySelectorAll('#bk8plates text')].map(t=>t.textContent).join(''),got:document.querySelector('#bk8got').textContent}})))}}
 if(parts.includes('rocket')){await clean();await ev(`(()=>{S.from='park';go('rocket26')})()`);await W(1500);
  console.log('rocket label',await page.evaluate(()=>document.querySelector('#r26pab').textContent));
  await page.evaluate((LC)=>{document.querySelector('#r26modes .r26opt[data-v="ab"]').click();const e=document.querySelector('.r26opt[data-v="easy"]');if(e)e.click();if(LC){const R=Math.random;window.__rr=R;Math.random=()=>R()*0.49}document.querySelector('#r26go').click()},!!process.env.LC);
  const seen=new Set();for(let i=0;i<50;i++){await W(500);seen.add(await page.evaluate(()=>{const t=document.querySelector('#r26tg');return t?t.textContent:''}))}
  console.log('rocket targets',[...seen].join(' '))}
 if(parts.includes('cash')){for(const sh of ['book','toy','bakery']){await clean();await ev(`(()=>{window.__ca24shop='${sh}';S.from='park';go('cashier')})()`);await W(1200);
  await page.evaluate(()=>{const b=[...document.querySelectorAll('#screen button')].find(b=>/開始|出發/.test(b.textContent)&&b.offsetParent);if(b)b.click()});await W(1500);
  console.log('cash',sh,await page.evaluate(()=>{const r=document.querySelector('#screen .cashier');return (r&&r.dataset.p24)+' '+[...document.querySelectorAll('#screen .cfloor svg text')].map(t=>t.textContent).join('|')}))}}
 if(parts.includes('p48')){await clean();
  console.log('p48',JSON.stringify(await ev(`(async()=>{const got={},log=[];window.G25={has:id=>!!got[id],give:(id,o)=>{log.push(id+(o&&o.quiet?':quiet':''));got[id]=1;return new Promise(r=>setTimeout(r,200))}};
   setCh(47);S.prog=10;const card=document.createElement('div');document.body.appendChild(card);let fin=0;REWARD.chapter(card,()=>{fin++});
   await new Promise(r=>setTimeout(r,300));card.querySelector('#next').click();await new Promise(r=>setTimeout(r,300));const h=card.querySelector('h2').textContent;card.querySelector('#cont').click();
   await new Promise(r=>setTimeout(r,500));card.remove();const a=[log.slice(),fin,h];delete got.rm25_pool48;log.length=0;go('park');await new Promise(r=>setTimeout(r,800));a.push(log.slice());delete window.G25;return a})()`)))}
 console.log('errs',errs.filter(e=>!/promo|ERR_TUNNEL/.test(e)).slice(0,10));await b.close()})();
