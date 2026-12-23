// 圖鑑點名字有沒有走到裝置語音：node dextts.js <lib 路徑>
const L=require(process.argv[2]);(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',voice:true,owned:['full'],errs,vp:{width:1180,height:820},save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),wallet:3000}),v2:{gateTour:1}});
 await page.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());__ev(`show('dex')`)});await page.waitForTimeout(1500);
 await page.evaluate(async()=>{for(const c of document.querySelectorAll('.dcard')){c.click();await new Promise(r=>setTimeout(r,220))}});await page.waitForTimeout(500);
 const V=await L.voiceDump(page);console.log(L.URL||'',await page.evaluate(()=>location.origin+' n33b1='+!!window.SEA33),'TTS',V.tts.length,V.tts.map(x=>x.t).join(' '));console.log('沒錄音',[...new Set(V.said.filter(x=>!x.ok).map(x=>x.t))].join(' | '));await b.close()})().catch(e=>console.log('FAIL',e.message.slice(0,300)));
