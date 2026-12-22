// C32：場景（升級前、拆好外層）下半部的大形狀：層號、標籤、填色、範圍（比例），找馬路、步道、門用。KS、SZ、MINA（面積比例）、Y0
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const [SW,SH]=(process.env.SZ||'1088x744').split('x').map(Number);
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),liteUser:true,lite:false})});
const ev=s=>page.evaluate(s=>__ev(s),s);
console.log(await ev(`(()=>{const out=[];for(const k of ${JSON.stringify(process.env.KS.split(','))}){SCN31.on=false;const s=C32SCN.flat((/^d27/.test(k)?RD40BG[k]:CHBG[k])(${SW},${SH}));SCN31.on=true;const d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0;width:${SW}px;height:${SH}px';d.innerHTML='<svg width="${SW}" height="${SH}" viewBox="0 0 ${SW} ${SH}">'+s+'</svg>';document.body.appendChild(d);const sv=d.firstChild;const hr=sv.getBoundingClientRect();out.push('== '+k);
 [...sv.children].forEach((e,i)=>{const r=e.getBoundingClientRect();const x=(r.left-hr.left)/${SW},y=(r.top-hr.top)/${SH},w=r.width/${SW},h=r.height/${SH};const vis=Math.max(0,Math.min(1,x+w)-Math.max(0,x))*Math.max(0,Math.min(1,y+h)-Math.max(0,y));if(vis<${+(process.env.MINA||.006)}||y+h<${+(process.env.Y0||.5)}||/^defs$/i.test(e.tagName))return;
  let f=e.getAttribute('fill')||'';if(e.tagName==='g'){const q=e.querySelector('[fill]:not([fill=none])');f='('+e.querySelectorAll('*').length+(e.querySelector('[class]')||e.getAttribute('class')?'動':'')+') '+(q?q.getAttribute('fill'):'')}
  if(!f||f==='none')return;out.push(i+' '+e.tagName+' '+f+(e.getAttribute('opacity')?' o'+e.getAttribute('opacity'):'')+' x'+x.toFixed(2)+'~'+(x+w).toFixed(2)+' y'+y.toFixed(2)+'~'+(y+h).toFixed(2))});d.remove()}return out.join('\\n')})()`));
await b.close()})();
