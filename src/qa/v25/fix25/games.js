const L=require('../../s7/lib');const VP=process.argv[2]==='phone'?{width:390,height:844}:{width:1180,height:820};const SUF=process.argv[2]==='phone'?'_ph':'';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:VP,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1}),v2:{s3pw:1,gateTour:1,parkTour:1}});
 const ev=c=>page.evaluate(x=>__ev(x),c);const W=ms=>page.waitForTimeout(ms);
 await ev(`(()=>{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0})()`).catch(()=>{});
 for(const g of ['chef5','fossil26','piggy5','puzzle9','eact','craft23','cashier','rocket26']){const n0=errs.length;
  await ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;S.from='park';go('${g}')})()`);await W(1800);
  await page.evaluate(()=>{const b=[...document.querySelectorAll('#screen button')].find(b=>/開始|出發|第 ?1 ?級/.test(b.textContent)&&b.offsetParent);if(b)b.click()});await W(3000);
  const st=await page.evaluate(()=>{const h=document.querySelector('#screen .f25bgon');const sc=document.querySelector('#screen');const fr=sc.firstElementChild;const r=fr.getBoundingClientRect();
   const over=[...sc.querySelectorAll('button')].filter(b=>{const q=b.getBoundingClientRect();return q.width>0&&(q.right>innerWidth+1||q.left<-1)}).length;return {bg:!!h&&/data:image/.test(getComputedStyle(h).backgroundImage),over}});
  if(SUF)await page.screenshot({path:__dirname+'/work/g_'+g+SUF+'.jpg',type:'jpeg',quality:70});
  console.log(g,JSON.stringify(st),errs.length>n0?errs.slice(n0):'ok')}
 // 第 46 章大冒險
 await ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;S.pmode=null;setCh(45);S.prog=10;startLevel(9)})()`);await W(2500);
 await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);
 for(let i=0;i<12;i++){const e=await page.evaluate(()=>{const seg=new Intl.Segmenter('zh',{granularity:'grapheme'});const out=[];const w=document.createTreeWalker(document.querySelector('#screen'),NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const p=n.parentElement;if(!p||!p.offsetParent&&!p.closest('svg'))continue;for(const {segment:g} of seg.segment(n.nodeValue))if(/\p{Extended_Pictographic}/u.test(g)&&/\p{Emoji_Presentation}|️/u.test(g))out.push(g)}return out.join('')+' q='+(window.S?'':'')});
  const q=await ev(`S.qs[S.q]+' '+(document.querySelector('.q8ois')?'ois':'')`);if(i%3===0)console.log('q46',q,e);
  // 點第一個選項往下走
  await page.evaluate(()=>{const b=[...document.querySelectorAll('#screen .stage button, #screen .stage [role=button], #screen .stage .q8opt')].find(b=>b.offsetParent&&!/p88back/.test(b.className));if(b)b.click()});await W(1500)}
 console.log('errs',errs.filter(e=>!/promo|ERR_TUNNEL/.test(e)).slice(0,10));await b.close()})();
