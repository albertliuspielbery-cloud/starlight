// 看 B32 的小牙醫圖（A32 2026-12-22）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
console.log('api',await ev(`JSON.stringify({f:Object.keys(window.ART32||{}).filter(k=>typeof ART32[k]==='function'),list:(()=>{try{const l=ART32.list();return Object.keys(l).map(k=>k+':'+(Array.isArray(l[k])?l[k].length:''))}catch(e){return String(e)}})(),seal:(ART32.dental('seal','sit')||'').length,alias:Object.keys(ART32.ALIAS||{})})`));
await ev(`(()=>{const an=['dog','cat','bear','bunny','hippo','beaver','otter','dolphin'];const st=['sit','open','smile','scared'];
 const d=document.createElement('div');d.id='pp';d.style.cssText='position:fixed;inset:0;background:#fff;z-index:9999;display:grid;grid-template-columns:repeat(8,1fr);gap:2px;padding:4px;overflow:auto';
 d.innerHTML=an.map(a=>st.map(s=>'<div style="border:1px solid #ddd;height:150px">'+(ART32.dental(a,s)||'').replace('<svg ','<svg style="width:100%;height:100%" ')+'</div>').join('')).join('')+
 [10,16].map(n=>'<div style="border:1px solid #ddd;height:150px;position:relative">'+(ART32.dental('dog','open')||'').replace('<svg ','<svg style="position:absolute;inset:0;width:100%;height:100%" ')+(ART32.teeth(n,0)||'').replace('<svg ','<svg style="position:absolute;inset:0;width:100%;height:100%" ')+'</div>').join('')+
 [0,1,2,3,4,5].map(k=>'<div style="border:1px solid #ddd;height:150px">'+(ART32.germ(k)||'').replace('<svg ','<svg style="width:100%;height:100%" ')+'</div>').join('');document.body.appendChild(d)})()`);
await page.waitForTimeout(800);await page.screenshot({path:'shots/probe_dental.jpg',type:'jpeg',quality:72,fullPage:false});
console.log('teeth',await ev(`(()=>{const h=document.createElement('div');h.style.cssText='position:fixed;left:0;top:0;width:400px;height:400px';h.innerHTML=ART32.teeth(10,0);document.body.appendChild(h);const s=h.querySelector('svg');s.style.width='400px';s.style.height='400px';return JSON.stringify([...h.querySelectorAll('.a32xtooth')].map(g=>{const b=g.getBBox();return [g.dataset.i,+b.x.toFixed(1),+b.y.toFixed(1),+b.width.toFixed(1),+b.height.toFixed(1)]}))})()`));
console.log('teeth16',await ev(`(()=>{const h=document.createElement('div');h.innerHTML=ART32.teeth(16,0);document.body.appendChild(h);return JSON.stringify([...h.querySelectorAll('.a32xtooth')].map(g=>{const b=g.getBBox();return [+b.x.toFixed(1),+b.y.toFixed(1),+b.width.toFixed(1),+b.height.toFixed(1)]}))})()`));
await ev(`document.getElementById('pp').innerHTML='<div style="height:440px">'+ART32.dentBG('room',800,450).replace('<svg ','<svg style="width:100%;height:100%" ')+'</div><div style="height:440px">'+ART32.dentBG('sea',800,450).replace('<svg ','<svg style="width:100%;height:100%" ')+'</div>';document.getElementById('pp').style.gridTemplateColumns='1fr 1fr'`);
await page.waitForTimeout(600);await page.screenshot({path:'shots/probe_dentbg.jpg',type:'jpeg',quality:72});
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,5));await b.close()})();
