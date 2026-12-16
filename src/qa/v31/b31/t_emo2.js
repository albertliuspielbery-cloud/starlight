// 會退回手機 emoji 的盤點：原始碼裡所有 emoji（tmp/emo_src.json）＋ QUIZ 題庫選項，逐一用 art() 看有沒有圖；沒有的照出現次數排
const L=require('../../s7/lib.js');const fs=require('fs');
const SRC=JSON.parse(fs.readFileSync(__dirname+'/tmp/emo_src.json','utf8'));
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
 const keys=SRC.cnt.map(x=>x[0]);
 const r=await page.evaluate(k=>__ev(`(()=>{const K=${JSON.stringify(k)};const seg=new Intl.Segmenter('zh',{granularity:'grapheme'});
  const has=e=>{try{if(ICONART[e]||ICONART[e.replace(/\\uFE0F/g,'')]||ICONART[e+'\\uFE0F'])return true;const s=art(e);return /<svg/.test(s)}catch(x){return false}};
  const isE=g=>/\\p{Extended_Pictographic}/u.test(g)&&(/\\p{Emoji_Presentation}/u.test(g)||/\\uFE0F|\\u200D/.test(g));
  const q={};QUIZ.forEach(x=>{[x[2]].concat(x[3]||[]).forEach(o=>{if(!o)return;for(const {segment:g} of seg.segment(String(o[0]||'')))if(isE(g)){q[g]=q[g]||{n:0,lab:o[1]};q[g].n++}})});
  return {src:K.filter(e=>isE(e)&&!has(e)),quiz:Object.keys(q).filter(e=>!has(e)).map(e=>[e,q[e].n,q[e].lab]),nIcon:Object.keys(ICONART).length}})()`),keys);
 fs.writeFileSync(__dirname+'/tmp/emo_miss.json',JSON.stringify(r));
 const per=SRC.per;const cnt=Object.fromEntries(SRC.cnt);
 console.log('ICONART',r.nIcon,'src miss',r.src.length,'quiz miss',r.quiz.length);
 console.log(r.src.map(e=>e+cnt[e]+':'+Object.keys(per[e]).slice(0,3).join('/')).slice(0,200).join('  '));
 console.log('quiz',r.quiz.map(x=>x.join('')).join(' '));await b.close()})();
