// C32：場景最上層結構（KS，SZ）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),liteUser:true,lite:false})});
const ev=s=>page.evaluate(s=>__ev(s),s);const [SW,SH]=(process.env.SZ||'800x400').split('x').map(Number);
console.log(await ev(`(()=>{SCN31.on=false;const out=[];const fnOf=k=>/^d27_/.test(k)?RD40BG[k]:CHBG[k];
for(const k of ${JSON.stringify((process.env.KS||'').split(','))}){const s=fnOf(k)(${SW},${SH});const d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0';d.innerHTML='<svg width="${SW}" height="${SH}" viewBox="0 0 ${SW} ${SH}">'+s+'</svg>';document.body.appendChild(d);const sv=d.firstChild;const hr=sv.getBoundingClientRect();
 const desc=(e,dep)=>{const r=e.getBoundingClientRect();const a=[...e.attributes].filter(x=>!/^d$|points/.test(x.name)).map(x=>x.name+'='+String(x.value).slice(0,40)).join(' ');return '  '.repeat(dep)+e.tagName+' ['+e.children.length+'] '+a+' @'+Math.round(r.left-hr.left)+','+Math.round(r.top-hr.top)+' '+Math.round(r.width)+'x'+Math.round(r.height)};
 out.push('== '+k+' len='+s.length);const kids=[...sv.children];const MAX=+${process.env.MAX||60};
 kids.slice(0,MAX).forEach((e,i)=>{out.push(i+" "+desc(e,0));if(${process.env.DEEP||0}&&e.tagName==="g"&&e.children.length<${process.env.GMAX||40})[...e.children].slice(0,+${process.env.CMAX||30}).forEach((c,j)=>out.push('   '+j+' '+desc(c,1)))});d.remove()}
 return out.join('\\n')})()`));
await b.close()})();
