// C32：每張小東西、框景放在哪、哪些放不下（KS，SZ，BAND）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const [SW,SH]=(process.env.SZ||'1088x744').split('x').map(Number);
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),liteUser:true,lite:false})});
const ev=s=>page.evaluate(s=>__ev(s),s);
console.log(await ev(`(()=>{SCN31.clear();SCN31.dbg={};const out=[];for(const k of ${JSON.stringify((process.env.KS||'').split(','))}){const fn=/^d27_/.test(k)?RD40BG[k]:CHBG[k];SCN31.__band=${+(process.env.BAND||165)};fn(${SW},${SH});SCN31.__band=0;const d=SCN31.dbg[k+'|${SW}x${SH}'];
 out.push(k+': '+(d?d.det.filter(x=>!/:fx/.test(x)).map(x=>x.replace(/\\(.*?\\)/,'')).join(' ')+' | FR '+d.fr.join(' '):'-'))}return out.join('\\n')})()`));
await b.close()})();
