const L=require('../shots33/lib');
(async()=>{const b=await L.chromium.launch();const S=L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75});const p=await L.open(b,{dev:'iphone',save:S,scale:1});await L.clean(p);await L.ev(p,"(()=>{hush();going=false;S.from='park';go('world')})()");await p.waitForTimeout(3500);
console.log(await p.evaluate(()=>{const B=document.body;const el=document.querySelector('#screen .arc:last-child *')||document.querySelector('#screen');const T=f=>{const t=[];for(let i=0;i<5;i++){f();const a=performance.now();getComputedStyle(el).color;document.body.offsetTop;t.push(performance.now()-a)}t.sort((a,b)=>a-b);return t[2].toFixed(1)};const o=[];
 // body 上出現在樣式裡的 class
 const C={};const w=g=>{for(const x of g.cssRules){if(x.selectorText){for(const m of x.selectorText.matchAll(/body((?:\.[\w-]+|:not\(\.[\w-]+\))+)/g))for(const k of m[1].matchAll(/\.([\w-]+)/g))C[k[1]]=(C[k[1]]||0)+1}else if(x.cssRules&&x.type!==7)w(x)}};for(const s of document.styleSheets)w(s);
 for(const k of Object.keys(C)){const v=T(()=>B.classList.toggle(k));if(v>6)o.push(k+' 規則'+C[k]+' '+v+'ms');if(B.classList.contains(k)!==/ /.test('')){}}
 o.push('data-scr '+T(()=>{B.dataset.scr=B.dataset.scr==='world'?'zz':'world'})+'ms');o.push('speaking '+T(()=>B.classList.toggle('speaking')));o.push('zzz '+T(()=>B.classList.toggle('zzz')));o.push('app class '+T(()=>document.querySelector('#app').classList.toggle('zzz')));return o.join('\n')}));
await b.close()})()
