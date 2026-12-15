// 第十季冒煙測試：接上了沒、每一種新題型出題＋自動作答（不截圖）
const L=require('../../s7/lib.js');const {chromium}=require('playwright');
const CODES=process.argv.slice(2).length?process.argv.slice(2):['quiz:亞洲鄰居','flag30:n:tw|jp|vn','flag30:vn|th','flag30:diff:au-nz','hello30:vn|th|jp','shape30:vn|jp|in|th','same30:auto','same30:heavy','chart30:post','chart30:cont','ear30:ㄣㄥ','pin30:ㄧㄚ|ㄨㄚ','pin30:ㄒㄧㄠˇ|ㄏㄨㄚ','pin30:sp:ㄧㄠ|ㄨㄛ|ㄩㄝ','pin9:ㄕㄢ|ㄈㄢˋ','pass30:vn','pass30:gb','write:ㄢ:1','write:ㄣ:3','write:ㄧㄠ:2','write:t:1','write:u:1','R:u|v:3','quest30:56','quest30:57','quest30:58','quest30:59','quest30:60','money8:60','tall9:river','low8:u|n|v','case8:W|X|V'];
(async()=>{const b=await chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10).concat([0,0,0,0,0])})});
const logs=[];page.on('console',m=>{const t=m.text();if(/s10|n30a|types10|write10|hw30|art30|pass30/i.test(t))logs.push(t.slice(0,200))});
const info=await page.evaluate(()=>__ev(`JSON.stringify({on:window.__s10on,err:window.__s10err||window.__s10terr||'',ch:CHAPTERS.length,arcs:ARCS.length,stages:STAGES.map(s=>s[0]).slice(-2),wr10:!!(window.__WR10&&__WR10.ready),hw:!!window.HW30,pass:!!window.PASS30,art:window.__s10art&&__s10art()})`));
console.log('INFO',info);
await page.evaluate(()=>__ev(`setCh(55);S.chDone=55;startLevel(0)`));await page.waitForTimeout(1500);
for(const c of CODES){const r=await page.evaluate(async(c)=>{return await __ev(`(async()=>{try{S.lock=false;hush();S.qs=[${JSON.stringify(c)},'quiz:亞洲鄰居'];S.q=0;S.miss=0;renderQ();await wait(900);const pl=document.querySelector('.stage .play')||document.querySelector('.play');const h=pl?pl.innerHTML.length:0;const ty=String(S.qs[0]);
 let auto=typeof S.__auto==='function';if(auto){try{S.__auto()}catch(e){return 'AUTOERR '+e.message}}
 else if(window.__WR&&__WR.state&&__WR.state()){try{__WR.auto&&__WR.auto()}catch(e){}}
 for(let k=0;k<60&&!S.lock;k++)await wait(150);const lk=S.lock;for(let k=0;k<80&&S.q<1;k++)await wait(100);
 return ty+' html='+h+' auto='+auto+' lock='+lk+' next='+(S.q>=1)}catch(e){return 'ERR '+e.message}})()`)},c);console.log(r)}
console.log('ERRS',errs.filter(e=>!/promo.json/.test(e)).slice(0,10));console.log('LOGS',logs.slice(0,30));await b.close()})();
