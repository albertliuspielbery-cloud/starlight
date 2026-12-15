const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
const r=await page.evaluate(()=>__ev(`(()=>{const out=[];for(let c=20;c<40;c++){const C=CHAPTERS[c];out.push({c:c+1,name:C.name||C.title,bg:C.bg,lv:(C.levels||[]).map((L,i)=>({i:i+1,n:L.name||L.title,h:L.helper,qs:(L.qs||[]).filter(q=>/:h22:u/.test(String(q)))}))})}
const keys=['cow','owl','bee','penguin','pigeon','robot','rover','flyingsquirrel','pangolin','polarbear','dongdong','leopardcat','sheep','bunny43','dogcorgi','sloth','ladybug','salmon','dogshiba','monkey'];
return {ch:out,an:keys.map(k=>k+':'+!!AN[k]+':'+!!(typeof ICONART!=='undefined'&&ICONART[k])),chbg:Object.keys(CHBG).join(' ')}})()`));
fs.writeFileSync('dump.json',JSON.stringify(r,null,1));console.log(r.an.join(' '));console.log(errs.join('\n'));await b.close()})();
