// 場景裡有哪些元素在動（A31 量效能用）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
console.log(await ev(`(()=>{const out=[];for(const k of ['market56','river53']){SCN31.on=${process.env.ON==='1'};SCN31.clear();const d=document.createElement('div');d.style.cssText='position:fixed;inset:0';d.innerHTML='<svg viewBox="0 0 800 400" style="width:100%;height:100%">'+sbg(k)+'</svg>';document.body.appendChild(d);
 const sv=d.firstChild;const kids=[...sv.children];const an=[];sv.querySelectorAll('*').forEach(e=>{const cs=getComputedStyle(e);if(cs.animationName&&cs.animationName!=='none'){let top=e;while(top.parentNode!==sv)top=top.parentNode;an.push(kids.indexOf(top)+':'+e.tagName+':'+cs.animationName+':'+cs.animationDuration)}if(/^(animate|animateTransform|animateMotion)$/.test(e.tagName)){let top=e;while(top.parentNode!==sv)top=top.parentNode;an.push(kids.indexOf(top)+':SMIL:'+e.getAttribute('attributeName'))}});
 out.push(k+' '+an.length+' '+[...new Set(an)].slice(0,40).join(' | '));d.remove()}SCN31.on=true;return out.join('\\n')})()`));
await b.close()})();
