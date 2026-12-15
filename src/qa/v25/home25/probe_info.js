const {L,fullSave,goScr}=require('./common');
(async()=>{const b=await L.chromium.launch();const errs=[];const {sv,v2}=fullSave();
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,v2});
 const r=await page.evaluate(()=>__ev(`(()=>{const o={};o.bear=art('🧸').slice(0,120);o.castle=String(castle('')).slice(0,120);
 o.toys=ROOMITEMS.toy.map(t=>t[0]+'='+t[1]+(rOwn('toy',t[0])?'':'(x)')+(RMSAY[t[0]]?'[say]':'')+(voHas('z|'+t[1])?'[v]':'')).join(' ');
 o.tp=Object.keys(__P23.TP).filter(k=>/^n_/.test(k)).join(',');o.zoo=window.ZOO8&&ZOO8.LIST.length;
 o.vtab=voHas('z|放上去了！')+','+voHas('z|收起來了！');return o})()`));
 console.log(JSON.stringify(r,null,1));await b.close()})();
