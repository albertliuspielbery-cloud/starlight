const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
for(const k of ['market56','river53'])for(const [w,h] of [[800,400],[1088,744],[400,800],[1600,400]]){
 console.log(k,w,h,await ev(`(()=>{const s=CHBG['${k}'](${w},${h});const d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0';d.innerHTML='<svg width="'+${w}+'" height="'+${h}+'" viewBox="0 0 '+${w}+' '+${h}+'" overflow="visible">'+s+'</svg>';document.body.appendChild(d);const sv=d.firstChild;const n=sv.children.length;const g=[...sv.children].map(c=>{try{const b=c.getBoundingClientRect(),r=sv.getBoundingClientRect();const m=sv.getScreenCTM();return Math.round(b.x-r.x)+','+Math.round(b.y-r.y)+','+Math.round(b.width)}catch(e){return ''}});d.remove();return 'top='+n+' '+[2,9,13,22,24,33,82,105].map(i=>i+':'+g[i]).join(' ')})()`))}
// 闖關畫面怎麼畫背景
await ev(`setCh(55);S.level=0;S.prog=2;S.q=0;S.qs=['quiz:'];go('stage')`);await page.waitForTimeout(2000);
console.log(await ev(`(()=>{const s=document.querySelector('.stage svg.bg, .rd40sbg svg, .stage .bgsvg');const all=[...document.querySelectorAll('#screen svg')].filter(x=>x.getBoundingClientRect().width>600).map(x=>x.getAttribute('viewBox')+'|'+x.getAttribute('preserveAspectRatio')+'|'+(x.parentElement.className||''));return JSON.stringify(all.slice(0,4))})()`));
await b.close()})();
