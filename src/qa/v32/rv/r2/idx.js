// 索引：3.1 和 3.2 的塗色頁、題庫、故事書、貼紙…順序有沒有跑掉（存檔用編號的東西會對錯）
const X=require('./lib.js');const fs=require('fs');
const Q=`{pics:PICS.map((p,i)=>i+'|'+p.n+'|'+(p.col25||p.alb31p||p.alb32p||p.dino31||p.g22||p.petKind||p.ch||'')),quiz:QUIZ.map(q=>q[0]+'|'+String(q[1]).slice(0,30)),books:(typeof BOOKS!=='undefined'?BOOKS:[]).map(b=>b.id||b.t||b.n||JSON.stringify(b).slice(0,30)),items:ITEMS.map(x=>x.id),dex:DEX.map(x=>x[0]),ptopics:PTOPICS.map(x=>x[0]),ver:APP_VERSION,ch:CHAPTERS.length,done:S.chDone,sch:S.ch}`;
(async()=>{const b=await X.L.chromium.launch();const out={};
for(const v of ['31','32']){const c=await X.ctx(b,{ls:X.base()});const g=await X.boot(c,v);await g.W(2500);out[v]=await X.ev2(g,Q);console.log(v,out[v].ver,out[v].ch,'done',out[v].done,'ch',out[v].sch,Object.keys(out[v]).filter(k=>Array.isArray(out[v][k])).map(k=>k+'='+out[v][k].length).join(' '),'ERR',X.clean(g.errs).slice(0,4));await c.close()}
fs.writeFileSync('/tmp/r2/idx.json',JSON.stringify(out));
for(const k of ['pics','quiz','books','dex','ptopics']){const a=out['31'][k],z=out['32'][k];const d=a.map((x,i)=>x===z[i]?null:[i,x,z[i]]).filter(Boolean);console.log(k,'差異',d.length,JSON.stringify(d.slice(0,40)))}
const miss=out['31'].items.filter(x=>!out['32'].items.includes(x));console.log('items 不見',miss);
await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
