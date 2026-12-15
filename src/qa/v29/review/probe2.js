const L=require('./lib29');
(async()=>{const b=await L.chromium.launch();const {page:p}=await L.open(b,{});
 await L.ev(p,"go('park')");await p.waitForTimeout(2000);await L.clean(p);
 console.log(await p.evaluate(()=>[...document.querySelectorAll('#screen button')].filter(e=>e.offsetParent).map(e=>e.className+'|'+(e.dataset.z||e.dataset.k||'')+'|'+e.textContent.trim().slice(0,8)).join('\n')));
 console.log(await L.ev(p,'JSON.stringify(window.__gateExt&&__gateExt.zones)'));
 await b.close()})();
