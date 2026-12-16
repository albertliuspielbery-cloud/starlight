// 場景升級：看場景的結構（最上層每一個元素的範圍、顏色），決定霧、陰影、細節要插在哪一層（A31 2026-12-15）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
for(const k of (process.env.KS||'market56,river53').split(',')){
 const r=await ev(`(()=>{if(window.SCN31){SCN31.on=${process.env.ON==='1'};SCN31.clear()}const s=sbg('${k}');const d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0;width:800px;height:400px;z-index:99999';d.innerHTML='<svg id="scd" viewBox="0 0 800 400" width="800" height="400">'+s+'</svg>';document.body.appendChild(d);
  const sv=d.querySelector('svg');const out=[...sv.children].map((c,i)=>{let bb={x:0,y:0,width:0,height:0};try{bb=c.getBBox()}catch(e){}return i+' '+c.tagName+' '+(c.getAttribute('fill')||'')+' '+(c.getAttribute('class')||'')+' ['+[bb.x,bb.y,bb.width,bb.height].map(v=>Math.round(v)).join(',')+'] n='+c.querySelectorAll('*').length});d.remove();return s.length+' chars, top '+sv.children.length+'\\n'+out.join('\\n')})()`);
 console.log('==',k,r)}
await b.close()})();
