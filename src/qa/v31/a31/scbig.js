// 場景升級：大場景（很多角色）做一張的時間；PORT 指定別的建置（A31）
const L=require('../../s7/lib.js');if(process.env.PORT)L.URL.app=`http://127.0.0.1:${process.env.PORT}/index.html`;
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);const KS=(process.env.KS||'concert61,seats64').split(',');
console.log(await ev(`(()=>{const o=[];const med=a=>a.slice().sort((p,q)=>p-q)[a.length>>1].toFixed(1);for(const k of ${JSON.stringify(KS)}){const f=CHBG[k]||(window.BG61||{})[k];if(!f){o.push(k+' 沒有');continue}
 for(const [w,h] of [[800,400],[1088,744]]){const t=[],c=[];let len=0;for(let n=0;n<5;n++){SCN31.clear();let t0=performance.now();const s=f(w,h);t.push(performance.now()-t0);len=s.length;t0=performance.now();f(w,h);c.push(performance.now()-t0)}
  SCN31.on=false;const r=[];for(let n=0;n<5;n++){const t0=performance.now();f(w,h);r.push(performance.now()-t0)}SCN31.on=true;
  o.push(k+' '+w+'x'+h+' '+(len/1024).toFixed(0)+'KB 原圖'+med(r)+'ms 第一次做'+med(t)+'ms 之後'+med(c)+'ms '+(SCN31.pf&&SCN31.pf[k]||''))}}return o.join(' || ')})()`));
console.log('ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo/.test(e)).slice(0,5)));await b.close()})();
