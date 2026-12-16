// 直的畫面（iPhone）和橫的畫面，場景最上層元素對照（A31）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
for(const [w,h] of [[800,400],[358,771]])console.log(w,h,await ev(`(()=>{SCN31.on=false;const s=CHBG['river53'](${w},${h});SCN31.on=true;const d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0';d.innerHTML='<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">'+s+'</svg>';document.body.appendChild(d);const sv=d.firstChild;const r=sv.getBoundingClientRect();const o=[...sv.children].map((c,i)=>{const b=c.getBoundingClientRect();return i+':'+c.tagName+':'+(c.getAttribute('fill')||'').slice(0,12)+':'+Math.round(b.x-r.x)+','+Math.round(b.y-r.y)+','+Math.round(b.width)+'x'+Math.round(b.height)});d.remove();return '\\n'+o.join('\\n')})()`));
await b.close()})();
