// 場景升級：做一張的時間花在哪（A31）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
console.log(await ev(`(()=>{SCN31.prof=1;const out=[];for(const k of ${JSON.stringify((process.env.KS||'').split(','))}){for(let r=0;r<3;r++){SCN31.clear();CHBG[k](800,400)}out.push(k.padEnd(16)+SCN31.pf[k])}SCN31.prof=0;return out.join('\\n')})()`));
await b.close()})();
