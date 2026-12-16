const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
await ev(`go('park')`);await W(1500);
console.log(await ev(`JSON.stringify({tabs:[...document.querySelectorAll('[data-page],[data-gz]')].map(x=>x.tagName+':'+(x.dataset.page||'')+':'+(x.dataset.gz||'')+':'+(x.dataset.k||'')+':'+x.textContent.slice(0,8)).slice(0,60),ext:window.__gateExt&&Object.keys(__gateExt),z:window.__gateExt&&JSON.stringify(__gateExt.zones).slice(0,300),pg:window.__gateExt&&JSON.stringify(__gateExt.pages).slice(0,300)})`));
console.log(errs.slice(0,3));await b.close()})();
