const L=require('../shots33/lib');const fs=require('fs');const E=process.env;
(async()=>{const b=await L.chromium.launch();const S=L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75});
 const p=await L.open(b,{dev:'iphone',save:S,scale:1});
 const r=await p.evaluate(()=>{const split=s=>{const o=[];let d=0,q='',c='';for(const ch of s){if(q){c+=ch;if(ch===q)q='';continue}if(ch==='"'||ch==="'"){q=ch;c+=ch;continue}if(ch==='('||ch==='[')d++;if(ch===')'||ch===']')d--;if(ch===','&&!d){o.push(c.trim());c='';continue}c+=ch}o.push(c.trim());return o};
  const last=s=>{let d=0,i=s.length-1;for(;i>=0;i--){const ch=s[i];if(ch===')'||ch===']')d++;else if(ch==='('||ch==='[')d--;else if(!d&&/[\s>+~]/.test(ch))break}return s.slice(i+1)};
  const strip=s=>{let o='',d=0;for(const ch of s){if(ch==='(')d++;if(!d)o+=ch;if(ch===')')d--}return o.replace(/::?[\w-]+/g,'')};
  const U={};let n=0,tot=0;const walk=l=>{for(const x of l){if(x.selectorText){for(const q of split(x.selectorText)){tot++;const c=last(q);if(!/[#.\[\w]/.test(strip(c))){n++;const k=c.replace(/::?(before|after)/,'')+'';(U[k.slice(0,90)]=U[k.slice(0,90)]||[]).push(q.slice(0,130))}}}if(x.cssRules&&x.type!==7)walk(x.cssRules)}};
  for(const s of document.styleSheets){if(s.disabled)continue;try{walk(s.cssRules)}catch(e){}}return {tot,n,U}});
 console.log('選擇器',r.tot,'萬用桶',r.n);Object.entries(r.U).sort((a,b)=>b[1].length-a[1].length).slice(0,45).forEach(([k,v])=>console.log(String(v.length).padStart(5),k,' 例:',v[0]));fs.writeFileSync('/tmp/uni.json',JSON.stringify(r));
 // 實驗：拿掉萬用桶規則後重算要多久
 const bench=()=>p.evaluate(()=>{const r=document.querySelector('#screen');const h=r.innerHTML;const t=[];for(let i=0;i<7;i++){const d=document.createElement('div');d.id='screen';d.className=r.className;d.innerHTML=h;r.parentNode.appendChild(d);const a=performance.now();getComputedStyle(d.lastElementChild||d).color;t.push(performance.now()-a);d.remove()}t.sort((a,b)=>a-b);return t[3].toFixed(1)});
 for(const s of ['world','chef5']){await L.clean(p);await L.ev(p,`(()=>{hush();going=false;S.from='park';go('${s}')})()`);await p.waitForTimeout(3000);console.log(s,'現在',await bench())}
 // CPU 剖析：首頁閒置
 const c=await p.context().newCDPSession(p);await c.send('Profiler.enable');for(const s of ['title','home29','world']){await L.clean(p);await L.ev(p,`(()=>{hush();going=false;S.from='park';go('${s}')})()`);await p.waitForTimeout(4000);await c.send('Profiler.start');await p.waitForTimeout(3000);const {profile:P}=await c.send('Profiler.stop');const self={};const dt=P.timeDeltas;const id={};P.nodes.forEach(n=>id[n.id]=n);P.samples.forEach((s,i)=>{const n=id[s];const k=n.callFrame.functionName+' '+n.callFrame.lineNumber+':'+n.callFrame.columnNumber;self[k]=(self[k]||0)+dt[i]/1000});console.log('\n閒置',s);Object.entries(self).filter(x=>!/^\((idle|program|garbage)/.test(x[0])).sort((a,b)=>b[1]-a[1]).slice(0,8).forEach(([k,v])=>console.log('  ',Math.round(v)+'ms',k))}
 await b.close()})()
