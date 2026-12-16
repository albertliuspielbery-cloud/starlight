// 答案卡 emoji 盤點：QUIZ 題庫（含各模組加進來的）每個選項出現幾次 → 前 50 名，並畫出目前的圖
const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
 const r=await page.evaluate(()=>__ev(`(()=>{const seg=new Intl.Segmenter('zh',{granularity:'grapheme'});const isE=g=>/\\p{Extended_Pictographic}/u.test(g);
  const cnt={},lab={},cats={};const add=(o,c)=>{if(!o)return;const e=String(o[0]||'');if(!e)return;let ok=false;for(const {segment:g} of seg.segment(e))if(isE(g))ok=true;if(!ok)return;cnt[e]=(cnt[e]||0)+1;lab[e]=lab[e]||o[1];cats[e]=cats[e]||{};cats[e][c]=1};
  QUIZ.forEach(q=>{add(q[2],q[0]);(q[3]||[]).forEach(w=>add(w,q[0]))});
  const top=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]);return {nq:QUIZ.length,n:top.length,top:top.slice(0,80).map(e=>({e,n:cnt[e],lab:lab[e],c:Object.keys(cats[e]).length,has:!!(ICONART[e]||ICONART[e.replace(/\\uFE0F/g,'')]||ICONART[e+'\\uFE0F'])}))}})()`));
 fs.writeFileSync(__dirname+'/tmp/emo_top.json',JSON.stringify(r,null,0));console.log(r.nq,r.n,r.top.slice(0,60).map(x=>x.e+x.lab+x.n+(x.has?'':'*')).join(' '));
 const h=await page.evaluate(t=>__ev(`(()=>{const T=${JSON.stringify(t)};return T.map(x=>'<div style="display:inline-block;width:110px;text-align:center;font:13px sans-serif;margin:2px"><div style="width:84px;height:84px;margin:auto">'+art(x.e)+'</div>'+x.lab+' '+x.n+'</div>').join('')})()`),r.top.slice(0,60));
 await page.evaluate(h=>{const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff;padding:4px;overflow:hidden';d.innerHTML=h;d.querySelectorAll('svg').forEach(s=>{s.style.width='100%';s.style.height='100%'});d.querySelectorAll('.emoji').forEach(s=>s.style.fontSize='60px');document.body.appendChild(d)},h);
 await page.waitForTimeout(500);await page.screenshot({path:__dirname+'/tmp/emo_now.jpg',type:'jpeg',quality:78});await b.close()})();
