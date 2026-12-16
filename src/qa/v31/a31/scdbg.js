const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
console.log(await ev(`JSON.stringify({err:window.__scn31err||'',b51:!!window.BG51,w:!!(window.BG51&&BG51.river53&&BG51.river53.__s31),chbg:String(CHBG.river53).slice(0,200),stat:SCN31.stat})`));
await b.close()})();
