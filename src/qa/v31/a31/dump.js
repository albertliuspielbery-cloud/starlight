const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const {page,errs}=await L.open(b,{ver:'app',owned:['full']});
const r=await page.evaluate(()=>__ev(`JSON.stringify({ia:Object.keys(ICONART).filter(k=>!k.startsWith('i:')).join(' '),iai:Object.keys(ICONART).filter(k=>k.startsWith('i:')).length,g25:Object.keys(window.G25BODY||{}).join(' '),an:Object.keys(AN).join(' '),zr:typeof ZREAD,hw:typeof HW,chl:CHAPTERS.length,keep:typeof window.KEEP29,tn:Object.keys(TNAME).length,wn:typeof wName,pc:(window.__PCATS||[]).map(c=>c.id).join(',')})`));
console.log(r);console.log(errs.slice(0,5));await b.close()})();
