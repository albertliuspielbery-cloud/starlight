// C32：第 1～50 章場景清單（key、名字、哪裡有函式、最上層元素數）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),liteUser:true,lite:false})});
const ev=s=>page.evaluate(s=>__ev(s),s);
console.log(await ev(`(()=>{const out=[];for(let c=0;c<50;c++){const C=CHAPTERS[c];const k=C.bg;const R=window.RD40BG||{};
 let n=-1,len=0;try{const s=CHBG[k]?CHBG[k](800,400):'';len=s.length;const d=document.createElement('div');d.innerHTML='<svg>'+s+'</svg>';n=d.firstChild.children.length}catch(e){n='ERR'}
 out.push((c+1)+' '+k+' '+(C.name||C.title||'')+' CHBG:'+(!!CHBG[k])+' RD:'+(!!R[k])+' A27:'+(!!(window.A27BG||{})[c+1])+' same:'+(CHBG[k]===R[k])+' n='+n+' kb='+(len/1024).toFixed(0))}
 return out.join('\\n')+'\\nSCNkeys '+Object.keys(SCN31.CFG).length+' BGobjs '+Object.keys(window).filter(x=>/^BG\\d+$|^ART\\d+$/.test(x)).join(',')})()`));
console.log('ERRS',JSON.stringify(errs.slice(0,5)));await b.close()})();
