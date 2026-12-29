const L=require('/home/claude/w/s7/qa/v33/shots33/lib');(async()=>{const b=await L.chromium.launch();const O='/home/claude/w/s7/qa/v34/main/';
for(const [hero,dev] of [['princess','ipad'],['prince','iphone']]){const p=await L.open(b,{dev,hero,owned:['full'],save:L.save55(hero,{look:{dress:hero==='prince'?'b_basic':'basic',pet:'unicorn'},progs:Array(75).fill(10),ch:5,chDone:75}),scale:.6});await L.clean(p);
 for(const m of ['hook','open','full']){await L.ev(p,`(()=>{hush();going=false;S.ch=5;go('story19',{mode:'${m}',c:5})})()`);await p.waitForTimeout(1500);console.log(hero,m,await p.evaluate(()=>document.querySelectorAll('.c36five .actors>.st33i').length+' '+(document.querySelector('#screen').innerText||'').replace(/\s+/g,' ').slice(0,80)));if(await p.evaluate(()=>!!document.querySelector('.c36five')))await p.screenshot({path:O+`c6b_${hero}.png`})}
 console.log('錯誤',p.errs.slice(0,4).join('|')||'沒有');await p.close()}
await b.close()})()
