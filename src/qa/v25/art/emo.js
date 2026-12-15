// 第 1～55 章答案卡／題目圖 emoji 盤點（2026-12-03 星光工作室）：node emo.js [passes]
const L=require('../../s7/lib');const fs=require('fs');
const C0=+(process.argv[2]||1),C1=+(process.argv[3]||55),PASSES=1;
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,v2:{s3pw:1,gateTour:1}});
 const ev=c=>page.evaluate(x=>__ev(x),c);
 await ev(`(()=>{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0})()`).catch(()=>{});
 // 掃描工具放在 window
 await page.evaluate(()=>{
  const seg=new Intl.Segmenter('zh',{granularity:'grapheme'});
  const isEmo=g=>/\p{Extended_Pictographic}/u.test(g)&&(/\p{Emoji_Presentation}/u.test(g)||/️|‍/.test(g))||/^[0-9#*]️?⃣$/.test(g);
  window.__isEmo=isEmo;
  const vis=el=>{if(!el)return false;if(el.checkVisibility&&!el.checkVisibility({visibilityProperty:true}))return false;const r=el.getBoundingClientRect();return r.width>2&&r.height>2&&r.bottom>0&&r.right>0&&r.top<innerHeight&&r.left<innerWidth};
  window.__scan=(root)=>{const out={emo:[],svg:0};if(!root)return out;
   const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
   while(n=w.nextNode()){const t=n.nodeValue;if(!t||!t.trim())continue;const p=n.parentElement;if(!vis(p))continue;if(p.closest('svg'))continue;
    for(const {segment:g} of seg.segment(t))if(isEmo(g))out.emo.push(g)}
   root.querySelectorAll('svg').forEach(s=>{if(s.parentElement&&s.parentElement.closest('svg'))return;if(!vis(s))return;const r=s.getBoundingClientRect();if(r.width>=24&&r.height>=24)out.svg++});
   return out}});
 const res=[];const t0=Date.now();
 for(let pass=0;pass<PASSES;pass++)for(let c=C0-1;c<C1;c++){
  const row={c:c+1,pass,lv:[]};
  for(let l=0;l<10;l++){
   await ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.stage').forEach(x=>x.dataset.old=1);document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;S.pmode=null;setCh(${c});S.prog=10;S.diff='hard';S.usedQ=S.usedQ||[];startLevel(${l})})()`).catch(e=>console.log('start',c,l,String(e).slice(0,100)));
   for(let k=0;k<30;k++){if(await ev(`!!(S.screen==='stage'&&document.querySelector('.stage:not([data-old]) .play'))`).catch(()=>false))break;await page.waitForTimeout(100)}
   await page.waitForTimeout(150);
   const n=await ev(`(document.querySelectorAll('.overlay').forEach(o=>o.remove()),S.qs.length)`).catch(()=>0);
   const qs=[];
   for(let i=0;i<n;i++){
    const r=await page.evaluate(i=>{try{__ev(`(()=>{try{hush()}catch(e){}S.q=${i};document.querySelectorAll('.overlay').forEach(o=>o.remove());renderQ(false)})()`)}catch(e){return {err:String(e).slice(0,120)}}return null},i);
    await page.waitForTimeout(380);
    const s=await page.evaluate(()=>{const scr=__ev('S.screen');const t=__ev('S.qs[S.q]');const a=window.__scan(document.querySelector('.stage .play'));const p=window.__scan(document.querySelector('.stage .bubble'));return {t,scr,emo:a.emo,svg:a.svg,pemo:p.emo}}).catch(e=>({err:String(e).slice(0,100)}));
    if(r&&r.err)s.rerr=r.err;qs.push(s);
    if(s.scr&&s.scr!=='stage'){await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;setCh(${c});S.prog=10;startLevel(${l})})()`).catch(()=>{});await page.waitForTimeout(1200);await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`).catch(()=>{})}
   }
   row.lv.push(qs)}
  res.push(row);if(c%5===4)console.log('pass',pass,'ch',c+1,Math.round((Date.now()-t0)/1000)+'s');
  fs.writeFileSync(__dirname+`/work/emo_dyn_${C0}_${C1}.json`,JSON.stringify(res))}
 if(C0===1){ // 靜態：QUIZ 題庫
 const st=await ev(`(()=>{const o=[];QUIZ.forEach((q,k)=>{const opts=[q[2]].concat(q[3]||[]);opts.forEach((op,j)=>{if(!Array.isArray(op))return;const e=op[0];const a=String(art(e)||'');o.push({k,cat:q[0],e,lab:op[1],ok:j===0,span:/class="emoji"/.test(a),svg:/<svg/.test(a),icon:!!ICONART[e]})})});return o})()`);
 fs.writeFileSync(__dirname+'/emo_quiz.json',JSON.stringify(st));
 const meta=await ev(`CHAPTERS.map((c,i)=>({i:i+1,mix:c.mix,qs:c.levels.map(l=>l.qs)}))`);fs.writeFileSync(__dirname+'/chq.json',JSON.stringify(meta));}
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)).slice(0,20));
 await b.close()})();
