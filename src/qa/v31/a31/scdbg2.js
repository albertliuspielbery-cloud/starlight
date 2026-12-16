// 場景升級：每張自動找到什麼、小東西和框景放在哪（A31）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);const SZ=(process.env.SZ||'800x400').split('x').map(Number);
console.log(await ev(`(()=>{SCN31.clear();SCN31.dbg={};const out=[];for(const k of ${JSON.stringify((process.env.KS||'').split(','))}){CHBG[k](${SZ[0]},${SZ[1]});const d=SCN31.dbg[k+'|${SZ[0]}x${SZ[1]}'];const st=SCN31.stat[k+'|${SZ[0]}x${SZ[1]}'];out.push(k.padEnd(16)+(st?st.ms+'ms ':'')+(d?JSON.stringify(d.info)+' DET '+d.det.join(' ')+' FR '+d.fr.join(' '):'-'))}return out.join('\\n')})()`));
await b.close()})();
