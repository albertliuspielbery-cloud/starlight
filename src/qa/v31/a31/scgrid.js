// 場景升級：很多張場景一次排成總表拍（ON=0 升級前／ON=1 升級後；KS=逗號分開；COLS；OUT 檔名；SZ=800x400 或 358x771）（A31 2026-12-15）
const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];
const KS=(process.env.KS||'').split(',').filter(Boolean);const COLS=+(process.env.COLS||4);const [SW,SH]=(process.env.SZ||'800x400').split('x').map(Number);
const cw=+(process.env.CW||(SW>SH?420:180)),ch=Math.round(cw*SH/SW),lab=22;const rows=Math.ceil(KS.length/COLS);
const vp={width:Math.max(600,COLS*(cw+8)+8),height:Math.min(16000,rows*(ch+lab+8)+8)};
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
if(process.env.LITE==='1')await ev(`document.body.classList.add('lite');S.lite=true`);
await page.setViewportSize(vp);
const r=await ev(`(()=>{if(window.SCN31){SCN31.on=${process.env.ON!=='0'};SCN31.clear()}const d=document.createElement('div');d.id='scgrid';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#F5F0E8;overflow:hidden;display:flex;flex-wrap:wrap;align-content:flex-start;gap:8px;padding:8px;font:14px sans-serif';
 const bad=[];${JSON.stringify(KS)}.forEach(k=>{let s='';try{s=CHBG[k]?CHBG[k](${SW},${SH}):''}catch(e){bad.push(k+':'+e.message)}const c=document.createElement('div');c.style.cssText='width:${cw}px';c.innerHTML='<div style="height:${lab}px;color:#4A3020">'+k+'</div><svg viewBox="0 0 ${SW} ${SH}" preserveAspectRatio="xMidYMax slice" style="width:${cw}px;height:${ch}px;display:block;background:#000">'+s+'</svg>';d.appendChild(c)});
 document.body.appendChild(d);return JSON.stringify(bad)})()`);
await page.waitForTimeout(900);await page.screenshot({path:process.env.OUT||'/tmp/a31/grid.jpg',type:'jpeg',quality:80});
console.log('bad',r,'ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo/.test(e)).slice(0,5)));await b.close()})();
