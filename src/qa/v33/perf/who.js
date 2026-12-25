const L=require('../shots33/lib');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const S=L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75});
 const p=await L.open(b,{dev:'iphone',save:S,scale:1});
 await p.addInitScript(()=>{window.__st=[];Error.stackTraceLimit=140;const d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');Object.defineProperty(Element.prototype,'innerHTML',{configurable:true,get:d.get,set(v){if(this.id==='screen'){__st.push(Math.round(performance.now())+' len '+String(v).length+'\n'+new Error().stack.split('\n').filter(x=>!/SCREENS.title/.test(x)).filter(x=>!/^at show /.test(x.trim())).slice(-9).map(x=>x.trim().replace(/http[^ )]*index.html:/,'')).join('\n'))}d.set.call(this,v)}})});
 await p.goto('http://127.0.0.1:8982/index.html');await p.waitForTimeout(6000);console.log((await p.evaluate(()=>__st)).join('\n\n'));await b.close()})()
