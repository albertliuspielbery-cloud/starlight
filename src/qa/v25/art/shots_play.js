// 遊樂園小遊戲：按開始後的遊戲畫面（2026-12-03 星光工作室）
const L=require('../../s7/lib');const fs=require('fs');
const OUT=__dirname+'/work/';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,v2:{s3pw:1,gateTour:1,parkTour:1}});
 const ev=c=>page.evaluate(x=>__ev(x),c);
 await ev(`(()=>{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0})()`).catch(()=>{});
 const clean=()=>ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;S.pmode=null})()`).catch(()=>{});
 const res=[];
 for(const g of ['chef5','fossil26','rocket26','recyclesort','bike8','photo8','puzzle9','craft23','bath24','vine6','piggy5','cashier','floatsink','eact','globe8']){
  try{await clean();await ev(`(()=>{S.from='park';go('${g}')})()`);await page.waitForTimeout(2500);
   const clicked=await page.evaluate(()=>{const bs=[...document.querySelectorAll('#screen button, .overlay button')].filter(b=>b.offsetParent&&/開始|出發|開始做|開始挖|好|準備好/.test(b.textContent));const b=bs.find(b=>/開始|出發/.test(b.textContent))||bs[0];if(b){b.click();return b.textContent.trim().slice(0,10)}return ''});
   await page.waitForTimeout(3500);
   const emo=await page.evaluate(()=>{const seg=new Intl.Segmenter('zh',{granularity:'grapheme'});const out=[];const w=document.createTreeWalker(document.querySelector('#screen'),NodeFilter.SHOW_TEXT);let n;
    while(n=w.nextNode()){const p=n.parentElement;if(!p||p.closest('svg'))continue;const r=p.getBoundingClientRect();if(r.width<2||r.bottom<0||r.top>innerHeight)continue;
     for(const {segment:g} of seg.segment(n.nodeValue))if(/\p{Extended_Pictographic}/u.test(g)&&(/\p{Emoji_Presentation}/u.test(g)||/️|‍/.test(g)))out.push(g)}return out});
   res.push({g,clicked,scr:await ev('S.screen'),emo});await page.screenshot({path:OUT+`play_${g}.png`})}catch(e){console.log(g,String(e).slice(0,120))}}
 fs.writeFileSync(OUT+'play.json',JSON.stringify(res));console.log(JSON.stringify(res));
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)).slice(0,10));await b.close()})();
