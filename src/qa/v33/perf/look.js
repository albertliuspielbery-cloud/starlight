const L=require('../shots33/lib');const E=process.env;
(async()=>{const b=await L.chromium.launch();const S=L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75});
 const p=await L.open(b,{dev:'iphone',save:S,scale:1});
 // 遊樂園彈窗的超大圖層
 await L.clean(p);await L.ev(p,"(()=>{hush();going=false;S.from='park';go('park')})()");await p.waitForTimeout(3000);
 console.log(await p.evaluate(()=>{const o=document.querySelector('.overlay.g25ov');if(!o)return '沒有彈窗';const L=[];o.querySelectorAll('*').forEach(e=>{const r=e.getBoundingClientRect();if(r.width>1500||r.height>1500)L.push(e.nodeName+'.'+(e.className.baseVal||e.className)+' '+Math.round(r.width)+'x'+Math.round(r.height)+' '+getComputedStyle(e).animationName+' '+getComputedStyle(e).boxShadow.slice(0,60)+' '+getComputedStyle(e).filter.slice(0,60))});return o.innerText.slice(0,60)+'\n'+L.slice(0,10).join('\n')+'\n'+[...o.querySelectorAll('*')].slice(0,14).map(e=>e.nodeName+'.'+(e.className.baseVal||e.className)).join(' ')}));
 // 開機時各畫面畫了幾次
 await p.addInitScript(()=>{window.__log=[];const t0=performance.now();const iv=setInterval(()=>{const s=document.querySelector('#screen');if(!s||s.__m)return;s.__m=1;new MutationObserver(l=>{let n=0;l.forEach(m=>{if(m.target===s)n+=m.addedNodes.length});if(n)__log.push('screen +'+n+' @'+Math.round(performance.now()-t0)+' '+(document.body.dataset.scr||''))}).observe(s,{childList:true})},1);
  new MutationObserver(l=>l.forEach(m=>{if(m.target===document.body){__log.push('body '+m.attributeName+'='+String(document.body.getAttribute(m.attributeName)).slice(0,120)+' @'+Math.round(performance.now()-t0))}})).observe(document,{attributes:true,subtree:true,attributeFilter:['class','data-scr']})});
 await p.goto(process.env.APPURL||'http://127.0.0.1:8982/index.html');await p.waitForTimeout(8000);console.log(await p.evaluate(()=>__log.slice(0,60).join('\n')));await b.close()})()
