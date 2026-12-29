const R=require('./lib.js');(async()=>{const b=await R.chromium.launch();
for(const k of ['c','d','b','a','e']){const p=await R.open(b,k,{ph:'day',v2:{parkRec:1}});await R.go(p,'park');await R.w(p,2200);await R.clean(p);
 console.log(k,await p.evaluate(()=>{const o=[];document.querySelectorAll('#screen *').forEach(e=>{if(!e.offsetWidth&&!(e.getBoundingClientRect&&e.getBoundingClientRect().width))return;const r=e.getBoundingClientRect();if(r.top<150&&r.height<120&&r.width<innerWidth*.96&&/BUTTON|H2|DIV/.test(e.tagName)&&e.className&&typeof e.className==='string'&&!/m34cv/.test(e.className))o.push(e.tagName+'.'+e.className.slice(0,40)+' '+[r.left,r.right,r.top,r.bottom].map(Math.round))});return o.slice(0,26).join('\n   ')}));
 await p.ctx.close()}
await b.close()})();
