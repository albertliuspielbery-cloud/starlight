// 題庫答案卡 emoji 還沒有畫的（ICONART 沒有、art() 會退回手機 emoji）
const L=require('../../s7/lib.js');const fs=require('fs');
const D=JSON.parse(fs.readFileSync(__dirname+'/../../v25/art/emo_quiz.json','utf8'));
const cnt={},lab={};D.forEach(r=>{cnt[r.e]=(cnt[r.e]||0)+1;lab[r.e]=lab[r.e]||r.lab});
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full']});
 const keys=Object.keys(cnt);
 const miss=await page.evaluate(k=>__ev(`(()=>{const K=${JSON.stringify(k)};const has=e=>!!(ICONART[e]||ICONART[e.replace(/\\uFE0F/g,'')]||ICONART[e+'\\uFE0F']);
   const viaArt=e=>{try{const s=art(e);return /<svg/.test(s)}catch(x){return false}};return K.filter(e=>!has(e)&&!viaArt(e))})()`),keys);
 const out=miss.map(e=>({e,n:cnt[e],lab:lab[e]})).sort((a,b)=>b.n-a.n);
 fs.writeFileSync(__dirname+'/emo_missing.json',JSON.stringify(out));console.log(out.length,out.slice(0,60).map(x=>x.e+x.lab+x.n).join(' '));await b.close()})();
