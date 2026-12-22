// C32：每張自動找到什麼、小東西和框景放在哪（KS，SZ，BAND）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),liteUser:true,lite:false})});
const ev=s=>page.evaluate(s=>__ev(s),s);const SZ=(process.env.SZ||'800x400').split('x').map(Number);
console.log(await ev(`(()=>{SCN31.clear();SCN31.dbg={};const out=['err:'+(window.__c32err||'-')];const fnOf=k=>/^d27_/.test(k)?RD40BG[k]:CHBG[k];
 for(const k of ${JSON.stringify((process.env.KS||'').split(','))}){SCN31.__band=${+(process.env.BAND||0)};const s=fnOf(k)(${SZ[0]},${SZ[1]});SCN31.__band=0;const d=SCN31.dbg[k+'|${SZ[0]}x${SZ[1]}'];const st=SCN31.stat[k+'|${SZ[0]}x${SZ[1]}'];
 out.push(k.padEnd(14)+' wrapped='+!!fnOf(k).__s31+' '+(st?st.ms+'ms len '+st.len0+'→'+st.len1+' ':'')+(d?JSON.stringify(d.info)+' DET '+d.det.join(' ')+' FR '+d.fr.join(' '):'-'))}return out.join('\\n')})()`));
console.log('ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo/.test(e)).slice(0,5)));await b.close()})();
