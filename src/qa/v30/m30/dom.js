// M30：看題目選項的 DOM。2026-12-08 星光工作室 Starlight Studio
const L=require('./lib');
(async()=>{const b=await L.chromium.launch();const p=await L.open(b,{dev:'iphone',scale:1});
 for(const [ch,t] of [[5,'pin'],[18,'letter']]){
 await L.clean(p);await L.ev(p,`(()=>{S.pmode=null;setCh(${ch-1});S.prog=10;startLevel(0);S.qs[0]=${JSON.stringify(t)}})()`);await p.waitForTimeout(1300);
 await p.evaluate(()=>{const o=document.querySelector('.overlay');if(o){const x=o.querySelector('button');if(x)x.click()}});await p.waitForTimeout(2800);
 console.log(t,'ans',await L.ev(p,'JSON.stringify(S.ans)'));
 console.log(await p.evaluate(()=>[...document.querySelectorAll('#screen *')].filter(e=>e.offsetParent&&(e.tagName==='BUTTON'||e.getAttribute('role')==='button'||e.dataset.i!=null||e.dataset.v!=null)).slice(0,30).map(e=>e.tagName+'.'+e.className+' [i='+e.dataset.i+' v='+e.dataset.v+'] '+(e.innerText||'').replace(/\s+/g,'').slice(0,12)).join('\n')))}
 await b.close()})();
