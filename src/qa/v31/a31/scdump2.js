// 場景升級：場景最上層元素（大的、會動的、水）一覽（A31）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);const [SW,SH]=(process.env.SZ||'800x400').split('x').map(Number);
console.log(await ev(`(()=>{SCN31.on=false;const out=[];for(const k of ${JSON.stringify((process.env.KS||'').split(','))}){const d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0';d.innerHTML='<svg width="${SW}" height="${SH}" viewBox="0 0 ${SW} ${SH}">'+CHBG[k](${SW},${SH})+'</svg>';document.body.appendChild(d);const sv=d.firstChild,r0=sv.getBoundingClientRect();
 out.push('## '+k+' N='+sv.children.length);[...sv.children].forEach((e,i)=>{if(/defs|style/i.test(e.tagName))return;const r=e.getBoundingClientRect();const a=r.width*r.height;let f=e.getAttribute('fill')||'';if(!f||f==='none'){const c=e.querySelector('[fill]:not([fill="none"])');f=c?c.getAttribute('fill'):''}const cls=e.getAttribute('class')||(e.querySelector('[class]')?'+'+e.querySelector('[class]').getAttribute('class'):'');
  if(a>=${SW*SH}*.006||cls)out.push(i+' '+e.tagName+' '+f.slice(0,22)+' ['+[r.x-r0.x,r.y-r0.y,r.width,r.height].map(Math.round)+'] '+cls.slice(0,14)+' n'+e.querySelectorAll('*').length)});d.remove()}SCN31.on=true;return out.join(' | ')})()`));
await b.close()})();
