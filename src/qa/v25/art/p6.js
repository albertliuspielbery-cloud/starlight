// 示意：queue 題的動物改走 art()（只在瀏覽器裡換，不改檔案）；動手玩題等久一點看有沒有 emoji
const L=require('../../s7/lib');const fs=require('fs');const OUT=__dirname+'/work/';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),tutWard:1}),v2:{s3pw:1,gateTour:1}});
 const ev=c=>page.evaluate(x=>__ev(x),c);
 await ev(`(()=>{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0})()`).catch(()=>{});
 const start=async(c,l)=>{await ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.stage').forEach(x=>x.dataset.old=1);document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;setCh(${c-1});S.prog=10;S.diff='hard';startLevel(${l})})()`);
  for(let k=0;k<40;k++){if(await ev(`!!(S.screen==='stage'&&document.querySelector('.stage:not([data-old]) .play'))`).catch(()=>false))break;await page.waitForTimeout(100)}
  await page.waitForTimeout(900);await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`)};
 await start(3,1);
 await ev(`(()=>{Math.random=(()=>{let s=7;return()=>{s=(s*9301+49297)%233280;return s/233280}})();S.qs[0]='queue';S.q=0;renderQ(false)})()`);await page.waitForTimeout(1500);
 await page.screenshot({path:OUT+'demo_queue_now.png'});
 const n=await ev(`(()=>{let n=0;document.querySelectorAll('.stage .play .qp .emoji').forEach(s=>{const e=s.textContent;if(ICONART[e]){s.outerHTML='<span class="emoji" style="display:inline-block;width:1.15em;height:1.15em">'+ICONART[e]+'</span>';n++}});return n})()`);
 await page.waitForTimeout(500);await page.screenshot({path:OUT+'demo_queue_art.png'});console.log('replaced',n);
 // 動手玩：多等一下
 const out=[];
 for(const [c,l] of [[1,1],[5,2],[12,3],[20,4]]){await start(c,l);const qi=await ev(`S.qs.findIndex(t=>/h22/.test(t))`);if(qi<0)continue;
  await ev(`(()=>{S.q=${qi};renderQ(false)})()`);await page.waitForTimeout(2500);
  const r=await page.evaluate(()=>{const seg=new Intl.Segmenter('zh',{granularity:'grapheme'});const o=[];const w=document.createTreeWalker(document.querySelector('.stage'),NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){for(const {segment:g} of seg.segment(n.nodeValue))if(/\p{Extended_Pictographic}/u.test(g)&&(/\p{Emoji_Presentation}/u.test(g)||/️|‍/.test(g)))o.push(g)}return {t:__ev('S.qs[S.q]'),emo:o.join(''),svg:document.querySelectorAll('.stage svg').length,canvas:document.querySelectorAll('.stage canvas').length}});
  out.push(r);await page.screenshot({path:OUT+`h22_${c}.png`})}
 console.log(JSON.stringify(out));console.log(errs.filter(e=>!/promo/.test(e)).slice(0,5));await b.close()})();
