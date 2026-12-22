// 第三階段：每一章有哪些圓潤全身的朋友可以用
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],vp:{width:1180,height:820},save:L.save40('princess',{chDone:70,progs:Array(70).fill(10)}),v2:{},errs});
 console.log(await page.evaluate(()=>__ev(`(()=>{const o=[];CHAPTERS.forEach((c,i)=>{const h={};(c.levels||[]).forEach(l=>{const k=l&&(l.helper||l.h);if(k)h[k]=1});let g=[];try{const D=__v25.D(i+1);if(D)g=[D.who]}catch(e){}
  const has=k=>roundBody.has(k);const hs=Object.keys(h);o.push((i+1)+' '+c.bg+' ok:'+hs.filter(has).join(',')+' no:'+hs.filter(k=>!has(k)).join(',')+' guest:'+g.map(k=>k+(has(k)?'':'(x)')).join(','))});return o.join('\\n')+'\\nG25:'+Object.keys(G25BODY).join(' ')+'\\nR31:'+(ROUND31.list?JSON.stringify(ROUND31.list):Object.keys(ROUND31).join(' '))+'\\nlevel keys '+Object.keys(CHAPTERS[20].levels[0]).join(',')})()`)));
 await b.close()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
