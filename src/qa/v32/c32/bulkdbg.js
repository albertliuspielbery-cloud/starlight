// C32：第 1～50 章闖關用的場景，全部先用 auto:1 看工具找到什麼（KS 沒給就全部），SZ
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const [SW,SH]=(process.env.SZ||'1088x744').split('x').map(Number);
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),liteUser:true,lite:false})});
const ev=s=>page.evaluate(s=>__ev(s),s);
console.log(await ev(`(()=>{const out=[];const ks=[];for(let c=0;c<50;c++){const C=CHAPTERS[c];const d='d27_'+(c+1);ks.push(window.A27BG&&A27BG[c+1]?d:C.bg)}
 const extra=${JSON.stringify((process.env.EXTRA||'').split(',').filter(Boolean))};const KS=${JSON.stringify((process.env.KS||'').split(',').filter(Boolean))};const all=KS.length?KS:ks.concat(extra);
 all.forEach(k=>{if(!SCN31.CFG[k])SCN31.CFG[k]={auto:1}});C32SCN.install();SCN31.clear();SCN31.dbg={};
 all.forEach((k,i)=>{const fn=/^d27_/.test(k)?RD40BG[k]:CHBG[k];if(!fn){out.push(k+' 沒有');return}let len0=0;try{SCN31.on=false;len0=fn(${SW},${SH}).length;SCN31.on=true;const s=fn(${SW},${SH});const d=SCN31.dbg[k+'|${SW}x${SH}'];const st=SCN31.stat[k+'|${SW}x${SH}'];
  out.push((ks.indexOf(k)+1)+' '+k+' '+(st?st.ms+'ms ':'')+(len0/1024).toFixed(0)+'→'+(s.length/1024).toFixed(0)+'KB '+(d?JSON.stringify(d.info):'-'))}catch(e){out.push(k+' ERR '+e.message)}});return out.join('\\n')})()`));
console.log('ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo/.test(e)).slice(0,5)));await b.close()})();
