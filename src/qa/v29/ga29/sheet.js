// GA29 新美術樣張總表
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:1180,height:820},save:L.save40('princess',{chDone:45})});
await page.evaluate(()=>{const A=window.GA29ART;const cell=(svg,n)=>`<div style="display:flex;flex-direction:column;align-items:center;gap:4px;background:#fff;border-radius:14px;padding:6px"><div style="width:110px;height:110px">${svg.replace('<svg','<svg style="width:100%;height:100%"')}</div><b style="font-size:15px;color:#3A2A55">${n}</b></div>`;
 let h=A.JUNGLE.map(([k,n])=>cell(A.frSVG(k),n)).join('');
 h+=Object.keys(A.TOOLS).map(k=>cell(A.toolSVG(k),A.TOOLS[k][0])).join('');
 for(let i=0;i<4;i++)h+=cell(`<svg viewBox="-30 -120 60 130">${A.personSVG([.1,.4,.7,.9][i])}</svg>`,'遊客'+(i+1));
 h+=cell(`<svg viewBox="-60 -170 120 175">${A.signSVG(0,0,'giraffe',1)}</svg>`,'指示牌');
 const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99999;background:#EDE6FA;padding:14px;display:grid;grid-template-columns:repeat(8,1fr);gap:10px;align-content:start;font-family:sans-serif';
 d.innerHTML='<h2 style="grid-column:1/-1;margin:0;color:#3A2A55">GA29 新美術樣張（2026-12-05 星光工作室 Starlight Studio）</h2>'+h;document.body.appendChild(d)});
await page.waitForTimeout(800);await page.screenshot({path:'ga29_artsheet.jpg',type:'jpeg',quality:85});
console.log(errs.filter(e=>!/promo.json/.test(e)).slice(0,5));await b.close()})();
