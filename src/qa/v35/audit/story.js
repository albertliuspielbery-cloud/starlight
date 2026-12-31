// 每章故事一頁一頁拍：node story.js <輸出> <章,章> [裝置] [hero] [欄] [寬]
const R=require('/home/claude/w/s7/qa/v34/fin/r2.js');const fs=require('fs');const {execFileSync}=require('child_process');
(async()=>{const [out,chs,dev='a',hero='princess',cols='8',cw='300']=process.argv.slice(2);const b=await R.launch();const p=await R.open(b,dev,{hero,tod:'day',scale:1,v2:{festAutoOff:true}});await R.w(p,700);const files=[];
for(const c of chs.split(',').map(Number)){await R.ev(p,`(()=>{document.querySelectorAll('.overlay').forEach(x=>x.remove());hush();going=false;setCh(${c-1});go('story')})()`);await R.w(p,1500);
 for(let i=0;i<14;i++){const sc=await R.ev(p,'S.screen');if(!/^story/.test(sc))break;const f=`/tmp/cz/aud/t/${out}_${c}_${i}.png`;await p.screenshot({path:f});files.push([c+'-'+(i+1),f]);
  const ok=await p.evaluate(()=>{const v=[...document.querySelectorAll('#screen button')].filter(b=>b.getBoundingClientRect().width>4&&!b.disabled);const e=document.querySelector('#nx,#next,#snext')||v.find(b=>/下一頁|繼續|出發|▶|➜|→/.test((b.textContent||'')+(b.getAttribute('aria-label')||'')));if(e){e.click();return e.id||e.className||1}return v.map(b=>(b.id||b.className)+':'+(b.getAttribute('aria-label')||b.textContent).trim().slice(0,10)).join('|')});if(i===0)console.log(c,ok);await R.w(p,1100)}
 if(p.errs.length){console.log(c,p.errs[0].slice(0,160));p.errs.length=0}}
await b.close();fs.writeFileSync(`/tmp/cz/aud/t/${out}.json`,JSON.stringify(files));execFileSync('python3',['/tmp/cz/aud/tsheet.py',`/tmp/cz/aud/t/${out}.json`,`/tmp/cz/aud/rv/${out}`,cols,cw],{stdio:'inherit'})})()
